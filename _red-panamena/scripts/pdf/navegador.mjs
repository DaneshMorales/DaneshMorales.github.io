// Un Chrome sin ventana, manejado por su tubería de depuración: no hace falta instalar nada más.
//   const chrome = await abrirNavegador();
//   const hoja = await chrome.pagina(html);   // hoja.medir(js), hoja.pdf(), hoja.foto(…)
//   await chrome.cerrar();
// Si Chrome no está en su sitio de siempre: CHROME=/ruta/de/chrome npm run pdf

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const SITIOS = {
  darwin: ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser'].map((n) => `/Applications/${n}.app/Contents/MacOS/${n}`),
  win32: ['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'].filter((k) => process.env[k]).flatMap((k) => ['Google\\Chrome\\Application\\chrome.exe', 'Microsoft\\Edge\\Application\\msedge.exe'].map((r) => path.join(process.env[k], r))),
  linux: ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].flatMap((n) => ['/usr/bin', '/usr/local/bin', '/snap/bin'].map((d) => `${d}/${n}`)),
};
const buscar = () => {
  if (process.env.CHROME) return process.env.CHROME;
  const lugar = [...(SITIOS[process.platform] ?? []), '/opt/pw-browsers/chromium'].find((r) => existsSync(r));
  if (!lugar) throw new Error('No encuentro Chrome. Dile dónde está: CHROME="/ruta/de/chrome" npm run pdf');
  return lugar;
};

export async function abrirNavegador() {
  const perfil = mkdtempSync(path.join(tmpdir(), 'pdf-'));
  const proceso = spawn(buscar(), ['--headless=new', '--remote-debugging-pipe', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${perfil}`,
    ...(process.getuid?.() === 0 ? ['--no-sandbox'] : [])], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const [, , , escribir, leer] = proceso.stdio, esperan = new Map();
  let resto = '', numero = 0, cerrado = null;
  const caer = (e) => { cerrado ??= e; for (const { mal } of esperan.values()) mal(e); esperan.clear(); };
  proceso.on('error', caer);
  proceso.on('exit', (codigo) => caer(new Error(`Chrome se cerró (${codigo}).`)));
  escribir.on('error', () => {});
  leer.setEncoding('utf8');
  leer.on('data', (trozo) => {
    const mensajes = (resto + trozo).split('\0');
    resto = mensajes.pop();
    for (const m of mensajes.map((x) => JSON.parse(x)).filter((x) => esperan.has(x.id))) {
      const { bien, mal } = esperan.get(m.id);
      esperan.delete(m.id);
      if (m.error) mal(new Error(m.error.message)); else bien(m.result);
    }
  });
  const pedir = (method, params = {}, sessionId = undefined) => new Promise((bien, mal) => {
    if (cerrado) { mal(cerrado); return; }
    numero += 1;
    esperan.set(numero, { bien, mal });
    escribir.write(`${JSON.stringify({ id: numero, method, params, sessionId })}\0`);
  });

  return {
    async pagina(html) {
      const { targetId } = await pedir('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await pedir('Target.attachToTarget', { targetId, flatten: true });
      const aqui = (metodo, datos) => pedir(metodo, datos, sessionId);
      const medir = async (js) => {
        const r = await aqui('Runtime.evaluate', { expression: js, awaitPromise: true, returnByValue: true });
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
        return r.result.value;
      };
      const { frameTree } = await aqui('Page.getFrameTree');
      await aqui('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
      await medir('document.fonts.ready.then(() => Promise.all([...document.fonts].map((f) => f.load()))).then(() => 1)');
      return {
        medir,
        pdf: async () => Buffer.from((await aqui('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, generateTaggedPDF: true, generateDocumentOutline: true })).data, 'base64'),
        foto: async ({ x, y, width, height, scale }) => {
          await aqui('Emulation.setDeviceMetricsOverride', { width: Math.ceil(x + width), height: Math.ceil(height), deviceScaleFactor: 1, mobile: false });
          return Buffer.from((await aqui('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x, y, width, height, scale } })).data, 'base64');
        },
      };
    },
    async cerrar() {
      await pedir('Browser.close').catch(() => {});
      if (proceso.exitCode === null) await new Promise((listo) => { proceso.once('exit', listo); setTimeout(() => { proceso.kill(); listo(); }, 4000); });
      rmSync(perfil, { recursive: true, force: true, maxRetries: 5 });
    },
  };
}

