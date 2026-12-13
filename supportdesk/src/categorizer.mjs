import {ruleSet} from './catalog.mjs';
export function assess({title,description}){
 const text=(title+' '+description).toLowerCase().replaceAll('ё','е').replace(/\bwi[ -]?fi\b/g,'wifi');
 const tokens=new Set(text.match(/[\p{L}\p{N}]+/gu)||[]);
 const evidence=Object.fromEntries(Object.entries(ruleSet.categories).map(([k,words])=>[k,words.filter(w=>tokens.has(w)).sort()]).filter(([,v])=>v.length));
 const candidates=Object.keys(evidence);let category,reason;
 if(!candidates.length){category='Прочее';reason='Признаки не найдены';}
 else if(candidates.length>1){category='Требует уточнения';reason='Несколько категорий';}
 else if(evidence[candidates[0]].length<ruleSet.minDistinct){category='Требует уточнения';reason='Недостаточно разных признаков';}
 else{category=candidates[0];reason='Два или более разных признака одной категории';}
 return {categoryId:category,candidates,evidence,reason,ruleSetId:ruleSet.id};
}
