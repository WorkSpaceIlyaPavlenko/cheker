import {ruleSet} from './catalog.mjs';

function collectTokens(title,description){
 const normalized=(title+' '+description)
  .toLowerCase()
  .replaceAll('ё','е')
  .replace(/(?<![\p{L}\p{N}])wi[ \-\u2010-\u2015]?fi(?![\p{L}\p{N}])/gu,'wifi');
 return new Set(normalized.match(/[\p{L}\p{N}]+/gu)||[]);
}

function findEvidence(tokens,categories){
 return Object.fromEntries(Object.entries(categories)
  .map(([category,words])=>[category,words.filter(word=>tokens.has(word)).sort()])
  .filter(([,words])=>words.length));
}

function chooseCategory(candidates,evidence,minDistinct){
 if(!candidates.length)return ['Прочее','Признаки не найдены'];
 if(candidates.length>1)return ['Требует уточнения','Несколько категорий'];
 const category=candidates[0];
 if(evidence[category].length<minDistinct)return ['Требует уточнения','Недостаточно разных признаков'];
 return [category,'Два или более разных признака одной категории'];
}

export function assess({title,description}){
 const evidence=findEvidence(collectTokens(title,description),ruleSet.categories);
 const candidates=Object.keys(evidence);
 const [categoryId,reason]=chooseCategory(candidates,evidence,ruleSet.minDistinct);
 return {categoryId,candidates,evidence,reason,ruleSetId:ruleSet.id};
}
