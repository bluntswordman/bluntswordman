// Refresh local profile dashboard from public GitHub REST data. Node.js 20+.
import { writeFileSync } from "node:fs";
function render(repos,date) {
  // Timetable (jikokuhyō) layout: one row per year, one departure block per repository last pushed that year.
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
  const ink="#151e2d",panel="#202a3b",twilight="#4a4554",amber="#d8aa85",paper="#ead5c7";
  const lineStyles=[[amber,1],[paper,1],[twilight,1],[amber,.55],[paper,.55]];
  const langs={}; for(const r of repos) if(r.language) langs[r.language]=(langs[r.language]||0)+1;
  const ordered=Object.entries(langs).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  const top=ordered.slice(0,4);if(ordered.length>4) top.push(["Other",ordered.slice(4).reduce((n,x)=>n+x[1],0)]);
  const classified=ordered.reduce((n,x)=>n+x[1],0);
  const stars=repos.reduce((n,r)=>n+(r.stargazers_count||0),0);
  const current=Number(date.slice(0,4)), years=Array.from({length:5},(_,i)=>current-4+i);
  const counts=years.map(y=>repos.filter(r=>String(r.pushed_at||"").slice(0,4)===String(y)).length);
  const older=repos.filter(r=>r.pushed_at&&Number(r.pushed_at.slice(0,4))<years[0]).length;
  const plural=(n,one,many=one+"s")=>n+" "+(n===1?one:many);
  const W=720, rowH=48, top0=78;
  const rows=years.map((y,i)=>{const yy=top0+i*rowH, n=counts[i];
    const cars=Array.from({length:n},(_,k)=>`<rect x="${132+k*40}" y="${yy+12}" width="34" height="20" rx="3" fill="${paper}"/><path d="M${138+k*40} ${yy+18}h8v6h-8zM${150+k*40} ${yy+18}h8v6h-8z" fill="${ink}"/>`).join("");
    const now=i===4, delay=(.3+i*.22).toFixed(2);
    return `<rect x="24" y="${yy}" width="88" height="${rowH-4}" rx="3" fill="${now?amber:panel}"/>${now?`<circle class="led" cx="34" cy="${yy+21}" r="3" fill="${ink}"/>`:""}<text x="68" y="${yy+27}" font-size="20" font-weight="700" text-anchor="middle" fill="${now?ink:amber}">${y}</text><path d="M112 ${yy+rowH-2}H${W-24}" stroke="${twilight}"/>${now?`<circle class="run" cx="112" cy="${yy+rowH-2}" r="3" fill="${amber}"/>`:""}<g class="arrive" style="animation-delay:${delay}s">${cars||`<text x="132" y="${yy+27}" font-size="17" fill="${paper}" fill-opacity=".55">no departures</text>`}</g><text class="fade" style="animation-delay:${(+delay+.8).toFixed(2)}s" x="${W-24}" y="${yy+27}" font-size="17" text-anchor="end" fill="${paper}">${n}</text>`}).join("");
  const ly=top0+5*rowH+58;
  const lines=top.map(([lang,n],i)=>{const y=ly+i*30, len=360*n/Math.max(1,top[0][1]);const [c,o]=lineStyles[i], delay=1.6+i*.2;
    return `<text x="24" y="${y+5}" font-size="17" fill="${paper}">${esc(lang)}</text><path class="ln" style="animation-delay:${delay.toFixed(1)}s" pathLength="1" d="M160 ${y}H${160+len}" stroke="${c}" stroke-opacity="${o}" stroke-width="6" stroke-linecap="round"/><circle class="pop" style="animation-delay:${(delay+.8).toFixed(1)}s" cx="${160+len}" cy="${y}" r="7" fill="${ink}" stroke="${c}" stroke-opacity="${o}" stroke-width="3"/><text x="${W-24}" y="${y+5}" font-size="17" text-anchor="end" fill="${paper}">${plural(n,"repo")}</text>`}).join("");
  const H=ly+top.length*30+50;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
<title id="title">Repository timetable</title><desc id="desc">${repos.length} original public repositories, ${stars} stars. Repositories by year of most recent push: ${years.map((y,i)=>y+" "+counts[i]).join(", ")}${older?", earlier "+older:""}. Primary languages: ${esc(ordered.map(([l,n])=>l+" "+n).join(", "))}. Snapshot ${esc(date)}.</desc>
<style>
.arrive{animation:arrive 1.1s cubic-bezier(.15,.7,.25,1) both}
@keyframes arrive{from{opacity:0;transform:translateX(560px)}to{opacity:1;transform:none}}
.fade{animation:fade .5s ease-out both}
@keyframes fade{from{opacity:0}to{opacity:1}}
.ln{stroke-dasharray:1 1;animation:draw 1s cubic-bezier(.3,.7,.3,1) both}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.pop{transform-box:fill-box;transform-origin:center;animation:pop .4s cubic-bezier(.3,1.6,.5,1) both}
@keyframes pop{from{transform:scale(0)}to{transform:none}}
.led{animation:led 1.2s steps(1) 2s infinite both}
@keyframes led{0%{opacity:1}50%{opacity:.15}}
.run{opacity:0;animation:run 8s ease-in-out 3s infinite both}
@keyframes run{0%{opacity:0;transform:none}4%{opacity:1}46%{opacity:1;transform:translateX(${W-136}px)}50%,100%{opacity:0;transform:translateX(${W-136}px)}}
@media (prefers-reduced-motion:reduce){.arrive,.fade,.ln,.pop,.led,.run{animation:none}.run{display:none}}
</style>
<g font-family="system-ui,-apple-system,'Segoe UI',sans-serif">
<rect width="${W}" height="${H}" rx="12" fill="${ink}"/>
<text x="24" y="52" font-size="17" fill="${amber}">${plural(repos.length,"public repository","public repositories")}, ${plural(stars,"star")}. One car per repository, by year of last push.</text>
${rows}
<text x="24" y="${ly-26}" font-size="17" font-weight="700" fill="${paper}">Lines by primary language</text>
${lines||`<text x="24" y="${ly+5}" font-size="17" fill="${paper}">No classified repositories</text>`}
<text x="24" y="${H-20}" font-size="14" fill="${paper}" fill-opacity=".7">Forks excluded${older?", "+older+" pushed before "+years[0]:""}. Updated ${esc(date)} from public GitHub data.</text>
</g></svg>\n`;
}
// Languages shown on assets/commuter-pass.svg. The roast checks them against public repositories.
const passLanguages = ["TypeScript", "Go", "Java"];

function renderRoast(repos,date) {
  // Delay certificate (chien shōmeisho): a self-roast built only from the same public data as the timetable.
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
  const ink="#151e2d",twilight="#4a4554",amber="#d8aa85",paper="#ead5c7";
  const JP="'Noto Sans JP','Hiragino Sans','Yu Gothic','IPAPGothic',sans-serif";
  const n=repos.length, stars=repos.reduce((a,r)=>a+(r.stargazers_count||0),0);
  const langs={}; for(const r of repos) if(r.language) langs[r.language]=(langs[r.language]||0)+1;
  const unclassified=repos.filter(r=>!r.language).length;
  const pushed=repos.map(r=>r.pushed_at).filter(Boolean).sort();
  const last=pushed.at(-1), first=pushed[0];
  const days=last?Math.max(0,Math.floor((Date.parse(date)-Date.parse(last.slice(0,10)))/864e5)):null;
  const delay=days===null?"No public pushes yet. The train never left the depot."
    :days===0?"Delayed by 0 days. Last push was today, which is suspicious."
    :days===1?"Delayed by 1 day since the last push."
    :`Delayed by ${days} days since the last push.`;
  const s=(k,one,many=one+"s")=>k+" "+(k===1?one:many);
  const causes=[];
  for(const l of passLanguages) if(!langs[l]) causes.push(`${l} is on the commuter pass. Public ${l} repositories: 0.`);
  if(n&&stars/n<1) causes.push(`${s(stars,"star")} across ${s(n,"repository","repositories")}. Michelin is not calling.`);
  else if(n) causes.push(`${s(stars,"star")} across ${s(n,"repository","repositories")}. Fine, that one is not a roast.`);
  if(first&&Number(first.slice(0,4))<Number(date.slice(0,4))-2) causes.push(`One repository was last pushed in ${first.slice(0,4)}. It is still on the platform.`);
  if(unclassified) causes.push(`${s(unclassified,"repository","repositories")} with no language GitHub can identify. Same.`);
  const top=causes.slice(0,3);
  const W=720, y0=230, H=y0+Math.max(0,top.length-1)*34+72, sx=622, sy=110;
  const lines=top.map((c,i)=>`<text class="line" style="animation-delay:${(.5+i*.35).toFixed(2)}s" x="40" y="${y0+i*34}" font-size="17" fill="${ink}"><tspan fill="${twilight}">・</tspan>${esc(c)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
<title id="title">Delay certificate, a self-roast</title><desc id="desc">${esc(delay)} Causes: ${esc(top.join(" "))} Issued ${esc(date)} from public GitHub data.</desc>
<style>
.line{animation:print .45s ease-out both}
@keyframes print{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
.stamp{transform-box:fill-box;transform-origin:center;animation:stamp 10s cubic-bezier(.3,1.4,.5,1) 1.6s infinite both}
@keyframes stamp{0%{opacity:0;transform:scale(1.7) rotate(-12deg)}5%,92%{opacity:1;transform:scale(1) rotate(-12deg)}97%,100%{opacity:0;transform:scale(1.15) rotate(-12deg)}}
@media (prefers-reduced-motion:reduce){.line,.stamp{animation:none}}
</style>
<rect x="8" y="8" width="${W-16}" height="${H-16}" rx="6" fill="${paper}" stroke="${twilight}" stroke-opacity=".6"/>
<path d="M8 40H${W-8}" stroke="${twilight}" stroke-dasharray="2 6" stroke-linecap="round" stroke-width="2"/>
<circle cx="8" cy="40" r="8" fill="${ink}"/><circle cx="${W-8}" cy="40" r="8" fill="${ink}"/>
<g font-family="system-ui,-apple-system,'Segoe UI',sans-serif">
<text x="40" y="76" font-family="${JP}" font-size="15" letter-spacing="6" fill="${twilight}">遅延証明書</text>
<text x="40" y="112" font-size="26" font-weight="700" fill="${ink}">Delay certificate</text>
<text x="40" y="144" font-size="17" fill="${ink}">${esc(delay)}</text>
<path d="M40 164H${W-40}" stroke="${twilight}" stroke-opacity=".5"/>
<text x="40" y="${y0-36}" font-size="15" fill="${twilight}">Cause of delay</text>
${lines}
<text x="40" y="${H-28}" font-size="14" fill="${twilight}">Issued ${esc(date)} at Blunt Swordman station. Valid for one laugh.</text>
<g class="stamp" transform="rotate(-12 ${sx} ${sy})">
<circle cx="${sx}" cy="${sy}" r="46" fill="${amber}" fill-opacity=".92" stroke="${ink}" stroke-width="2.5"/>
<circle cx="${sx}" cy="${sy}" r="38" fill="none" stroke="${ink}" stroke-width="1.2"/>
<text x="${sx}" y="${sy-8}" text-anchor="middle" font-size="13" font-weight="700" fill="${ink}">BLUNT</text>
<text x="${sx}" y="${sy+12}" text-anchor="middle" font-family="${JP}" font-size="18" font-weight="700" fill="${ink}">駅</text>
<text x="${sx}" y="${sy+28}" text-anchor="middle" font-size="10" fill="${ink}">${esc(date.replaceAll("-","."))}</text>
</g>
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
const today = new Date().toISOString().slice(0,10);
writeFileSync(new URL("../assets/timetable.svg", import.meta.url), render(repos,today));
writeFileSync(new URL("../assets/delay-certificate.svg", import.meta.url), renderRoast(repos,today));
