import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {createApi} from '../src/api.mjs';
const description='После подключения возникла проблема';
const auto=(title)=>createApi('unused.json')('classifyAuto',{title,description});
test('Разные написания Wi-Fi дают два признака вместе со словом сеть',()=>{
 for(const word of ['Wi-Fi','Wi‑Fi','Wi–Fi','Wi Fi','WiFi']){
  const r=auto(word+' сеть');
  assert.equal(r.data?.categoryId,'Сеть',word);
  assert.deepEqual(r.data.evidence.Сеть,['wifi','сеть']);
 }
});
test('Повтор варианта Wi-Fi считается одним признаком',()=>{
 const r=auto('Wi‑Fi Wi-Fi');
 assert.equal(r.error.code,'NEEDS_CLARIFICATION');
 assert.deepEqual(r.error.details.assessment.evidence.Сеть,['wifi']);
});
test('Похожие подстроки не дают второго признака',()=>{
 assert.equal(auto('xWi‑Fi сеть').error.code,'NEEDS_CLARIFICATION');
 assert.equal(auto('Wi‑Fix сеть').error.code,'NEEDS_CLARIFICATION');
});
test('Заявка с типографским дефисом сохраняется как Сеть',()=>{
 const dir=mkdtempSync(join(tmpdir(),'sd5-'));
 try{
  const path=join(dir,'store.json');const api=createApi(path);
  const r=api('create',{ownerId:'demo',title:'Wi‑Fi сеть',description});
  assert.equal(r.data?.categoryId,'Сеть');
  assert.equal(JSON.parse(readFileSync(path)).tickets[0].title,'Wi‑Fi сеть');
 }finally{rmSync(dir,{recursive:true,force:true});}
});
