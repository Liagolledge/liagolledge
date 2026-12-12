/**
 * Daily Two Journal — selected source excerpt, December 2026.
 * Copyright 2026 Lia Golledge.
 * Illustrates the original prototype's blank record schema and local storage.
 * Not the complete application. No personal data or integration settings.
 */

let db;
const blank=k=>({date:k,intent:'',action:'',signs:'',photos:[],progress:'',goal:'',status:''});
function openDatabase(){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('daily-two-journal-1',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('data');
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
 })
}
function store(key,val){
 return new Promise((resolve,reject)=>{
  const w=val!==undefined,tx=db.transaction('data',w?'readwrite':'readonly'),s=tx.objectStore('data'),q=w?s.put(val,key):s.get(key);
  tx.oncomplete=()=>resolve(q.result);tx.onabort=()=>reject(tx.error)
 })
}
const states=['Small step','Moving forward','Breakthrough','Taking a pause','Goal reached'];
const sections=['Intentions','Inspired action','The signs','Goal progress','Photos'];
