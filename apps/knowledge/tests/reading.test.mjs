import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaults, sanitizePreferences, toggleLayout } from '../src/lib/reader-preferences.ts';
import { parseReadingState, updateVisit } from '../src/lib/reading-store.ts';
import { paginate } from '../src/lib/library-filters.ts';

test('preferences validate values, migrate legacy sizes, and preserve other settings',()=>{
  assert.deepEqual(sanitizePreferences(null),defaults);
  assert.deepEqual(sanitizePreferences({fontsize:'large',width:'wide',surface:'paper',font:'bad'}),{...defaults,fontsize:'19',width:'wide',surface:'paper'});
  assert.equal(sanitizePreferences({fontsize:80}).fontsize,defaults.fontsize);
});
test('sidebars toggle independently, including focus mode',()=>{
  assert.equal(toggleLayout('all','nav'),'hide-nav');
  assert.equal(toggleLayout('hide-nav','toc'),'focus');
  assert.equal(toggleLayout('focus','nav'),'hide-toc');
  assert.equal(toggleLayout('hide-toc','toc'),'all');
});
test('reading records normalize paths, clamp values, and reject invalid storage',()=>{
  assert.deepEqual(parseReadingState('no-json'),{favorites:[],visits:[]});
  const p='/topics/computer-science/rss';
  const state=parseReadingState(JSON.stringify({favorites:[p,p+'/','https://example.com'],visits:[{path:p+'/',visited:1,progress:120,position:-1}]}));
  assert.deepEqual(state,{favorites:[p],visits:[{path:p,visited:1,progress:100,position:0}]});
  assert.deepEqual(updateVisit(state,{path:p,visited:2,progress:20,position:100}).visits,[{path:p,visited:2,progress:20,position:100}]);
});
test('paging 2003 entries yields no gaps or duplicates and clamps invalid pages',()=>{
  const entries=Array.from({length:2003},(_,i)=>i);
  const pages=paginate(entries,1,40).totalPages;
  assert.equal(pages,51);
  assert.deepEqual(Array.from({length:pages},(_,i)=>paginate(entries,i+1,40).items).flat(),entries);
  assert.equal(paginate(entries,999,40).items.length,3);
  assert.equal(paginate([],NaN,13).page,1);
});
