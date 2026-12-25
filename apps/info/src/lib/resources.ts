import { getCollection, type CollectionEntry } from 'astro:content';
import defaultCategories from '../categories.json';

export type Resource = CollectionEntry<'resources'>;
export const categorySymbols: Record<string,string> = { '文章':'▤','网站':'◎','开源项目':'⌘','研究资料':'◇','课程与教程':'▣','视频':'▷','网站工具':'⊞','数据集':'▦','信息订阅':'◉','灵感素材':'✧' };
export async function getPublicResources(): Promise<Resource[]> {
  return (await getCollection('resources', entry => entry.data.published && (entry.data.publication === undefined || entry.data.publication === 'published')))
    .sort((a,b)=>b.data.added.valueOf()-a.data.added.valueOf()||a.data.title.localeCompare(b.data.title));
}
export function getCategories(resources: Resource[]) {
  return [...new Set([...defaultCategories,...resources.map(r=>r.data.category).sort((a,b)=>a.localeCompare(b,'zh-CN'))])];
}
export function getTags(resources: Resource[]) {
  return [...new Set(resources.flatMap(r=>r.data.tags))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
}
export function resourceHref(entry: Resource) {
  return '/resources/' + entry.id.split('/').map(encodeURIComponent).join('/') + '/';
}
export function categoryHref(category: string) {
  return '/resources/?category=' + encodeURIComponent(category);
}
export function tagHref(tag: string) {
  return '/resources/?tag=' + encodeURIComponent(tag);
}

export const topicGroups = [
  { id:'development', title:'开发与建站', description:'开源项目、网站建设与开发工具。', symbol:'⌘', categories:['开源项目','网站工具'], tags:['开发','建站','代码'] },
  { id:'research', title:'学术与研究', description:'论文、科研资料与数据资源。', symbol:'◇', categories:['研究资料','数据集'], tags:['论文','科研'] },
  { id:'learning', title:'学习与阅读', description:'文章、课程、教程与知识分享。', symbol:'▤', categories:['文章','课程与教程','视频'], tags:[] },
  { id:'discovery', title:'网站与灵感', description:'值得探索的网站、信息订阅和创意素材。', symbol:'✧', categories:['网站','信息订阅','灵感素材'], tags:[] },
];
export function getCollections(resources: Resource[]) {
  return topicGroups.map(topic=>({...topic, resources:resources.filter(entry=>topic.categories.includes(entry.data.category)||entry.data.tags.some(tag=>topic.tags.includes(tag)))}));
}
export function relatedResources(entry: Resource, resources: Resource[]) {
  return resources.filter(item=>item.id!==entry.id)
    .map(item=>({item, score:Number(item.data.category===entry.data.category)*2+item.data.tags.filter(tag=>entry.data.tags.includes(tag)).length+Number(topicGroups.some(topic=>topic.categories.includes(entry.data.category)&&topic.categories.includes(item.data.category)))}))
    .filter(match=>match.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(match=>match.item);
}
