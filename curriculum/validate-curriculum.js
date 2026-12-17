// Usage: node validate-curriculum.js maths.json   (no dependencies)
const d=JSON.parse(require('fs').readFileSync(process.argv[2]||'maths.json','utf8')),T=d.topics,by=Object.fromEntries(T.map(t=>[t.id,t]));
let bad=0;const ck=(n,c,x='')=>{if(!c)bad++;console.log(c?'PASS':'FAIL',n,x)};
const ids=T.map(t=>t.id);ck('unique ids',new Set(ids).size===ids.length);
ck('ids are lowercase letters/digits/underscores',ids.every(i=>/^[a-z][a-z0-9_]*$/.test(i)));
const e=[];for(const t of T){for(const r of t.requires)if(!by[r])e.push(t.id+' needs unknown '+r);if(t.requires.includes(t.id))e.push(t.id+' needs itself')}
ck('all prerequisites exist',e.length===0,e.slice(0,3).join('; '));
const y=T.filter(t=>t.requires.some(r=>by[r]&&by[r].year>t.year)).map(t=>t.id);ck('no prerequisite is taught in a later year',y.length===0,y.join(','));
const tierOk={all:['all'],'foundation+higher':['all','foundation+higher'],foundation:['all','foundation+higher','foundation'],higher:['all','foundation+higher','higher']};
const tb=T.filter(t=>t.requires.some(r=>by[r]&&!tierOk[t.tier].includes(by[r].tier))).map(t=>t.id);ck('tier rules: F never needs H-only, H never needs F-only, shared never needs a tier-only topic',tb.length===0,tb.join(','));
ck('years 1-9 are all-tier; tier-only topics are Year 10-11',T.every(t=>t.year>=10?true:t.tier==='all')&&T.every(t=>t.year<=11&&t.year>=1));
ck('difficulty is 1-3',T.every(t=>[1,2,3].includes(t.difficulty)));
const st={},vis={};let cyc=null;const dfs=(i,p)=>{if(cyc)return;if(st[i]===2)return;if(st[i]===1){cyc=[...p,i].join('>');return}st[i]=1;for(const r of by[i].requires)if(by[r])dfs(r,[...p,i]);st[i]=2};T.forEach(t=>dfs(t.id,[]));ck('no prerequisite cycles',!cyc,cyc||'');
ck('every topic belongs to a declared branch and subtopic',T.every(t=>d.branches.some(b=>b.name===t.branch&&b.subtopics.includes(t.subtopic))));
const depth={};const dp=i=>depth[i]??(depth[i]=1+Math.max(0,...by[i].requires.map(dp)));const maxd=Math.max(...T.map(t=>dp(t.id)));
const roots=T.filter(t=>!t.requires.length);ck('entry points (no prerequisites) exist at Year 1',roots.length>0&&roots.every(t=>t.year===1),roots.map(r=>r.id).join(','));
const fPath=T.filter(t=>t.tier!=='higher'),hPath=T.filter(t=>t.tier!=='foundation');ck('Foundation track and Higher track are each self-contained',fPath.every(t=>t.requires.every(r=>by[r]&&by[r].tier!=='higher'))&&hPath.every(t=>t.requires.every(r=>by[r]&&by[r].tier!=='foundation')));
const legacy=['add1','add2','addcarry','subtract','multiply','division','fractions','percent','ratio','algebra','circles','statistics'];ck('all 12 existing skill ids preserved',legacy.every(i=>by[i]&&by[i].legacy));
console.log('\nTopics:',T.length,'| longest prerequisite chain:',maxd);
const yrs={};T.forEach(t=>{const k='Y'+t.year;(yrs[k]=yrs[k]||{all:0,fh:0,f:0,h:0});yrs[k][{all:'all','foundation+higher':'fh',foundation:'f',higher:'h'}[t.tier]]++});console.table(yrs);
const br={};T.forEach(t=>br[t.branch]=(br[t.branch]||0)+1);console.table(br);
console.log('GCSE Foundation track topics:',T.filter(t=>t.tier!=='higher'&&t.year>=10).length,'| Higher track:',T.filter(t=>t.tier!=='foundation'&&t.year>=10).length,'| flagged to check:',T.filter(t=>t.checkAgainstSpec).length);
process.exit(bad?1:0);