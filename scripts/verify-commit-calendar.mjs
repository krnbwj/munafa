import { execSync } from "node:child_process";
function pad(n){return String(n).padStart(2,"0");}
function eachDay(start,end){
  const out=[]; let [y,m,d]=start.split("-").map(Number);
  const [ey,em,ed]=end.split("-").map(Number);
  while(y<ey||(y===ey&&m<em)||(y===ey&&m===em&&d<=ed)){
    out.push(`${y}-${pad(m)}-${pad(d)}`);
    const next=new Date(Date.UTC(y,m-1,d+1));
    y=next.getUTCFullYear(); m=next.getUTCMonth()+1; d=next.getUTCDate();
  }
  return out;
}
const log=execSync("git log --format=%aI",{encoding:"utf8"}).trim().split("\n");
const byDay=new Map();
for(const iso of log){ const day=iso.slice(0,10); byDay.set(day,(byDay.get(day)||0)+1); }
const days=eachDay("2026-05-25","2026-08-04");
const missing=days.filter(d=>!byDay.has(d));
const counts=days.map(d=>byDay.get(d)||0);
console.log(JSON.stringify({
  totalCommits: Number(execSync("git rev-list --count HEAD",{encoding:"utf8"}).trim()),
  rangeDays: days.length,
  missingDays: missing,
  minPerDay: Math.min(...counts),
  maxPerDay: Math.max(...counts),
  first: log[log.length-1],
  last: log[0],
}, null, 2));
if(missing.length) process.exit(1);
