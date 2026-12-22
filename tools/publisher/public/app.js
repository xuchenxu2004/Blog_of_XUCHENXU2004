const $ = id => document.getElementById(id);
const token = document.querySelector('meta[name="publisher-token"]').content;
const form = $('editor');
let catalog = { topics: [], blogCategories: [], resourceCategories: [], tagSuggestions: [] };
let selectedImages = [];
let plan = null;
let revision = 0;
let cleanRevision = -1;
let writtenKind = null;
let writing = false;
let building = false;
let importing = false;
let inboxEntries = [];
let inboxSkipped = 0;
let loadedEntry = null;
let loadedArticle = null;
let articleEntries = [];
let articleSkipped = 0;
let refreshingArticles = false;
let historyPath = null;
let historyRequest = 0;
let completedEntry = null;
let suggestedKind = '';
let refreshingInbox = false;
let refreshingMedia = false;
let mediaAudit = null;
const imageLimits={count:12, individual:24*1024*1024, total:48*1024*1024};
let importedDates = {};
let dateValues = {};
let currentDateKind = null;
const primaryDateKeys = {private:'captured',knowledge:'updated',blog:'date',info:'added'};
const secondaryDateKeys = {knowledge:'created',blog:'updated'};
const kindNames = {private:'私人收件箱',knowledge:'知识库',blog:'博客',info:'精选信息'};
const publicationNames={draft:'草稿',published:'可发布',archived:'已归档'};
const statusNames = {unread:'未读',reading:'整理中',processed:'已整理',archived:'已归档'};
const kind = () => document.querySelector('input[name="kind"]:checked').value;
const today = () => { const d = new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
$('date').value = today();
const fields = ['title','description','slug','date','secondary-date','category','order','url','tags','body','topic','entry-status','image-profile','publication'];
const previewPorts = { knowledge: 4174, blog: 4175, info: 4176 };

async function api(path, data) {
  const options = { method: data === undefined ? 'GET' : 'POST', headers: { 'X-Publisher-Token':token } };
  if (data !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(data);
  }
  const res = await fetch('/api/' + path, options);
  const result = await res.json();
  if (!res.ok) throw new Error(result.error || '请求失败。');
  return result;
}
function error(id, message) { const el=$(id);el.textContent=message||'';el.hidden=!message; }
function list(id, values) {
  const target=$(id); target.replaceChildren();
  for (const value of values) { const li=document.createElement('li');li.textContent=value;target.append(li); }
}
function invalidate() {
  revision++;
  plan=null;
  $('empty-preview').hidden=false;
  $('preview').hidden=true;
  $('asset-list').replaceChildren();
  $('save').disabled=true;
  $('saved').hidden=true;
  $('build-area').hidden=true;
  $('source-actions').hidden=true;
  error('review-error','');
}
function options(select, options) {
  const previous=select.value;
  select.replaceChildren();
  for (const item of options) {
    const opt=document.createElement('option');opt.value=item.path;opt.textContent=item.label;select.append(opt);
  }
  if ([...select.options].some(o=>o.value===previous))select.value=previous;
}
function configureDates(value) {
  if(currentDateKind!==value){
    if(currentDateKind)dateValues[currentDateKind]={primary:$('date').value,secondary:$('secondary-date').value};
    const saved=dateValues[value];
    $('date').value=saved?.primary??(importedDates[primaryDateKeys[value]]||today());
    $('secondary-date').value=saved?.secondary??(importedDates[secondaryDateKeys[value]]||'');
    currentDateKind=value;
  }
  $('secondary-date-field').hidden=!secondaryDateKeys[value];
  $('secondary-date-label').textContent=value==='blog'?'修订日期（可选）':'创建日期（可选）';
}
function resetDates(dates={}) {
  importedDates=dates;
  dateValues={};currentDateKind=null;
  configureDates(kind());
}
function getDateHints() {
  const hints={...importedDates};
  for(const [target,values] of Object.entries(dateValues)){
    if(target==='private')continue;
    if(values.primary)hints[primaryDateKeys[target]]=values.primary;
    if(secondaryDateKeys[target]&&values.secondary)hints[secondaryDateKeys[target]]=values.secondary;
  }
  return hints;
}
const enteredTags = () => $('tags').value.split(/[,，]/).map(t=>t.trim()).filter(Boolean);
const tagKey = value => value.normalize('NFKC').replace(/^#+\s*/,'').trim().toLowerCase();
function renderTagOptions() {
  const current=new Set(enteredTags().map(tagKey));
  const search=tagKey($('tag-search').value);
  const matches=(catalog.tagSuggestions??[]).filter(t=>tagKey(t.label).includes(search));
  const container=$('tag-options');container.replaceChildren();
  for(const tag of matches.slice(0,50)){
    const button=document.createElement('button');button.type='button';button.className='tag-option';
    const selected=current.has(tagKey(tag.label));
    button.textContent=tag.label+(tag.count?' · '+tag.count:'');
    button.setAttribute('aria-pressed',String(selected));
    button.disabled=writing;
    button.addEventListener('click',()=>{
      const values=enteredTags();const key=tagKey(tag.label);
      $('tags').value=(selected?values.filter(t=>tagKey(t)!==key):[...values,tag.label]).join(', ');
      invalidate();renderTagOptions();
    });
    container.append(button);
  }
  $('tag-hint').textContent=matches.length===0?'没有匹配的标签，可在上方直接输入新名称。':matches.length>50?'请继续搜索以查找其余标签。':'可以直接输入新标签；已使用次数仅统计可公开内容。';
}
function updateArticleLock(){
  const locked=Boolean(loadedArticle);
  $('edit-article-hint').hidden=!locked;
  if(locked)$('edit-article-hint').textContent='正在维护：'+loadedArticle.path+'。文件名、站点和知识目录已锁定，避免改变原链接。';
  $('slug').readOnly=locked;
  $('generate-slug').disabled=locked;
  $('topic').disabled=locked;
  document.querySelectorAll('input[name="kind"]').forEach(el=>{el.disabled=locked;});
}
function applyKind() {
  const value=kind();
  configureDates(value);
  $('topic-field').hidden=value!=='knowledge';
  $('order-field').hidden=value!=='knowledge';
  $('category-field').hidden=value==='knowledge';
  $('status-field').hidden=value!=='private';
  $('publication-field').hidden=value==='private';
  $('source-label').textContent=value==='info'?'来源网址（必填）':value==='private'?'来源网址（可选）':'来源网址（可选，附在正文末尾）';
  updateHint();
  $('image-field').hidden=!['knowledge','blog'].includes(value);
  $('date-label').textContent=({private:'收集日期',knowledge:'更新日期',blog:'发表日期',info:'收录日期'})[value];
  $('category-label').textContent=value==='blog'?'博客分类':'资源类别';
  $('category').placeholder='选择建议或输入新分类';
  $('category-options').replaceChildren();
  const values=value==='blog'?catalog.blogCategories:catalog.resourceCategories;
  for(const category of values){const opt=document.createElement('option');opt.value=category;$('category-options').append(opt);}
  $('body-note').textContent=({private:'私人内容不会进入公开站点。附件继续保存在原 Obsidian 笔记中。',knowledge:'公开文档会自动连接到知识库目录。请检查所有正文、图片与引用。',blog:'审核后写入可发布文章，网站本身不会自动上线。',info:'公开信息库只发布上方摘要与来源链接，不会复制此处的正文。'})[value];
  if (!['knowledge','blog'].includes(value)) selectedImages=[];
  renderImages();
  updateArticleLock();
  invalidate();
}
function formatBytes(n) {
  return n>=1024*1024?(n/1024/1024).toFixed(2)+' MB':n>=1024?(n/1024).toFixed(1)+' KB':n+' B';
}
function renderProfileNote() {
  const notes={standard:'普通插图：WebP 质量 82；适合大多数文章。',diagram:'截图和图表：缩小后无损编码，尽量保留文字及边缘。',photography:'摄影照片：WebP 质量 90，保留更多细节。'};
  $('profile-note').textContent=notes[$('image-profile').value]+' 原图不修改；新图片重新编码并清除原图 EXIF 等元数据。';
}
function renderImages() {
  const target=$('image-list');target.replaceChildren();
  selectedImages.forEach((file,index)=>{
    const row=document.createElement('li');row.className='image-row';
    const text=document.createElement('span');text.textContent=file.name+' · '+formatBytes(file.size);
    const insert=document.createElement('button');insert.type='button';insert.className='text-button';insert.textContent='插入引用';
    insert.addEventListener('click',()=>{
      const body=$('body');
      const name=encodeURIComponent(file.name).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16));
      body.setRangeText('\n![图片说明]('+name+')\n',body.selectionStart,body.selectionEnd,'end');
      invalidate();body.focus();
    });
    const remove=document.createElement('button');remove.type='button';remove.className='text-button';remove.textContent='移除';
    remove.addEventListener('click',()=>{selectedImages.splice(index,1);renderImages();invalidate();});
    row.append(text,insert,remove);target.append(row);
  });
  $('image-count').textContent=selectedImages.length+' / 12 张 · '+formatBytes(selectedImages.reduce((n,f)=>n+f.size,0))+' / 48 MB（单张原图至多 24 MB）';
  $('clear-images').hidden=selectedImages.length===0;
  $('images').value='';
  renderProfileNote();
}
function renderAssetPreviews(images) {
  const target=$('asset-list');target.replaceChildren();
  $('asset-preview').hidden=!images.length;
  $('asset-summary').textContent=images.length+' 个公开图片文件 · 合计 '+formatBytes(images.reduce((n,a)=>n+a.size,0));
  for(const item of images){
    const figure=document.createElement('figure');
    const img=document.createElement('img');img.src=item.preview;img.alt='处理后图片预览';img.loading='lazy';
    const caption=document.createElement('figcaption');
    for(const message of [(item.sources||[item.name]).join('、'),item.originalWidth+' × '+item.originalHeight+' → '+item.width+' × '+item.height+' px'+(item.frames>1?' · '+item.frames+' 帧':''),formatBytes(item.originalBytes)+' → '+formatBytes(item.size)+(item.alreadyExists?' · 沿用同内容文件':''),item.path]){
      const p=document.createElement('p');p.textContent=message;caption.append(p);
    }
    figure.append(img,caption);target.append(figure);
  }
}
function fileBase64(file) {
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve({name:file.name,base64:String(reader.result).split(',')[1]});
    reader.onerror=reject;reader.readAsDataURL(file);
  });
}
function updateSave() {
  $('save').disabled=writing||!plan||!$('reviewed').checked||(plan.exists&&!$('replace').checked);
}
function currentPayload(images) {
  return {
    kind:kind(), title:$('title').value,description:$('description').value,slug:$('slug').value,
    date:$('date').value,secondaryDate:$('secondary-date').value,dateHints:getDateHints(),category:$('category').value,topic:$('topic').value,order:$('order').value,
    url:$('url').value,tags:enteredTags(),
    body:$('body').value,images,imageProfile:$('image-profile').value,status:$('entry-status').value,suggestedKind,
    publication:$('publication').value,...(loadedArticle?{editPath:loadedArticle.path,editDigest:loadedArticle.digest}:{}),
  };
}
function setKind(value) {
  const input=document.querySelector('input[name="kind"][value="'+value+'"]');
  if(input){input.checked=true;applyKind();}
}
function updateHint() {
  const hasHint=suggestedKind && suggestedKind!=='private' && suggestedKind!==kind();
  $('import-hint').hidden=!hasHint;
  if(hasHint) {
    $('import-hint-text').textContent='笔记建议去向：'+kindNames[suggestedKind]+'。当前去向由你亲自确认。';
    $('use-suggested').textContent='切换到'+kindNames[suggestedKind];
  }
}
function formHasContent() {
  return ['title','description','slug','url','tags','body'].some(name=>$(name).value.trim()) || selectedImages.length>0;
}
function mayReplace() {
  return !writing && !importing && (!formHasContent() || revision===cleanRevision || window.confirm('当前编辑区的未保存内容将被替换，是否继续？'));
}
function populateNote(note,name,entry=null) {
  // Import is always private, regardless of frontmatter publication flags.
  loadedEntry=entry;loadedArticle=null;completedEntry=null;$('publication').value='draft';
  suggestedKind=note.suggestedKind||'';
  selectedImages=[];$('image-profile').value='standard';
  setKind('private');
  for(const name of ['title','description','slug','category','url','body']) $(name).value=note[name]||'';
  $('tags').value=(note.tags||[]).join(', ');
  resetDates(note.dates||{});
  $('order').value=String(note.order??100);
  $('entry-status').value=note.status||'unread';
  const topic=$('topic');
  if(note.topic && [...topic.options].some(option=>option.value===note.topic))topic.value=note.topic;
  else topic.selectedIndex=0;
  $('import-status').textContent=(entry?'已从私人收件箱载入：':'已导入：')+name+(note.ignoredFields.length?'；未沿用的自定义属性：'+note.ignoredFields.join('、'):'')+'。导入时默认私人保存，去向由你手动确认。';
  if(note.topic && topic.value!==note.topic) $('import-status').textContent+=' 原知识目录未匹配，请手动选择。';
  updateHint();renderTagOptions();invalidate();error('edit-error','');
  if(entry)cleanRevision=revision;
}
async function importNote(file) {
  if(!mayReplace()){$('import').value='';return;}
  importing=true;
  $('preview-button').disabled=true;
  try {
    if (file.size>500_000) throw new Error('请选择小于 500 KB 的 Markdown 文档。');
    const imported=await api('import',{name:file.name,markdown:await file.text()});
    populateNote(imported,file.name);
  } catch(e) { error('edit-error',e.message); }
  finally { importing=false;$('preview-button').disabled=false;$('import').value=''; }
}
function clearEditor() {
  for(const name of ['title','description','slug','category','url','tags','body']) $(name).value='';
  $('order').value='100';$('topic').selectedIndex=0;$('entry-status').value='unread';
  selectedImages=[];$('image-profile').value='standard';loadedEntry=null;loadedArticle=null;completedEntry=null;suggestedKind='';$('publication').value='draft';
  $('import-status').textContent='可以选择一篇 Obsidian 笔记，也可以直接填写。';
  setKind('private');
  resetDates();$('tag-search').value='';renderTagOptions();
  cleanRevision=revision;
  error('edit-error','');
}
function populateArticle(note){
  // Explicitly opening a site article is not the same as importing a private note.
  populateNote(note,note.title);
  suggestedKind='';setKind(note.kind);
  resetDates(note.dates||{});
  $('publication').value=note.publication;
  $('slug').value=note.slug;
  if(note.kind==='knowledge')$('topic').value=note.topic;
  $('import-status').textContent='已载入现有文章，可修改正文、元数据和发布状态。';
  loadedArticle={path:note.relative,digest:note.digest};
  updateArticleLock();updateHint();invalidate();cleanRevision=revision;
}
async function loadArticle(entry){
  if(!mayReplace())return;
  const snapshot=revision;
  importing=true;$('preview-button').disabled=true;error('article-error','');
  try{
    const note=await api('articles/read',{path:entry.path});
    if(snapshot!==revision)throw new Error('编辑区已变化，请重新载入。');
    populateArticle(note);$('title').focus();$('title').scrollIntoView({block:'center'});
  }catch(e){error('article-error',e.message);}
  finally{importing=false;$('preview-button').disabled=false;}
}
function renderArticles(){
  const query=$('article-search').value.trim().toLowerCase(),site=$('article-site').value,filter=$('article-filter').value;
  const shown=articleEntries.filter(e=>(site==='all'||site===e.kind)&&(filter==='all'||filter===e.publication)&&
    (!query||[e.title,e.description,e.path,e.category,...e.tags].join(' ').toLowerCase().includes(query)));
  const stats=$('article-stats');stats.replaceChildren();
  for(const [label,count] of [['全部文章',articleEntries.length],['草稿',articleEntries.filter(e=>e.publication==='draft').length],['可发布',articleEntries.filter(e=>e.publication==='published').length],['已归档',articleEntries.filter(e=>e.publication==='archived').length]]){
    const box=document.createElement('div'),number=document.createElement('strong'),text=document.createElement('span');
    number.textContent=count;text.textContent=label;box.append(number,text);stats.append(box);
  }
  $('article-count').textContent='符合条件 '+shown.length+' 项'+(shown.length>300?'（搜索以查找其余条目）':'')+(articleSkipped?' · '+articleSkipped+' 项格式或路径不适用，未列出':'');
  const target=$('article-list');target.replaceChildren();
  if(!shown.length){const empty=document.createElement('div');empty.className='inbox-empty';empty.textContent='没有符合条件的文章。';target.append(empty);}
  for(const entry of shown.slice(0,300)){
    const row=document.createElement('div');row.className='inbox-entry article-entry';
    const content=document.createElement('div');content.className='entry-content';
    const title=document.createElement('p');title.className='entry-title';title.textContent=entry.title;
    const meta=document.createElement('p');meta.className='entry-meta';
    const state=document.createElement('span');state.className='entry-state publication-'+entry.publication;state.textContent=publicationNames[entry.publication];
    meta.append(state,document.createTextNode(' · '+[kindNames[entry.kind],entry.category,entry.date,...entry.tags].filter(Boolean).join(' · ')));
    const path=document.createElement('p');path.className='entry-meta';path.textContent=entry.path;
    content.append(title,meta,path);
    const actions=document.createElement('div');actions.className='article-actions';
    const edit=document.createElement('button');edit.type='button';edit.className='button';edit.textContent='编辑';edit.setAttribute('aria-label','编辑 '+entry.title);edit.addEventListener('click',()=>loadArticle(entry));
    const history=document.createElement('button');history.type='button';history.className='button';history.textContent='历史';history.setAttribute('aria-label','查看 '+entry.title+' 的历史版本');history.addEventListener('click',()=>showHistory(entry));
    actions.append(edit,history);row.append(content,actions);target.append(row);
  }
}
async function refreshArticles(){
  if(refreshingArticles)return;
  refreshingArticles=true;$('refresh-articles').disabled=true;error('article-error','');
  try{
    const result=await api('articles');articleEntries=result.entries;articleSkipped=result.skipped;renderArticles();
    if(historyPath){const entry=articleEntries.find(e=>e.path===historyPath);if(entry)await showHistory(entry);else closeHistory();}
  }catch(e){error('article-error',e.message);}
  finally{refreshingArticles=false;$('refresh-articles').disabled=false;}
}
function closeHistory(){historyPath=null;historyRequest++;$('history-panel').hidden=true;$('history-list').replaceChildren();}
async function showHistory(entry){
  const request=++historyRequest;historyPath=entry.path;
  $('history-panel').hidden=false;$('history-title').textContent=entry.title+' · '+entry.path;
  const target=$('history-list');target.replaceChildren();target.textContent='正在读取版本…';error('history-error','');
  try{
    const result=await api('articles/versions',{path:entry.path});
    if(request!==historyRequest)return;
    target.replaceChildren();
    if(!result.versions.length){const empty=document.createElement('div');empty.className='inbox-empty';empty.textContent='暂无可定位的历史版本。首次覆盖保存后将自动记录。';target.append(empty);}
    for(const version of result.versions){
      const row=document.createElement('div');row.className='inbox-entry';
      const content=document.createElement('div');content.className='entry-content';
      const title=document.createElement('p');title.className='entry-title';title.textContent=version.title;
      const meta=document.createElement('p');meta.className='entry-meta';meta.textContent=new Date(version.savedAt).toLocaleString()+' · '+publicationNames[version.publication]+' · '+formatBytes(version.size);
      const button=document.createElement('button');button.type='button';button.className='button';button.textContent='恢复预览';button.addEventListener('click',()=>previewRestore(entry,version));
      content.append(title,meta);row.append(content,button);target.append(row);
    }
    if(result.skipped){const p=document.createElement('p');p.className='subtle';p.textContent=result.skipped+' 个异常版本未显示。';target.append(p);}
  }catch(e){if(request===historyRequest){target.replaceChildren();error('history-error',e.message);}}
}
async function previewRestore(entry,version){
  if(!mayReplace())return;
  const snapshot=revision;
  importing=true;$('preview-button').disabled=true;error('history-error','');
  try{
    const note=await api('articles/read',{path:entry.path});
    if(note.digest!==entry.digest)throw new Error('文章已更新，请刷新文章列表再恢复。');
    const result=await api('articles/restore-preview',{path:entry.path,id:version.id,digest:note.digest});
    if(snapshot!==revision)throw new Error('编辑区已变化，请重新选择历史版本。');
    populateArticle(note);renderReview(result);$('review-heading').scrollIntoView({block:'center'});
  }catch(e){error('history-error',e.message);}
  finally{importing=false;$('preview-button').disabled=false;}
}
$('toggle-articles').addEventListener('click',()=>{
  const opening=$('articles-panel').hidden;
  $('articles-panel').hidden=!opening;$('toggle-articles').setAttribute('aria-expanded',String(opening));$('toggle-articles').textContent=opening?'收起文章管理':'文章管理';
  if(opening)refreshArticles();
});
$('refresh-articles').addEventListener('click',refreshArticles);
$('article-search').addEventListener('input',renderArticles);
$('article-site').addEventListener('change',renderArticles);
$('article-filter').addEventListener('change',renderArticles);
$('close-history').addEventListener('click',closeHistory);
function renderInbox() {
  const query=$('inbox-search').value.trim().toLowerCase();
  const status=$('inbox-filter').value;
  const shown=inboxEntries.filter(entry=>{
    const text=[entry.title,entry.description,entry.url,entry.category,entry.slug,...entry.tags].join(' ').toLowerCase();
    const matches=status==='all'||(status==='active'?['unread','reading'].includes(entry.status):entry.status===status);
    return matches && (!query||text.includes(query));
  });
  const pending=inboxEntries.filter(e=>['unread','reading'].includes(e.status)).length;
  $('inbox-count').textContent='共 '+inboxEntries.length+' 条记录 · '+pending+' 条待处理 · 当前显示 '+shown.length+' 条'+(inboxSkipped?' · '+inboxSkipped+' 条格式异常未显示':'');
  const container=$('inbox-list');container.replaceChildren();
  if(!shown.length){
    const empty=document.createElement('div');empty.className='inbox-empty';empty.textContent=inboxEntries.length?'没有符合筛选条件的记录。':'收件箱还没有记录。选择私人收件箱并保存第一条信息。';container.append(empty);return;
  }
  for(const entry of shown){
    const row=document.createElement('div');row.className='inbox-entry';
    const content=document.createElement('div');content.className='entry-content';
    const title=document.createElement('p');title.className='entry-title';title.textContent=entry.title;
    const meta=document.createElement('p');meta.className='entry-meta';
    const state=document.createElement('span');state.className='entry-state';state.textContent=statusNames[entry.status]||'未读';
    meta.append(state,document.createTextNode(' · '+[entry.date,entry.category,...entry.tags].filter(Boolean).join(' · ')));
    content.append(title,meta);
    if(entry.description){const desc=document.createElement('p');desc.className='entry-desc';desc.textContent=entry.description;content.append(desc);}
    if(entry.url){const source=document.createElement('p');source.className='entry-meta';source.textContent=entry.url;content.append(source);}
    const button=document.createElement('button');button.type='button';button.className='button';button.textContent='载入整理';button.setAttribute('aria-label','载入整理：'+entry.title);button.addEventListener('click',()=>loadInboxEntry(entry.slug));
    row.append(content,button);container.append(row);
  }
}
async function refreshInbox() {
  if(refreshingInbox)return;
  refreshingInbox=true;$('refresh-inbox').disabled=true;error('inbox-error','');
  try{const result=await api('inbox');inboxEntries=result.entries;inboxSkipped=result.skipped;renderInbox();}
  catch(e){error('inbox-error',e.message);}
  finally{refreshingInbox=false;$('refresh-inbox').disabled=false;}
}
async function loadInboxEntry(slug) {
  if(!mayReplace())return;
  importing=true;$('preview-button').disabled=true;
  try{
    const note=await api('inbox/read',{slug});
    populateNote(note,note.title,{slug:note.slug,digest:note.digest,title:note.title,status:note.status});
    $('title').focus();$('title').scrollIntoView({block:'center'});
  }catch(e){error('inbox-error',e.message);}
  finally{importing=false;$('preview-button').disabled=false;}
}
function renderMedia(){
  if(!mediaAudit)return;
  const {entries,missing,totalBytes,duplicateFiles,undetected}=mediaAudit;
  const stats=$('media-stats');stats.replaceChildren();
  for(const [label,value] of [['图片文件',entries.length],['占用空间',formatBytes(totalBytes)],['内容重复',duplicateFiles],['未检测到引用',undetected]]){
    const box=document.createElement('div'), number=document.createElement('strong'), text=document.createElement('span');
    number.textContent=value;text.textContent=label;box.append(number,text);stats.append(box);
  }
  const query=$('media-search').value.toLowerCase().trim(),site=$('media-site').value,filter=$('media-filter').value;
  const matches=entries.filter(item=>(site==='all'||site===item.site)&&(!query||item.path.toLowerCase().includes(query))&&
    (filter==='all'||(filter==='undetected'&&!item.referenceCount)||(filter==='duplicate'&&item.duplicateCount>1)||(filter==='referenced'&&item.referenceCount>0)));
  $('media-count').textContent='符合条件 '+matches.length+' 个文件'+(matches.length>300?'（请搜索以查看其余结果）':'');
  const container=$('media-list');container.replaceChildren();
  if(!matches.length){const e=document.createElement('div');e.className='inbox-empty';e.textContent='没有符合条件的图片。';container.append(e);}
  for(const item of matches.slice(0,300)){
    const row=document.createElement('div');row.className='inbox-entry';
    const content=document.createElement('div');content.className='entry-content';
    const name=document.createElement('p');name.className='entry-title';name.textContent=item.path;
    const meta=document.createElement('p');meta.className='entry-meta';
    meta.textContent=kindNames[item.site]+' · '+formatBytes(item.size)+' · '+(item.referenceCount?'检测到 '+item.referenceCount+' 篇文档引用':'未检测到引用')+(item.duplicateCount>1?' · '+item.duplicateCount+' 个同内容文件':'');
    content.append(name,meta);
    if(item.references.length){const details=document.createElement('details');details.className='entry-meta';const summary=document.createElement('summary');summary.textContent='引用文档';details.append(summary);for(const ref of item.references){const p=document.createElement('p');p.textContent=ref;details.append(p);}content.append(details);}
    row.append(content);container.append(row);
  }
  const missingShown=missing.filter(item=>site==='all'||site===item.site);
  $('media-missing').hidden=!missingShown.length;
  list('media-missing-list',missingShown.slice(0,40).map(item=>kindNames[item.site]+'：'+item.url+'（'+item.references.length+' 篇文档）').concat(missingShown.length>40?['另有 '+(missingShown.length-40)+' 个路径需核对']:[]));
}
async function refreshMedia(){
  if(refreshingMedia)return;
  refreshingMedia=true;$('refresh-media').disabled=true;$('refresh-media').textContent='正在检查…';error('media-error','');
  try{mediaAudit=await api('media');renderMedia();}
  catch(e){error('media-error',e.message);}
  finally{refreshingMedia=false;$('refresh-media').disabled=false;$('refresh-media').textContent='重新检查';}
}
$('toggle-media').addEventListener('click',()=>{
  const opening=$('media-panel').hidden;$('media-panel').hidden=!opening;
  $('toggle-media').setAttribute('aria-expanded',String(opening));$('toggle-media').textContent=opening?'收起图片库':'图片库';
  if(opening)refreshMedia();
});
$('refresh-media').addEventListener('click',refreshMedia);
$('media-search').addEventListener('input',renderMedia);
$('media-site').addEventListener('change',renderMedia);
$('media-filter').addEventListener('change',renderMedia);
$('toggle-inbox').addEventListener('click',()=>{
  const opening=$('inbox-panel').hidden;
  $('inbox-panel').hidden=!opening;$('toggle-inbox').setAttribute('aria-expanded',String(opening));
  $('toggle-inbox').textContent=opening?'收起私人收件箱':'查看私人收件箱';
  if(opening)refreshInbox();
});
$('refresh-inbox').addEventListener('click',refreshInbox);
$('inbox-search').addEventListener('input',renderInbox);
$('inbox-filter').addEventListener('change',renderInbox);
$('new-entry').addEventListener('click',()=>{if(mayReplace())clearEditor();});
$('use-suggested').addEventListener('click',()=>{if(suggestedKind)setKind(suggestedKind);});
$('generate-slug').addEventListener('click',()=>{
  if($('slug').value && !window.confirm('替换当前文件短名？'))return;
  const ascii=$('title').value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,48).replace(/-+$/,'');
  const suffix=crypto.randomUUID().slice(0,8);
  $('slug').value=(ascii||('note-'+today()))+'-'+suffix;invalidate();
});
$('use-template').addEventListener('click',async()=>{
  if(importing||writing)return;
  if($('body').value.trim()){error('edit-error','正文已有内容。为避免覆盖，请在空白正文中使用模板。');return;}
  const snapshot=revision,targetKind=kind();
  $('use-template').disabled=true;
  try{
    const template=await api('template',{kind:targetKind});
    if(snapshot!==revision||targetKind!==kind()||$('body').value.trim())throw new Error('编辑区已变化，请重新选择模板。');
    $('body').value=template.body;
    if(!$('category').value&&template.category)$('category').value=template.category;
    invalidate();error('edit-error','');$('body').focus();
  }catch(e){error('edit-error',e.message);}
  finally{$('use-template').disabled=false;}
});
$('import').addEventListener('change',event=>{const file=event.target.files[0];if(file&&!importing)importNote(file);});
document.querySelectorAll('input[name="kind"]').forEach(el=>el.addEventListener('change',applyKind));
fields.forEach(name=>$(name).addEventListener('input',invalidate));
$('tags').addEventListener('input',renderTagOptions);
$('tag-search').addEventListener('input',renderTagOptions);
$('image-profile').addEventListener('change',renderProfileNote);
$('images').addEventListener('change',event=>{
  const newlySelected=[...event.target.files];event.target.value='';
  if(!newlySelected.length)return;
  const combined=[...selectedImages];
  for(const candidate of newlySelected){
    if(!/\.(png|jpe?g|gif|webp)$/i.test(candidate.name)){error('edit-error','请选择 PNG、JPG、GIF 或 WebP 图片。');return;}
    if(combined.some(f=>f.name.normalize('NFC').toLowerCase()===candidate.name.normalize('NFC').toLowerCase())){
      error('edit-error','存在同名图片，请先移除旧选项或重命名。');return;
    }
    combined.push(candidate);
  }
  if(combined.length>imageLimits.count||combined.some(f=>f.size>imageLimits.individual)||combined.reduce((n,f)=>n+f.size,0)>imageLimits.total){error('edit-error','最多 12 张图片，每张原图不超过 24 MB，合计不超过 48 MB。');return;}
  selectedImages=combined;renderImages();invalidate();error('edit-error','');
});
$('clear-images').addEventListener('click',()=>{selectedImages=[];renderImages();invalidate();});
function renderReview(result){
  plan=result;
  $('empty-preview').hidden=true;$('preview').hidden=false;
  $('visibility').textContent=result.kind==='private'?'私人保存：文件位于 Git 忽略目录，不参与网站构建。':
    (result.restore?'历史版本恢复 · ':'')+'源码状态：'+(publicationNames[result.publication]||'可发布')+'。'+(result.publication==='published'?'重新构建部署后可显示。':'不生成公开文章页面；源码和 public 图片仍可能公开。');
  $('path').textContent=result.path;$('output').textContent=result.markdown;
  $('warnings').hidden=!result.warnings.length;list('warnings-list',result.warnings);
  renderAssetPreviews(result.images);
  $('reviewed').checked=false;$('replace').checked=false;$('replace-field').hidden=!result.exists;
  $('review-label').textContent=result.kind==='private'?'我已经确认私人文件的内容与路径。':'我确认正文、来源、标签和图片均可公开，且不含私人信息。';
  $('save').textContent=result.restore?'确认恢复历史版本':result.kind==='private'?'确认私人保存':result.exists?'确认更新文章':'确认写入'+(publicationNames[result.publication]||'源码');
  updateSave();
}
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(importing||writing)return;
  invalidate();error('edit-error','');
  $('preview-button').disabled=true;
  $('preview-button').textContent=selectedImages.length?'正在处理图片…':'正在生成预览…';
  // Snapshot fields and selected images before requesting the preview.
  const values=currentPayload([]);
  const snapshotRevision=revision;
  const imagesSnapshot=selectedImages.slice();
  try {
    const images=await Promise.all(imagesSnapshot.map(fileBase64));
    const result=await api('preview',{...values,images});
    if(snapshotRevision!==revision||JSON.stringify(values)!==JSON.stringify(currentPayload([])))throw new Error('内容已变更，请重新生成审核预览。');
    renderReview(result);
  } catch(e) { error('edit-error',e.message); }
  finally { $('preview-button').disabled=false;$('preview-button').textContent='生成审核预览'; }
});
$('reviewed').addEventListener('change',updateSave);$('replace').addEventListener('change',updateSave);
$('save').addEventListener('click',async()=>{
  if(!plan||writing)return;
  let refreshTags=false;
  const current=plan;const source=loadedEntry;writing=true;updateSave();error('review-error','');
  const controls=[...form.querySelectorAll('input,select,textarea,button')].filter(el=>!el.disabled);
  // Preserve the reviewed snapshot until the write response returns.
  controls.forEach(el=>el.disabled=true);
  try{
    const result=await api('commit',{id:current.id,reviewed:$('reviewed').checked,allowReplace:$('replace').checked});
    let reloadWarning='';
    if(current.kind!=='private'){
      try{populateArticle(await api('articles/read',{path:result.path}));}
      catch(e){clearEditor();reloadWarning='\n已保存，但编辑区重新载入失败；请从文章管理重新载入。';}
    }
    $('preview').hidden=true;plan=null;
    $('empty-preview').hidden=true;
    $('saved').hidden=false;$('saved').textContent='已保存：'+result.path+(result.backup?'\n旧版本备份：'+result.backup:'')+(result.images.length?'\n已写入 '+result.images.length+' 张图片。':'')+'\n尚未推送 GitHub 或部署网站。'+reloadWarning;
    writtenKind=current.kind;cleanRevision=revision;
    $('build-area').hidden=current.kind==='private';
    $('build-log').hidden=true;
    if(current.kind!=='private') {
      refreshTags=true;
      if(!$('media-panel').hidden)refreshMedia();
      if(!$('articles-panel').hidden)refreshArticles();
      $('site-link').href='http://127.0.0.1:'+previewPorts[current.kind]+'/';
      if(source){
        completedEntry={...source};$('source-actions').hidden=false;
        $('source-result').textContent='原收件记录「'+source.title+'」仍保留在私人目录，可单独更新处理状态。';
        $('source-status').textContent='';$('mark-processed').disabled=source.status==='processed';
        if(source.status==='processed')$('source-status').textContent='原记录已经标为已整理。';
      }
    } else {
      if(!$('inbox-panel').hidden)refreshInbox();
      // Re-read only the saved local record so the next promotion uses the current digest.
      try {
        const note=await api('inbox/read',{slug:$('slug').value});
        loadedEntry={slug:note.slug,digest:note.digest,title:note.title,status:note.status};
      } catch {}
    }
  }catch(e){error('review-error',e.message);}
  finally{controls.forEach(el=>el.disabled=false);writing=false;updateArticleLock();updateSave();if(refreshTags)api('catalog').then(data=>{catalog=data;renderTagOptions();}).catch(()=>{});}
});
$('mark-processed').addEventListener('click',async()=>{
  if(!completedEntry||writing)return;
  const source=completedEntry;$('mark-processed').disabled=true;
  try{
    const result=await api('inbox/status',{slug:source.slug,digest:source.digest,status:'processed'});
    $('source-status').textContent='已标为已整理。原记录仍保留，仅更新本地处理状态。';
    if(loadedEntry?.slug===source.slug){loadedEntry={...source,status:'processed',digest:result.digest};$('entry-status').value='processed';}
    completedEntry=null;
    if(!$('inbox-panel').hidden)refreshInbox();
  }catch(e){$('source-status').textContent=e.message;$('mark-processed').disabled=false;}
});
$('build').addEventListener('click',async()=>{
  if(building||!writtenKind)return;building=true;$('build').disabled=true;$('build').textContent='正在构建…';$('build-log').hidden=false;$('build-log').textContent='正在验证本地静态构建。';
  try{const result=await api('build',{kind:writtenKind});$('build-log').textContent=result.message+'\n'+result.log+(result.ok&&writtenKind==='knowledge'?'\n如预览仍为旧版，请重新启动 pnpm knowledge:preview。':'');}
  catch(e){$('build-log').textContent=e.message;}
  finally{building=false;$('build').disabled=false;$('build').textContent='验证本地构建';}
});
api('catalog').then(data=>{catalog=data;options($('topic'),data.topics);applyKind();renderTagOptions();}).catch(e=>error('edit-error',e.message));
applyKind();
