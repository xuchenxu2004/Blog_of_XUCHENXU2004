import { extname } from 'node:path';
import sharp from 'sharp';

const MiB = 1024 * 1024;
export const MEDIA_LIMITS = Object.freeze({ count: 12, original: 24 * MiB, originalTotal: 48 * MiB, output: 4 * MiB, outputTotal: 12 * MiB, pixels: 60_000_000, frames: 120 });
export const IMAGE_PROFILES = Object.freeze({
  standard: Object.freeze({ label: '普通文章图', longEdge: 1920, quality: 82, lossless: false }),
  diagram: Object.freeze({ label: '截图与图表', longEdge: 2560, quality: 100, lossless: true }),
  photography: Object.freeze({ label: '摄影照片', longEdge: 2800, quality: 90, lossless: false }),
});
const formats = new Map([['.png','png'],['.jpg','jpeg'],['.jpeg','jpeg'],['.webp','webp'],['.gif','gif']]);
export const isImageExtension = name => formats.has(extname(name).toLowerCase());
export const mediaKey = name => name.normalize('NFC').toLowerCase();

export function imageInputs(value) {
  if (!Array.isArray(value) || value.length > MEDIA_LIMITS.count) throw new Error('单次最多选择 12 张图片。');
  const images = new Map();
  let total = 0;
  for (const item of value) {
    const name = typeof item?.name === 'string' ? item.name.trim() : '';
    if (!name || name.length > 180 || /[\\/\u0000-\u001f]/.test(name) || !isImageExtension(name)) throw new Error('图片文件格式或文件名不正确，仅支持 PNG、JPG、WebP 和 GIF。');
    if (typeof item.base64 !== 'string' || !item.base64 || item.base64.length > Math.ceil(MEDIA_LIMITS.original/3)*4+4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(item.base64) || item.base64.length%4!==0) throw new Error('图片文件格式不正确或超过单张 24 MB。');
    const bytes = Buffer.from(item.base64, 'base64');
    total += bytes.length;
    if (bytes.length > MEDIA_LIMITS.original || total > MEDIA_LIMITS.originalTotal) throw new Error('图片原件最多单张 24 MB、合计 48 MB。');
    const key = mediaKey(name);
    if (images.has(key)) throw new Error('存在同名图片，请重命名后再选择。');
    images.set(key, { name, bytes, expectedFormat: formats.get(extname(name).toLowerCase()), used: false });
  }
  return images;
}

// libvips decodes only the first APNG frame on some builds. Reject these instead
// of silently turning an animated source into a still photo.
function isApng(bytes) {
  if (!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return false;
  let pos=8;
  while(pos+12<=bytes.length){
    const length=bytes.readUInt32BE(pos); const name=bytes.toString('ascii',pos+4,pos+8);
    if(pos+12+length>bytes.length)return false;
    if(name==='acTL')return true;
    if(name==='IEND')break;
    pos+=12+length;
  }
  return false;
}

export async function optimizeImage(image, profileName='standard') {
  if (!Object.hasOwn(IMAGE_PROFILES, profileName)) throw new Error('请选择有效的图片输出策略。');
  const profile=IMAGE_PROFILES[profileName];
  let metadata, result, final;
  try {
    const options={animated:true,limitInputPixels:MEDIA_LIMITS.pixels,failOn:'warning'};
    // All originals remain in memory, never written or fetched by this process.
    metadata=await sharp(image.bytes,options).metadata();
    if(metadata.format!==image.expectedFormat || !metadata.width || !metadata.height) throw new Error('format mismatch');
    if(metadata.format==='png' && isApng(image.bytes)) throw new Error('APNG');
    const frames=metadata.pages||1, height=metadata.pageHeight||metadata.height;
    if(frames>MEDIA_LIMITS.frames || metadata.width*height*frames>MEDIA_LIMITS.pixels) throw new Error('pixel limit');
    if(frames>1 && metadata.orientation && metadata.orientation!==1) throw new Error('animated orientation');
    const max=frames>1?Math.min(profile.longEdge,1280):profile.longEdge;
    let pipeline=sharp(image.bytes,options);
    if(frames===1)pipeline=pipeline.autoOrient();
    result=await pipeline.resize({width:max,height:max,fit:'inside',withoutEnlargement:true}).webp({quality:profile.quality,lossless:profile.lossless,alphaQuality:100,effort:4,...(frames>1?{delay:metadata.delay,loop:metadata.loop}: {})}).toBuffer({resolveWithObject:true});
    // Re-encoding strips original metadata by default. Check the actual output.
    final=await sharp(result.data,{animated:true,limitInputPixels:MEDIA_LIMITS.pixels}).metadata();
    if(final.format!=='webp'||final.exif||final.xmp||final.iptc||((final.pages||1)!==frames)) throw new Error('output verification');
    if(Math.max(final.width,final.pageHeight||final.height)>max) throw new Error('output dimensions');
  } catch(error) {
    if(error.message==='APNG')throw new Error('暂不支持 APNG 动图，请先导出为 GIF 或 WebP：'+image.name);
    if(error.message==='pixel limit')throw new Error('图片面积或动图帧数超过处理限制，请先缩小：'+image.name);
    if(error.message==='animated orientation')throw new Error('动图带有方向信息，暂不能安全转换：'+image.name);
    throw new Error('图片文件格式、编码或尺寸无法安全处理，请检查原图：'+image.name);
  }
  if(result.data.length>MEDIA_LIMITS.output)throw new Error('处理后图片仍超过 4 MB，请改用普通文章图策略或先缩小图片：'+image.name);
  const frames=final.pages||1;
  const oldWidth=metadata.autoOrient?.width || metadata.width;
  const oldHeight=frames>1?(metadata.pageHeight||metadata.height):(metadata.autoOrient?.height || metadata.height);
  return {bytes:result.data,ext:'.webp',width:final.width,height:final.pageHeight||final.height,frames,originalWidth:oldWidth,originalHeight:oldHeight,originalBytes:image.bytes.length,profile:profileName};
}
