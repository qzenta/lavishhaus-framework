// Renders the short silent clips in public/videos from the client's own photos.
// Only moves across, crops and joins them: nothing in a photo is changed.
// Needs Chromium (playwright) and ffmpeg. Usage: node scripts/render-clips.mjs [name]
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { once } from "node:events";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public/videos");
mkdirSync(out, { recursive: true });

const W = 960;
const H = 720;
const FPS = 25;
const WIPE = 0.8;

// from / to: [centre x, centre y, width of the crop], as fractions of the photo.
const clips = {
  patterns: {
    seconds: 3.2,
    scenes: [
      { photo: "bed-champagne-diamond", label: "Diamond panels", from: [0.7, 0.4, 0.24], to: [0.67, 0.36, 0.44] },
      { photo: "bed-faceted-03", label: "Faceted", from: [0.3, 0.3, 0.24], to: [0.36, 0.262, 0.45] },
      { photo: "bed-green-chevron", label: "Chevron", from: [0.5, 0.38, 0.2], to: [0.5, 0.33, 0.46] },
      { photo: "bed-navy-channel-wall", label: "Horizontal channels", from: [0.72, 0.41, 0.34], to: [0.5, 0.42, 0.82] },
    ],
  },
  "tv-wall": {
    seconds: 3.4,
    scenes: [
      { photo: "tv-marble-03", label: "Marble-effect fluted TV wall", from: [0.5, 0.56, 0.96], to: [0.5, 0.53, 0.74] },
      { photo: "tv-marble-01", label: "Lit display cabinet", from: [0.2, 0.33, 0.36], to: [0.2, 0.6, 0.36] },
      { photo: "tv-marble-02", label: "Fluting behind the panel", from: [0.42, 0.28, 0.3], to: [0.62, 0.29, 0.4] },
      { photo: "tv-marble-01", label: "Wall-mounted console", from: [0.35, 0.68, 0.42], to: [0.62, 0.68, 0.5] },
    ],
  },
};

const uri = (file, type) => `data:${type};base64,${readFileSync(file).toString("base64")}`;

const html = (clip) => `<!doctype html><style>
@font-face{font-family:"Playfair Display";src:url(${uri(path.join(root, "assets/fonts/playfair-display-400-latin.woff2"), "font/woff2")})}
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;background:#3a2b21;font-family:"Playfair Display",Georgia,serif}
.s{position:absolute;inset:0;overflow:hidden}
.s img{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
.shade{position:absolute;inset:auto 0 0 0;height:240px;background:linear-gradient(transparent,rgba(23,18,14,.82))}
.l{position:absolute;left:44px;bottom:40px;color:#fbfaf6;font-size:46px;line-height:1.15}
.l i{display:block;height:3px;background:#d7ae6b;margin-bottom:16px}
.seam{position:absolute;inset:0}
</style>
${clip.scenes.map((s) => `<div class="s"><img src="${uri(path.join(root, `public/images/catalog/${s.photo}.jpg`), "image/jpeg")}"><div class="shade"></div><div class="l"><i></i><span>${s.label}</span></div></div>`).join("")}
<svg class="seam" viewBox="0 0 ${W} ${H}"><line id="seam" stroke="#d7ae6b" stroke-width="5"/></svg>
<script>
const scenes=${JSON.stringify(clip.scenes.map(({ from, to }) => ({ from, to })))},D=${clip.seconds},WIPE=${WIPE},W=${W},H=${H};
const els=[...document.querySelectorAll(".s")],seam=document.getElementById("seam");
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, soft=x=>x*x*(3-2*x), clamp=x=>Math.max(0,Math.min(1,x));
function place(k,local){ // local seconds since the scene started to appear
  const el=els[k],img=el.firstChild,s=scenes[k],p=soft(clamp(local/(D+WIPE)));
  const [x,y,w]=s.from.map((a,i)=>a+(s.to[i]-a)*p),iw=img.naturalWidth,ih=img.naturalHeight;
  const z=W/(w*iw),tx=Math.min(0,Math.max(W-iw*z,W/2-x*iw*z)),ty=Math.min(0,Math.max(H-ih*z,H/2-y*ih*z));
  img.style.transform="translate("+tx+"px,"+ty+"px) scale("+z+")";
  const q=ease(clamp((local-.45)/.9)),label=el.querySelector(".l");
  label.style.opacity=q;label.style.transform="translateX("+(-24*(1-q))+"px)";label.firstChild.style.width=(q*120)+"px";
}
window.draw=t=>{
  const n=scenes.length,k=Math.floor(t/D)%n,local=t-Math.floor(t/D)*D,prev=(k+n-1)%n,w=ease(clamp(local/WIPE));
  els.forEach((el,i)=>{el.style.visibility=i===k||(i===prev&&w<1)?"visible":"hidden";el.style.zIndex=i===k?2:1;el.style.clipPath="none"});
  place(k,local);
  if(w<1){place(prev,D+local);const slant=220,edge=-slant+(W+slant*2)*w; // the join runs along a slanted seam
    els[k].style.clipPath="polygon(0 0,"+(edge+slant/2)+"px 0,"+(edge-slant/2)+"px 100%,0 100%)";
    seam.setAttribute("x1",edge+slant/2);seam.setAttribute("y1",0);seam.setAttribute("x2",edge-slant/2);seam.setAttribute("y2",H);seam.style.opacity=1;
  } else seam.style.opacity=0;
};
document.querySelector(".seam").style.zIndex=3;
</script>`;

const only = process.argv[2];
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
await Promise.all(
  Object.entries(clips)
    .filter(([name]) => !only || name === only)
    .map(async ([name, clip]) => {
      const page = await browser.newPage({ viewport: { width: W, height: H } });
      await page.setContent(html(clip), { waitUntil: "load" });
      await page.evaluate(() => Promise.all([document.fonts.load('46px "Playfair Display"'), ...[...document.images].map((i) => i.decode())]));
      const file = path.join(out, `${name}.mp4`);
      const ffmpeg = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file], { stdio: ["pipe", "inherit", "inherit"] });
      const frames = Math.round(clip.seconds * clip.scenes.length * FPS);
      for (let i = 0; i < frames; i++) {
        // Start after the first wipe, so the clip loops without a jump.
        await page.evaluate((t) => window.draw(t), (i / FPS + WIPE + 0.6) % (clip.seconds * clip.scenes.length));
        if (!ffmpeg.stdin.write(await page.screenshot({ type: "jpeg", quality: 92 }))) await once(ffmpeg.stdin, "drain");
      }
      ffmpeg.stdin.end();
      await once(ffmpeg, "close");
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file, "-frames:v", "1", "-q:v", "5", path.join(out, `${name}.jpg`)]);
      console.log(name, `${frames / FPS} s`);
    })
);
await browser.close();
