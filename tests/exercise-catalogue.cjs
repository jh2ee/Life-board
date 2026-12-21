const fs=require('node:fs');
const verify=(html,dataText)=>{
 const fail=(x)=>{throw Error(x)};
 const rows=new Function(dataText+'\nreturn OPEN_GYM_CATALOG;')();
 if(rows.length!==5632||new Set(rows.map(x=>x[0])).size!==rows.length||rows.some(x=>x.length!==9||x[7]&&!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(x[7]))) fail('catalogue data');
 if(!html.includes('id="catalogNext"')||!html.includes('const page=list.slice('))fail('paginated UI absent');
 const s=html.slice(html.indexOf('const CATALOG_PATTERNS='),html.indexOf('function renderStrength()'));
 const e={};for(const id of ['catalogGrid','catalogSearch','catalogMuscle','catalogEquipment','catalogSort','catalogCount','catalogDetail','catalogPrevious','catalogNext','catalogRange'])e[id]={innerHTML:'',textContent:'',value:'',querySelectorAll:()=>[],addEventListener(){}};
 const hits=new Function('OPEN_GYM_CATALOG','S','$','$$','esc','matchMedia','MUSCLES','addStrengthExercise','save',s+'\ninitCatalog();return {e:catalogAll(),url:catalogDemoUrl,renderCatalog};')(rows,{customExercises:[]},x=>e[x.slice(1)],()=>[],x=>String(x??''),()=>({matches:false}),['Chest','Back','Shoulders','Arms','Core','Quads','Glutes','Hamstrings','Calves'],()=>{},()=>{});
 const count=()=> (e.catalogGrid.innerHTML.match(/<article/g)||[]).length;
 if(hits.e.length!==5673||count()!==36||e.catalogNext.disabled)fail('pagination or original records');
 e.catalogNext.onclick();if(!e.catalogRange.textContent.startsWith('37–'))fail('next page');
 e.catalogSearch.value='3/4 sit-up';hits.renderCatalog(true);if(!e.catalogGrid.innerHTML.includes('3/4 sit-up')||count()>=36)fail('search');
 if(hits.url('og-0001')?.endsWith('/abs/3-4-sit-up.gif')!==true||hits.url('bogus')!=='')fail('GIF matching');
 e.catalogSearch.value='NO_RESULTS_0125';hits.renderCatalog(true);if(count()!==0||!e.catalogNext.disabled)fail('empty state');
 return {rows:rows.length,matched:rows.filter(x=>x[7]).length};
};
console.log(verify(fs.readFileSync('index.html','utf8'),fs.readFileSync('vendor/opengym/exercise-catalogue.js','utf8')));
