import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync, unlinkSync, writeFileSync, mkdirSync, rmdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import sharp from 'sharp';
import matter from 'gray-matter';
import {readCatalog} from '../../apps/knowledge/.vitepress/catalog.mts';
import { ROOT, catalog, parseImport, prepare, commit, getTemplate, listInbox, getInboxEntry, setInboxStatus, normalizeTags, auditMedia, listArticles, getArticle, listArticleVersions, prepareArticleRestore } from './publisher.mjs';

const base = { kind: 'knowledge', publication: 'published', title: '测试文章', description: '示例摘要', slug: 'publisher-test-' + randomUUID(), date: '2026-12-22', tags: ['测试','Markdown','测试'], topic: 'topics/computer-science/programming', category: '技术实践', body: '# 原标题\n\n这是测试正文。', order: 10, images: [] };
const png = (await sharp({create:{width:2,height:2,channels:4,background:'#99ccdd'}}).png().toBuffer()).toString('base64');
const file = relative => resolve(ROOT, relative);
const parsed = plan => matter(plan.markdown);
test('导入 Markdown 只读取约定的 YAML 属性', async () => {
  const result = parseImport('---\ntitle: 笔记\ndate: 2026-12-22\ntags: [学习, 技术]\ninternal: private\n---\n# 笔记\n正文', 'example-note.md');
  assert.equal(result.title, '笔记');
  assert.equal(result.slug, 'example-note');
  assert.equal(result.date, '2026-12-22');
  assert.deepEqual(result.tags, ['学习','技术']);
  assert.deepEqual(result.ignoredFields, ['internal']);
  assert.equal(result.body, '# 笔记\n正文');
  assert.throws(() => parseImport('---js\n({title: "bad"})\n---\ntext'), /非 YAML/);
});
test('知识库使用真实目录与安全单行标题，预览不写文件', async () => {
  assert.ok(catalog().topics.some(t => t.path === base.topic));
  const plan = await prepare(base);
  assert.equal(plan.relative, 'apps/knowledge/' + base.topic + '/' + base.slug + '.md');
  assert.deepEqual(parsed(plan).data.tags, ['测试','Markdown']);
  assert.equal(parsed(plan).data.order, 10);
  assert.match(parsed(plan).content, /# 测试文章/);
  assert.doesNotMatch(parsed(plan).content, /# 原标题/);
  assert.equal(existsSync(file(plan.relative)), false);
  await assert.rejects(() => prepare({...base, topic:'topics/unknown'}), /存在的知识库分类/);
  await assert.rejects(() => prepare({...base, slug:'../unsafe'}), /文件名/);
  await assert.rejects(() => prepare({...base, slug:'index'}), /文件名/);
  await assert.rejects(() => prepare({...base, date:'2026-02-30'}), /日期不存在/);
  await assert.rejects(() => prepare({...base, title:'a\nb'}), /单行/);
  assert.match((await prepare({...base, title:'<div> {{ test }}'})).markdown, /# &lt;div&gt; &#123;&#123; test &#125;&#125;/);
});
test('基础主题自动纳入发布台，博客和信息类别读取各自配置', async () => {
  const current = catalog();
  assert.ok(current.topics.some(t => t.path === 'topics/mathematics-statistics/applied-statistics' && t.label === '数学与统计 / 应用统计与数据分析'));
  assert.ok(current.topics.some(t => t.path === 'topics/humanities-social-sciences/history-culture'));
  for (const [site, categories] of [['blog', current.blogCategories], ['info', current.resourceCategories]]) {
    const presets = JSON.parse(readFileSync(file('apps/' + site + '/src/categories.json'), 'utf8'));
    assert.deepEqual(categories.slice(0, presets.length), [...new Set(presets)]);
  }
  assert.ok(current.blogCategories.includes('学习与成长'));
  assert.ok(current.resourceCategories.includes('数据集'));
});
test('公开使用的自定义分类自动成为发布台候选，不需要新建分类文件夹', async () => {
  const created = [];
  try {
    for (const kind of ['blog', 'info']) {
      const slug = 'publisher-category-test-' + randomUUID();
      const category = '测试自定义分类-' + slug;
      const plan = await prepare({...base, kind, slug, category, url:'https://example.com/test'});
      created.push(file(commit(plan).path));
      const categories = kind === 'blog' ? catalog().blogCategories : catalog().resourceCategories;
      assert.ok(categories.includes(category));
      assert.equal(parsed(plan).data.category, category);
    }
  } finally {
    for (const path of created.reverse()) unlinkSync(path);
  }
});
test('标签预设统一别名、大小写和重复值，同时允许新标签与嵌套标签', async () => {
  const input = ['#Python', 'ｐｙｔｈｏｎ', 'Vue.js', 'vue', 'AI', '人工智能', '新标签', 'Study/Math', 'study/math'];
  assert.deepEqual(normalizeTags(input), ['Python','Vue','人工智能','新标签','Study/Math']);
  const plan = await prepare({...base,tags:input});
  assert.deepEqual(parsed(plan).data.tags, ['Python','Vue','人工智能','新标签','Study/Math']);
  assert.ok(plan.warnings.some(w=>w.includes('统一标签')));
  assert.throws(()=>normalizeTags(['#']), /标签/);
  assert.throws(()=>normalizeTags(['a,b']), /标签/);
});
test('标签候选仅统计公开内容，私有记录与草稿不纳入候选', async () => {
  const id=randomUUID();
  const tag='公开测试-'+id, draftTag='草稿测试-'+id, privateTag='私人测试-'+id;
  const created=[];
  try {
    const blog=await prepare({...base,kind:'blog',slug:'tag-public-'+id,tags:[tag,'vue.js']});
    created.push(file(commit(blog).path));
    const privateNote=await prepare({...base,kind:'private',slug:'tag-private-'+id,tags:[privateTag]});
    created.push(file(commit(privateNote).path));
    const draftPath=file('apps/blog/src/content/posts/tag-draft-'+id+'.md');
    writeFileSync(draftPath,matter.stringify('测试草稿',{title:'测试',description:'测试',date:'2026-12-22',category:'技术实践',tags:[draftTag],draft:true}),{flag:'wx'});created.push(draftPath);
    const suggestions=catalog().tagSuggestions;
    assert.equal(suggestions.find(t=>t.label===tag)?.count,1);
    assert.ok(suggestions.find(t=>t.label==='Vue').count>=1);
    assert.ok(!suggestions.some(t=>[privateTag,draftTag].includes(t.label)));
    assert.ok(suggestions.some(t=>t.label==='Python'));
    const next=await prepare({...base,kind:'info',url:'https://example.com/',tags:[tag.toUpperCase()]});
    assert.deepEqual(parsed(next).data.tags,[tag]);
  } finally { for(const path of created.reverse())unlinkSync(path); }
});
test('发表、修订、创建、收录和捕获日期分别保存，来源可再次导入', async () => {
  const source='https://example.com/study';
  const blog=await prepare({...base,kind:'blog',date:'2026-12-18',secondaryDate:'2026-12-22',url:source});
  const note=parseImport(blog.markdown,'sample.md');
  assert.equal(note.date,'2026-12-18');
  assert.deepEqual(note.dates,{updated:'2026-12-22',date:'2026-12-18'});
  assert.equal(note.url,source);
  const knowledge=await prepare({...base,secondaryDate:'2026-12-20',url:source});
  assert.equal(parseImport(knowledge.markdown).dates.created,'2026-12-20');
  assert.equal(parseImport(knowledge.markdown).url,source);
  await assert.rejects(() => prepare({...base,secondaryDate:'2026-12-23'}), /创建日期/);
  await assert.rejects(() => prepare({...base,kind:'blog',secondaryDate:'2026-12-01'}), /修订日期/);
  const privateNote=await prepare({...base,kind:'private',date:'2026-12-22',dateHints:note.dates});
  const imported=parseImport(privateNote.markdown);
  assert.equal(imported.date,'2026-12-22');
  assert.equal(imported.dates.date,'2026-12-18');
  assert.equal(imported.dates.updated,'2026-12-22');
});
test('修订同名文档保留可选日期，改变原发表日期时审核提醒', async () => {
  const slug='publisher-date-test-'+randomUUID();
  const first=await prepare({...base,kind:'blog',slug,date:'2026-12-18',secondaryDate:'2026-12-20'});
  const saved=commit(first);
  try {
    const next=await prepare({...base,kind:'blog',slug,date:'2026-12-19'});
    assert.equal(parseImport(next.markdown).dates.updated,'2026-12-20');
    assert.ok(next.warnings.some(w=>w.includes('原文章发表日期')));
  } finally{unlinkSync(file(saved.path));}
});
test('博客独立生成元数据，精选信息仅存摘要和链接', async () => {
  const blog = await prepare({...base,kind:'blog'});
  assert.equal(blog.relative, 'apps/blog/src/content/posts/' + base.slug + '.md');
  assert.equal(parsed(blog).data.category, '技术实践');
  assert.equal(parsed(blog).data.draft, false);
  assert.doesNotMatch(parsed(blog).content, /# 原标题/);
  const info = await prepare({...base,kind:'info',url:'https://example.com/reading'});
  assert.equal(info.relative, 'apps/info/src/content/resources/' + base.slug + '.md');
  assert.equal(parsed(info).data.published, true);
  assert.equal(parsed(info).data.url, 'https://example.com/reading');
  assert.equal(parsed(info).content.trim(), '');
  assert.ok(info.warnings.length);
  await assert.rejects(() => prepare({...base,kind:'info',url:'file:///tmp/note'}), /HTTP/);
});
test('公开图片需明确选择，仅复制已引用图片并转换本地路径', async () => {
  const plan = await prepare({...base, body:'![[photos/one.png|图示]]\n\n![另一张](<second image.png>)', images:[
    {name:'one.png',base64:png},{name:'second image.png',base64:png},{name:'unused.png',base64:png}
  ]});
  assert.equal(plan.assets.length, 1); // identical bytes, same public path
  assert.match(plan.markdown, /!\[图示\]\(\/media\/computer-science\/programming\//);
  assert.match(plan.markdown, /!\[另一张\]\(\/media\/computer-science\/programming\//);
  assert.ok(plan.warnings.some(w => w.includes('unused.png')));
  assert.ok(plan.assets.every(a=>!existsSync(file(a.relative))));
  await assert.rejects(() => prepare({...base, body:'![[missing.png]]'}), /未选择图片/);
  await assert.rejects(() => prepare({...base, body:'![one](one.png)', images:[{name:'one.png',base64:'dGVzdA=='}]}), /图片文件格式/);
});
test('公开文档拦截常见未转换双链、本机链接、原始 HTML，私人文档保留原文', async () => {
  await assert.rejects(() => prepare({...base, body:'[[私人笔记]]'}), /双链/);
  await assert.rejects(() => prepare({...base, body:'[文件](file:///tmp/secret)'}), /本机/);
  await assert.rejects(() => prepare({...base, body:'<div>secret</div>'}), /HTML/);
  await assert.rejects(() => prepare({...base, body:'![remote](https://example.com/a.png)'}), /远程图片/);
  const privatePlan = await prepare({...base,kind:'private',body:'[[私人笔记]]\n\n![[secret.png]]'});
  assert.match(parsed(privatePlan).content, /\[\[私人笔记\]\]/);
  assert.equal(privatePlan.relative, 'private-inbox/entries/' + base.slug + '.md');
});
test('本地保存须确认覆盖，过期预览被拒绝，原文备份', async () => {
  const input = {...base,kind:'private',slug:'publisher-test-' + randomUUID()};
  const first = await prepare(input);
  const created = [];
  try {
    const saved = commit(first);
    created.push(file(saved.path));
    assert.equal(readFileSync(file(saved.path), 'utf8'), first.markdown);
    assert.throws(() => commit(first), /预览后发生变化/);
    const updated = await prepare({...input,body:'更新后的测试正文。'});
    assert.throws(() => commit(updated), /单独确认覆盖/);
    const replaced = commit(updated, true);
    assert.ok(replaced.backup);
    created.push(file(replaced.backup));
    assert.equal(readFileSync(file(replaced.backup),'utf8'), first.markdown);
    assert.equal(readFileSync(file(saved.path),'utf8'), updated.markdown);
  } finally {
    for(const path of created.reverse()) unlinkSync(path);
  }
});

test('Obsidian 模板导入仅提供去向建议，正确读取短名、分类、排序与状态', async () => {
  const raw = ['---','title: ""','publish_to: knowledge','slug: my-note','topic: topics/computer-science/programming','order: 12','status: reading','updated: 2026-12-22','---','## 内容'].join('\n');
  const note = parseImport(raw, '中文笔记.md');
  assert.equal(note.title, '中文笔记');
  assert.equal(note.slug, 'my-note');
  assert.equal(note.suggestedKind, 'knowledge');
  assert.equal(note.topic, base.topic);
  assert.equal(note.order, 12);
  assert.equal(note.status, 'reading');
  assert.equal((await prepare({...base, ...note, kind:'private', description:'', images:[]})).kind, 'private');
  for (const kind of ['private','knowledge','blog','info']) {
    const template = getTemplate(kind);
    assert.ok(template.name.endsWith('.md'));
    assert.ok(template.body.startsWith('##'));
  }
  assert.throws(() => getTemplate('../unsafe'), /有效的模板/);
});
test('公开知识和博客可选择追加来源，不暴露私人收件状态或建议字段', async () => {
  const source = 'https://example.com/reading?x=1';
  for (const kind of ['blog','knowledge']) {
    const result = await prepare({...base,kind,url:source,status:'reading',suggestedKind:'info'});
    assert.ok(parsed(result).content.includes('- <' + source + '>'));
    assert.equal(parsed(result).data.status, undefined);
    assert.equal(parsed(result).data.publish_to, undefined);
  }
  const already = await prepare({...base,url:source,body:'[来源]('+source+')'});
  assert.equal(parsed(already).content.match(/https:\/\/example.com/g).length,1);
});
test('私人收件、重复网址提醒、精选整理、保留原文和更新状态闭环', async () => {
  const slug='publisher-test-'+randomUUID();
  const source='https://example.com/'+slug;
  const original='这是私人整理笔记。[[私人资料]]';
  const created=[];
  try {
    const first=await prepare({...base, kind:'private', slug, url:source, body:original, status:'reading', suggestedKind:'knowledge'});
    const saved=commit(first);created.push(file(saved.path));
    const entry=getInboxEntry(slug);
    assert.equal(entry.body,original);
    assert.equal(entry.status,'reading');
    assert.equal(entry.suggestedKind,'knowledge');
    assert.equal(entry.topic,base.topic);
    const summary=listInbox().entries.find(e=>e.slug===slug);
    assert.equal(summary.status,'reading');
    assert.equal(summary.body,undefined);
    const duplicate=await prepare({...base,kind:'private',slug:slug+'-copy',url:source});
    assert.ok(duplicate.warnings.some(w=>w.includes('相同来源网址')));
    const publicPlan=await prepare({...base,...entry,kind:'info',images:[]});
    assert.equal(parsed(publicPlan).content.trim(),'');
    assert.equal(parsed(publicPlan).data.url,source);
    const published=commit(publicPlan);created.push(file(published.path));
    assert.equal(getInboxEntry(slug).status,'reading'); // writing public source does not change private entry automatically
    const update=setInboxStatus(slug,entry.digest,'processed');
    created.push(file(update.backup));
    assert.equal(getInboxEntry(slug).status,'processed');
    assert.equal(getInboxEntry(slug).body,original);
    assert.equal(getInboxEntry(slug).suggestedKind,'knowledge');
    assert.equal(readFileSync(file(update.backup),'utf8'),first.markdown);
    assert.throws(()=>setInboxStatus(slug,entry.digest,'archived'),/发生变化/);
    assert.throws(()=>setInboxStatus(slug,update.digest,'deleted'),/状态不合法/);
    assert.throws(()=>getInboxEntry('../secret'),/名称不合法/);
  } finally {
    for(const path of created.reverse()) unlinkSync(path);
  }
});

test('Web Clipper 模板默认私人收集，生成字段兼容本地发布台', async () => {
  for (const name of ['01-quick-capture.json','02-private-article.json']) {
    const template = JSON.parse(readFileSync(file('templates/web-clipper/' + name),'utf8'));
    assert.equal(template.schemaVersion,'0.1.0');
    assert.equal(template.behavior,'create');
    assert.equal(template.path,'00-Inbox');
    assert.equal(template.properties.find(p=>p.name==='publish_to').value,'private');
    assert.equal(template.properties.find(p=>p.name==='status').value,'unread');
    assert.equal(template.properties.find(p=>p.name==='url').value,'{{url}}');
    assert.equal(template.properties.find(p=>p.name==='captured').type,'date');
    // The default template intentionally only saves selected text, not the complete article.
    assert.equal(template.noteContentFormat.includes('{{content}}'), name==='02-private-article.json');
    const simulatedVariables = {
      '{{title}}':'测试网页',
      '{{description}}':'网页元描述，发布时需改写',
      '{{url}}':'https://example.com/clipper-test',
      '{{date|date:"YYYY-MM-DD"}}':'2026-12-22',
    };
    const metadata=Object.fromEntries(template.properties.map(p=>[p.name, p.type==='multitext' ? p.value.split(',').map(x=>x.trim()) : simulatedVariables[p.value] ?? p.value]));
    const markdown=matter.stringify(template.noteContentFormat.replace('{{selection}}','私人选段').replace('{{content}}','私人文章正文'),metadata);
    const note=parseImport(markdown,'2026-12-22 - 测试网页.md');
    assert.equal(note.suggestedKind,'private');
    assert.equal(note.title,'测试网页');
    assert.equal(note.date,'2026-12-22');
    assert.equal(note.url,'https://example.com/clipper-test');
    assert.equal(note.status,'unread');
    assert.deepEqual(note.tags,['web-clipper']);
    const input={...base,...note,slug:'publisher-clip-test-'+randomUUID(),kind:'private',images:[]};
    const plan=await prepare(input);
    assert.ok(plan.relative.startsWith('private-inbox/entries/'));
    assert.match(parsed(plan).content,/私人/);
    const publicPlan=await prepare({...input,kind:'info',description:'自己的摘要'});
    assert.equal(parsed(publicPlan).content.trim(),'');
    assert.equal(parsed(publicPlan).data.description,'自己的摘要');
  }
});

test('摄影与普通文章策略自动纠正 EXIF 方向，清理元数据且不公开原文件名', async () => {
  const original=await sharp({create:{width:3000,height:1000,channels:3,background:'#728c99'}}).withMetadata({orientation:6}).jpeg().toBuffer();
  const meta=await sharp(original).metadata();
  assert.ok(meta.exif);assert.equal(meta.orientation,6);
  const images=[{name:'private-camera-name.jpg',base64:original.toString('base64')}];
  for(const [imageProfile,longEdge] of [['standard',1920],['photography',2800]]){
    const plan=await prepare({...base,kind:'blog',body:'![[private-camera-name.jpg]]',images,imageProfile});
    const asset=plan.assets[0];
    const output=await sharp(asset.bytes).metadata();
    assert.equal(output.format,'webp');
    assert.equal(output.height,longEdge);
    assert.ok(output.width<output.height);
    assert.equal(output.exif,undefined);assert.equal(output.xmp,undefined);assert.equal(output.iptc,undefined);
    assert.equal(asset.originalWidth,1000);assert.equal(asset.originalHeight,3000);
    assert.equal(asset.originalBytes,original.length);
    assert.doesNotMatch(plan.markdown,/private-camera-name/);
    assert.match(asset.relative,/\/[a-f0-9]{20}\.webp$/);
    assert.ok(!existsSync(file(asset.relative)));
  }
  assert.equal((await sharp(original).metadata()).orientation,6);
});

test('图表无损策略不放大、小图保留像素；未引用的无效图片不进入公开文件',async()=>{
  const original=await sharp({create:{width:13,height:7,channels:3,background:'#d9a042'}}).png().toBuffer();
  const plan=await prepare({...base,body:'![图表](chart.png)\n![同图](copy.png)',imageProfile:'diagram',images:[
    {name:'chart.png',base64:original.toString('base64')},
    {name:'copy.png',base64:original.toString('base64')},
    {name:'unused.png',base64:'dGVzdA=='}
  ]});
  assert.equal(plan.assets.length,1);assert.deepEqual(plan.assets[0].sources,['chart.png','copy.png']);
  assert.deepEqual(await sharp(plan.assets[0].bytes).removeAlpha().raw().toBuffer(),await sharp(original).removeAlpha().raw().toBuffer());
  assert.equal(plan.assets[0].width,13);assert.equal(plan.assets[0].height,7);
  assert.ok(plan.warnings.some(w=>w.includes('unused.png')));
  await assert.rejects(()=>prepare({...base,body:'![图](a.jpg)',images:[{name:'a.jpg',base64:png}]}),/无法安全处理/);
  await assert.rejects(()=>prepare({...base,body:'![图](/tmp/a.png)',images:[{name:'a.png',base64:png}]}),/不存在或不安全/);
});

test('动图 WebP 保留 GIF 帧数和播放间隔',async()=>{
  const bytes=await sharp(Buffer.from([255,0,0,255,0,0,255,255]),{raw:{width:1,height:2,channels:4,pageHeight:1}}).gif({delay:[100,200],loop:0}).toBuffer();
  const plan=await prepare({...base,kind:'blog',body:'![动画](demo.gif)',images:[{name:'demo.gif',base64:bytes.toString('base64')}]});
  const asset=plan.assets[0], meta=await sharp(asset.bytes,{animated:true}).metadata();
  assert.equal(asset.frames,2);assert.equal(asset.width,1);assert.equal(asset.height,1);
  assert.deepEqual(meta.delay,[100,200]);assert.equal(meta.loop,0);
});

test('仅审核后保存 WebP；图片库检查引用与重复文件，不读取私人目录、不删除',async()=>{
  const slug='publisher-media-test-'+randomUUID();
  const input={...base,kind:'blog',slug,body:'![图片](source.png)',images:[{name:'source.png',base64:png}]};
  const plan=await prepare(input), asset=plan.assets[0];
  const draft=file('apps/blog/src/content/posts/'+slug+'-draft.md');
  const duplicate=file('apps/blog/public/media/'+slug+'/duplicate.webp');
  const created=[];
  try{
    assert.ok(!existsSync(file(asset.relative)));
    const result=commit(plan);created.push(file(result.path),file(asset.relative));
    assert.deepEqual(readFileSync(file(asset.relative)),asset.bytes);
    const next=await prepare(input);
    assert.equal(next.assets[0].relative,asset.relative);
    assert.equal(next.assets[0].alreadyExists,true);
    writeFileSync(duplicate,asset.bytes,{flag:'wx'});created.push(duplicate);
    writeFileSync(draft,matter.stringify('![缺图](/media/'+slug+'/missing.webp)',{title:'测试草稿',description:'测试',date:'2026-12-22',category:'技术实践',draft:true,tags:[]}),{flag:'wx'});created.push(draft);
    const audit=await auditMedia();
    const found=audit.entries.find(item=>item.path===asset.relative);
    assert.equal(found.referenceCount,1);assert.ok(found.duplicateCount>=2);
    const unreferenced=audit.entries.find(item=>item.url==='/media/'+slug+'/duplicate.webp');
    assert.equal(unreferenced.referenceCount,0);assert.ok(unreferenced.duplicateCount>=2);
    assert.ok(audit.missing.some(item=>item.url==='/media/'+slug+'/missing.webp'));
    assert.ok(audit.entries.every(item=>/^apps\/(blog|knowledge)\/public\/media\//.test(item.path)));
    assert.ok(existsSync(duplicate));
  }finally{
    for(const path of created.reverse())unlinkSync(path);
    if(existsSync(dirname(duplicate)))rmdirSync(dirname(duplicate));
  }
});

test('三种站点的发布状态统一；草稿、归档不参与公开目录和标签',async()=>{
  const created=[];
  const tag='state-test-'+randomUUID();
  try{
    for(const kind of ['knowledge','blog','info']){
      for(const publication of ['draft','published','archived']){
        const slug='publisher-state-'+randomUUID(),title=kind+'-'+publication;
        const plan=await prepare({...base,kind,slug,title,publication,url:'https://example.com/test/'+slug,tags:[publication==='published'?tag+'-live':tag+'-hidden']});
        assert.equal(parsed(plan).data.publication,publication);
        if(kind==='blog')assert.equal(parsed(plan).data.draft,publication!=='published');
        if(kind==='info')assert.equal(parsed(plan).data.published,publication==='published');
        const saved=commit(plan);created.push(file(saved.path));
        assert.equal(getArticle(saved.path).publication,publication);
        const entry=listArticles().entries.find(x=>x.path===saved.path);
        assert.equal(entry.publication,publication);assert.equal(entry.kind,kind);
        if(kind==='knowledge'){
          const excluded=[];readCatalog(excluded);
          assert.equal(excluded.includes(saved.path.replace('apps/knowledge/','')),publication!=='published');
        }
      }
    }
    const tags=catalog().tagSuggestions;
    assert.ok(tags.some(x=>x.label===tag+'-live'&&x.count===3));
    assert.ok(!tags.some(x=>x.label===tag+'-hidden'));
    await assert.rejects(()=>prepare({...base,publication:'secret'}),/发布状态/);
    assert.equal((await prepare({...base,publication:undefined})).publication,'draft');
    assert.ok(!listArticles().entries.some(x=>/\/(index|template)\.md$/.test(x.path)));
    for(const path of ['apps/knowledge/topics/computer-science/index.md','apps/blog/src/content/posts/template.md','private-inbox/entries/example.md','apps/blog/src/content/posts/../example.md']){
      assert.throws(()=>getArticle(path));
    }
  }finally{for(const path of created.reverse())unlinkSync(path);}
});

test('重新编辑锁定原路径及载入版本，保留自定义字段，历史快照可精确恢复',async()=>{
  const slug='publisher-version-'+randomUUID(),input={...base,kind:'blog',slug,publication:'draft',body:'第一版正文。'};
  const initial=await prepare(input);
  const created=[];
  let versionDir;
  try{
    // Simulate an existing article with custom YAML and formatting.
    const original=matter.stringify('\n第一版正文。\n',{...parsed(initial).data,custom:{cover:'example',pinned:true}});
    writeFileSync(file(initial.relative),original,{flag:'wx'});created.push(file(initial.relative));
    const loaded=getArticle(initial.relative);
    assert.equal(loaded.publication,'draft');assert.match(loaded.body,/第一版/);
    assert.deepEqual(listArticleVersions(initial.relative).versions,[]);
    await assert.rejects(()=>prepare({...input,editPath:initial.relative,editDigest:'stale',publication:'published'}),/已变化/);
    await assert.rejects(()=>prepare({...input,slug:slug+'-different',editPath:initial.relative,editDigest:loaded.digest}),/已变化/);
    const edit=await prepare({...input,editPath:initial.relative,editDigest:loaded.digest,publication:'published',body:'第二版正文。'});
    assert.deepEqual(parsed(edit).data.custom,{cover:'example',pinned:true});
    assert.equal(parsed(edit).data.draft,false);
    assert.throws(()=>commit(edit),/单独确认覆盖/);
    const saved=commit(edit,true);created.push(file(saved.backup));versionDir=dirname(file(saved.backup));
    assert.ok(saved.backup.startsWith('private-inbox/article-versions/'+initial.relative+'/'));
    assert.equal(readFileSync(file(saved.backup),'utf8'),original);
    const versions=listArticleVersions(initial.relative).versions;
    assert.equal(versions.length,1);assert.equal(versions[0].publication,'draft');
    const current=getArticle(initial.relative);
    assert.equal(current.digest,saved.digest);assert.equal(current.publication,'published');
    assert.throws(()=>prepareArticleRestore(initial.relative,versions[0].id,loaded.digest),/已变化/);
    assert.throws(()=>prepareArticleRestore(initial.relative,'../../wrong',current.digest),/编号/);
    const restore=prepareArticleRestore(initial.relative,versions[0].id,current.digest);
    assert.equal(restore.markdown,original);assert.equal(restore.publication,'draft');
    assert.equal(readFileSync(file(initial.relative),'utf8'),edit.markdown);
    const restored=commit(restore,true);created.push(file(restored.backup));
    assert.equal(readFileSync(file(initial.relative),'utf8'),original);
    assert.equal(readFileSync(file(restored.backup),'utf8'),edit.markdown);
    assert.equal(listArticleVersions(initial.relative).versions.length,2);
    assert.equal(getArticle(initial.relative).publication,'draft');
    assert.throws(()=>commit(restore,true),/预览后发生变化/);
  }finally{
    for(const path of created.reverse())unlinkSync(path);
    if(versionDir&&existsSync(versionDir))rmdirSync(versionDir);
  }
});

test('旧版发布字段仍兼容，不会因开启管理而修改现有文章',async()=>{
  const paths=['apps/blog/src/content/posts/start-here.md','apps/info/src/content/resources/github.md'];
  for(const path of paths){
    const old=readFileSync(file(path),'utf8');
    assert.equal(getArticle(path).publication,'published');
    assert.equal(readFileSync(file(path),'utf8'),old);
  }
});
