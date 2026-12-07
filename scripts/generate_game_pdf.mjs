import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import QRCode from 'qrcode';

const ROOT = 'C:\\Users\\Brian\\.gemini\\antigravity\\scratch\\sosc3-panopticon-game';
const TEMPLATE_PATH = path.join(ROOT, 'companion', 'game_companion.html');
const RENDERED_HTML = path.join(ROOT, 'companion', '_rendered_companion.html');
const PDF_OUT = path.join(ROOT, 'SOSC3_CreativeWork_BrianAquino_GameCompanion.pdf');
const QA_PNG_OUT = path.join(ROOT, 'companion', '_qa_game_companion_a4.png');
const TARGET_URL = 'https://bmaquino-lab.github.io/sosc3-panopticon/';
const CHROME_EXE = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function countPdfPages(pdfBuffer) {
  const text = pdfBuffer.toString('latin1');
  const matches = text.match(/\/Type\s*\/Page\b(?!s)/g);
  return matches ? matches.length : 0;
}

async function main() {
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const qrSvg = await QRCode.toString(TARGET_URL, {
    type: 'svg',
    margin: 1,
    color: { dark: '#09080A', light: '#FFFFFF' },
  });

  const html = template.replace('__QR_SVG__', qrSvg);
  fs.writeFileSync(RENDERED_HTML, html, 'utf8');

  const fileUrl = pathToFileURL(RENDERED_HTML).href;

  execFileSync(CHROME_EXE, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--no-pdf-header-footer',
    `--print-to-pdf=${PDF_OUT}`,
    fileUrl,
  ], { stdio: 'inherit' });

  const pdfBytes = fs.readFileSync(PDF_OUT);
  const pageCount = countPdfPages(pdfBytes);
  console.log(`PDF_GENERATED: ${PDF_OUT} (${pdfBytes.length} bytes, pages=${pageCount})`);

  execFileSync(CHROME_EXE, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=900,1273',
    '--force-device-scale-factor=2',
    `--screenshot=${QA_PNG_OUT}`,
    fileUrl,
  ], { stdio: 'inherit' });
  console.log(`PDF_QA_PNG: ${QA_PNG_OUT}`);

  if (pageCount !== 1) {
    throw new Error(`Expected exact 1-page PDF, got ${pageCount} pages`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
