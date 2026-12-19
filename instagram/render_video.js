// Renderiza cada lámina de instagram/video/*.html como un MP4 de 1080 x 1350 a 30 cuadros por segundo.
//   node instagram/render_video.js SALIDA [archivo.html ...]
// Detiene las animaciones CSS y las mueve cuadro por cuadro (currentTime), así cada cuadro es exacto.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const FPS = 30;
const DIR = path.join(__dirname, 'video');
const [, , salida = path.join(__dirname, 'video', 'mp4'), ...pedidos] = process.argv;
const archivos = pedidos.length ? pedidos : fs.readdirSync(DIR).filter(f => f.endsWith('.html')).sort();

function ffmpeg(destino) {
  const p = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-r', String(FPS), '-movflags', '+faststart', destino], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fin = new Promise((ok, mal) => p.on('close', c => (c === 0 ? ok() : mal(new Error('ffmpeg ' + c)))));
  return { p, fin };
}

async function lamina(browser, archivo, indice, destino) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(DIR, archivo), { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'html,body{margin:0!important;background:#fff!important}.slide{margin:0!important}' });
  const dur = await page.evaluate(async (i) => {
    document.querySelectorAll('.slide').forEach((s, k) => { s.style.display = k === i ? '' : 'none'; });
    await document.fonts.ready;
    await Promise.all([...document.images].filter(im => im.closest('.slide').style.display !== 'none')
      .map(im => im.decode().catch(() => {})));
    return parseFloat(document.querySelector('meta[name=duracion]').content);
  }, indice);
  const n = Math.round(dur * FPS);
  const { p, fin } = ffmpeg(destino);
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => {
      for (const a of document.getAnimations()) { a.pause(); a.currentTime = t; }
    }, (f * 1000) / FPS);
    const jpg = await page.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    if (!p.stdin.write(jpg)) await new Promise(r => p.stdin.once('drain', r));
  }
  p.stdin.end();
  await fin;
  await page.close();
  return n;
}

(async () => {
  const browser = await chromium.launch();
  const trabajos = [];
  for (const archivo of archivos) {
    const html = fs.readFileSync(path.join(DIR, archivo), 'utf8');
    const total = (html.match(/<section class="slide"/g) || []).length;
    const base = archivo.replace(/\.html$/, '');
    fs.mkdirSync(path.join(salida, base), { recursive: true });
    for (let i = 0; i < total; i++) {
      trabajos.push({ archivo, i, destino: path.join(salida, base, `${base}-${String(i + 1).padStart(2, '0')}.mp4`) });
    }
  }
  let siguiente = 0;
  const obrero = async () => {
    while (siguiente < trabajos.length) {
      const t = trabajos[siguiente++];
      const n = await lamina(browser, t.archivo, t.i, t.destino);
      console.log(path.basename(t.destino), n, 'cuadros');
    }
  };
  await Promise.all([obrero(), obrero(), obrero()]);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
