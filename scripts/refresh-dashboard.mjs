// Refresh local profile dashboard from public GitHub REST data. Node.js 20+.
import { writeFileSync } from "node:fs";
function render(repos,date) {
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
  const bg="#151e2d",panel="#202a3b",border="#4a4554",amber="#d8aa85",paper="#ead5c7",muted="#c5b4b3";
  const colors=[amber,"#8d9bb5","#a68bb4","#7f9e91","#c48b87"];
  const langs={}; for(const r of repos) if(r.language) langs[r.language]=(langs[r.language]||0)+1;
  const ordered=Object.entries(langs).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  const top=ordered.slice(0,4);if(ordered.length>4) top.push(["Other",ordered.slice(4).reduce((n,x)=>n+x[1],0)]);
  const classified=ordered.reduce((n,x)=>n+x[1],0);
  const stars=repos.reduce((n,r)=>n+(r.stargazers_count||0),0);
  const current=Number(date.slice(0,4)), years=Array.from({length:5},(_,i)=>current-4+i);
  const counts=years.map(y=>repos.filter(r=>String(r.pushed_at||"").slice(0,4)===String(y)).length);
  const older=repos.filter(r=>r.pushed_at&&Number(r.pushed_at.slice(0,4))<years[0]).length;
  const max=Math.max(1,...counts);
  const metrics=[["Repositories",repos.length,"M0 0h14v16H0z M3 4h8 M3 8h8"],["Stars received",stars,"M8 0l2.5 5.3 5.8.8-4.2 4.1 1 5.8L8 13l-5.1 3 1-5.8L-.3 6.1l5.8-.8z"],["Primary languages",ordered.length,"M5 1L0 7l5 6 M12 1l5 6-5 6 M10 0L7 14"]];
  const stat=metrics.map(([label,n,icon],i)=>{const x=28+i*145;return `<rect x="${x}" y="56" width="135" height="105" rx="7" fill="${panel}"/><path d="${icon}" transform="translate(${x+12} 69)" stroke="${amber}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"/><text x="${x+12}" y="119" font-size="32" font-weight="700">${n}</text><text x="${x+12}" y="143" font-size="12" fill="${muted}">${label}</text>`}).join("");
  const bars=top.map(([lang,n],i)=>{const y=61+i*25, pct=100*n/classified;return `<text x="520" y="${y+10}" font-size="12">${esc(lang)}</text><rect x="660" y="${y}" width="202" height="9" rx="4.5" fill="${panel}"/><rect x="660" y="${y}" width="${202*pct/100}" height="9" rx="4.5" fill="${colors[i]}"/><text x="928" y="${y+10}" font-size="12" text-anchor="end" fill="${muted}">${n} · ${pct.toFixed(0)}%</text>`}).join("");
  const graph=years.map((y,i)=>{const x=128+i*172,bh=counts[i]/max*70;return `<rect x="${x-46}" y="269" width="92" height="70" rx="4" fill="${panel}"/>${bh?`<rect x="${x-46}" y="${339-bh}" width="92" height="${bh}" rx="4" fill="${amber}"/>`:""}<text x="${x}" y="${bh?333-bh:332}" font-size="13" text-anchor="middle">${counts[i]}</text><text x="${x}" y="360" font-size="12" text-anchor="middle" fill="${muted}">${y}</text>`}).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="400" viewBox="0 0 960 400" role="img" aria-labelledby="title desc">
<title id="title">Public repository dashboard</title><desc id="desc">${repos.length} original public repositories, ${stars} stars, ${ordered.length} primary languages. Primary-language counts: ${esc(ordered.map(([l,n])=>l+" "+n).join(", "))}. Last push by year: ${years.map((y,i)=>y+" "+counts[i]).join(", ")}. Snapshot ${esc(date)}.</desc>
<g font-family="system-ui,sans-serif" fill="${paper}">
<rect x="1" y="1" width="478" height="210" rx="10" fill="${bg}" stroke="${border}"/><rect x="491" y="1" width="468" height="210" rx="10" fill="${bg}" stroke="${border}"/>
<text x="28" y="33" font-size="12" letter-spacing="1.8" fill="${amber}">01 / PUBLIC REPOSITORIES</text><text x="520" y="33" font-size="12" letter-spacing="1.8" fill="${amber}">02 / PRIMARY LANGUAGES</text>
${stat}${bars||`<text x="520" y="85" font-size="14" fill="${muted}">No classified repositories</text>`}
<text x="28" y="188" font-size="11" fill="${muted}">Original repositories only · forks excluded</text><text x="520" y="193" font-size="11" fill="${muted}">Share of ${classified} language-classified repositories</text>
<rect x="1" y="223" width="958" height="176" rx="10" fill="${bg}" stroke="${border}"/><text x="28" y="250" font-size="12" letter-spacing="1.8" fill="${amber}">03 / MOST RECENT PUSH BY YEAR</text><text x="930" y="250" font-size="11" text-anchor="end" fill="${muted}">Repositories, not commits</text>
${graph}<text x="28" y="383" font-size="11" fill="${muted}">Snapshot · ${esc(date)} UTC${older?" · "+older+" older repositories":""}</text><text x="930" y="383" font-size="11" text-anchor="end" fill="${muted}">GitHub REST API / public data</text>
</g></svg>\n`;
}
const owner = "bluntswordman";
const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
const repos = [];
for (let page = 1; ; page++) {
  const response = await fetch("https://api.github.com/users/" + owner + "/repos?type=owner&per_page=100&page=" + page, { headers, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("GitHub API HTTP " + response.status);
  const batch = await response.json();
  if (!Array.isArray(batch)) throw new Error("Invalid repository response");
  repos.push(...batch.filter(r => !r.private && !r.fork && r.owner?.login?.toLowerCase() === owner));
  if (batch.length < 100) break;
}
writeFileSync(new URL("../assets/activity-dashboard.svg", import.meta.url), render(repos,new Date().toISOString().slice(0,10)));
