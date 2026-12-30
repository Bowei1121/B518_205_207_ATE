// Export the operator page from the same offline HTML used by each shift.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const manual = path.resolve(__dirname, '../../Manual');
const guides = [
  ['index.html', 'zh-Hant'],
  ['index-en.html', 'en'],
];

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const [file, language] of guides) {
      const page = await browser.newPage();
      const url = pathToFileURL(path.join(manual, file));
      url.searchParams.set('lang', language);
      await page.goto(url.href);
      const sheet = page.locator('#handover');
      const target = await sheet.locator('a[href$=".pdf"]').getAttribute('href');
      if (!/^B518-Quick-Guide-(zh-TW|en)\.pdf$/.test(target)) {
        throw new Error('Check quick guide link in ' + file);
      }
      await page.emulateMedia({ media: 'print' });
      await page.addStyleTag({ content: `
        @page {size:A4; margin:12mm 14mm 13mm}
        html,body {background:white; padding:0; margin:0; print-color-adjust:exact; -webkit-print-color-adjust:exact}
        body {font: 11pt/1.45 -apple-system,BlinkMacSystemFont,"PingFang TC","Helvetica Neue",Arial,sans-serif;color:#142539}
        .layout {display:block; margin:0;max-width:none; padding:0}
        .sidebar,.hero,.language-switch,main>section:not(#handover),dialog,.skip-link,.field-links {display:none!important}
        main,#handover {max-width:none;margin:0;padding:0}
        #handover h2 {font-size:23pt; color:#104765; font-weight:800; margin:0 0 2mm;line-height:1.25}
        .sheet-id {font-size:10pt!important; letter-spacing:.02em; padding-bottom:2mm; border-bottom:2pt solid #155e75; color:#155e75!important; font-weight:600}
        #handover p {margin:2.5mm 0;max-width:100%}
        #handover h3 {font-size:13pt;margin:3.1mm 0 1.5mm;color:#155e75}
        #handover .steps {gap:1.2mm; margin:0;padding:0}
        #handover .steps li {font-size:inherit;min-height:0;background:#eff6f7;line-height:1.42;padding:1.9mm 2.2mm 1.9mm 10mm;border-radius:1.2mm}
        #handover .steps li:before {top:1.8mm;left:2mm;width:5.8mm;height:5.8mm;font:700 10pt/5.8mm Arial;display:block;text-align:center;color:white;background:#155e75}
        #handover .note {padding:2.1mm 3mm}
        #handover table {width:100%;min-width:0;margin:0;font:inherit}
        #handover th,#handover td {font-size:inherit; line-height:1.4; padding:1.8mm 2.3mm;word-break:normal}
        #handover th {background:#155e75;color:white}
        #handover td:first-child {width:25%}
        #handover .shift-lines {display:grid;font-size:10pt;gap:6mm 3mm;border-top:1.5pt solid #155e75; padding-top:4mm;margin-top:3mm}
        #handover .shift-lines span {white-space:nowrap}
        #handover .shift-lines span:after {border-bottom:.8px solid #53616a}
      ` });
      await page.evaluate(() => document.fonts.ready);
      const pdf = await page.pdf({
        format: 'A4',
        preferCSSPageSize: true,
        printBackground: true,
        tagged: true,
      });
      // Chrome emits one /Type /Page dictionary per printed page.
      const count = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
      if (count !== 1) throw new Error(file + ' must fit on one A4 page');
      fs.writeFileSync(path.join(manual, target), pdf);
      console.log('Printed ' + target);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
