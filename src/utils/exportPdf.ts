import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

async function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
      });
    })
  );
}

/**
 * Exports one or more exact 794x1123 A4 CV sheet DOM nodes into a crisp multi-page
 * downloadable PDF file saved straight to the user's Downloads folder.
 */
export async function downloadCvAsPdf(
  sheetElements: HTMLElement[],
  fileName: string
): Promise<void> {
  if (!sheetElements.length) return;

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  for (let i = 0; i < sheetElements.length; i++) {
    const el = sheetElements[i];
    await waitForImages(el);

    const dataUrl = await toPng(el, {
      cacheBust: false,
      pixelRatio: 2.2,
      width: 794,
      height: 1123,
      backgroundColor: '#d8d8d6',
      style: {
        transform: 'none',
        margin: '0',
      },
    });

    if (i > 0) {
      pdf.addPage('a4', 'portrait');
    }

    pdf.addImage(dataUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');

    // Preserve clickable links (portfolio, email, phone) in the generated PDF
    const sheetRect = el.getBoundingClientRect();
    if (sheetRect.width > 0 && sheetRect.height > 0) {
      const scaleX = 210 / sheetRect.width;
      const scaleY = 297 / sheetRect.height;
      const anchors = Array.from(el.querySelectorAll('a[href]'));
      for (const anchor of anchors) {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') continue;
        const rect = anchor.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;
        const x = (rect.left - sheetRect.left) * scaleX;
        const y = (rect.top - sheetRect.top) * scaleY;
        const w = rect.width * scaleX;
        const h = rect.height * scaleY;
        pdf.link(x, y, w, h, { url: href });
      }
    }
  }

  pdf.save(fileName);
}
