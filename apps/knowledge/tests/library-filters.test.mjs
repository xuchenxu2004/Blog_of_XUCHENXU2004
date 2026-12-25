import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchesLibraryEntry, compareLibraryEntries } from '../src/lib/library-filters.ts';

const rss = { title:'RSS 信息订阅', keywords:'RSS 信息订阅 计算机科学 个人站点', topic:'/topics/computer-science/', tags:['RSS','个人站点'], date:'2026-12-23' };
const game = { title:'游戏指南', keywords:'游戏指南 Minecraft', topic:'/topics/games/', tags:['Minecraft'], date:'2026-12-24' };
const undated = { title:'未标日期', keywords:'未标日期', topic:'/topics/games/', tags:[], date:'' };
const all = { query:'', topic:'', tag:'' };
test('metadata filter handles case, multiple terms, and combined tags and topics', () => {
  assert.equal(matchesLibraryEntry(rss, {...all, query:' rss  计算机科学 ', topic:rss.topic, tag:'RSS'}),true);
  assert.equal(matchesLibraryEntry(rss, {...all, query:'RSS Minecraft'}),false);
  assert.equal(matchesLibraryEntry(rss, {...all, topic:game.topic}),false);
  assert.equal(matchesLibraryEntry(rss, {...all, tag:'Minecraft'}),false);
  assert.equal(matchesLibraryEntry(undated, all),true);
});
test('date sorting puts missing dates last in both directions', () => {
  const entries = [undated,rss,game];
  assert.deepEqual([...entries].sort((a,b)=>compareLibraryEntries(a,b,'recent')),[game,rss,undated]);
  assert.deepEqual([...entries].sort((a,b)=>compareLibraryEntries(a,b,'oldest')),[rss,game,undated]);
});
test('title sort follows Chinese locale comparison', () => {
  assert.equal(compareLibraryEntries(rss,game,'title'),rss.title.localeCompare(game.title,'zh-CN'));
});

test('nested categories match ancestors but not similar prefixes', () => {
  const nested = {...rss, topic:'/topics/computer-science/web-development/'};
  assert.equal(matchesLibraryEntry(nested, {...all,topic:'/topics/computer-science/'}),true);
  assert.equal(matchesLibraryEntry(nested, {...all,topic:'/topics/computer/'}),false);
});
