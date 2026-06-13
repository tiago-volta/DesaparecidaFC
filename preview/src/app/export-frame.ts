import { toPng } from "html-to-image";

export const FEED_EXPORT = { width: 1080, height: 1350 } as const;
export const STORY_EXPORT = { width: 1080, height: 1920 } as const;

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

/** Captura o quadro de preview exactamente como aparece no ecrã, à resolução Instagram. */
export async function exportPreviewFrame(
  frame: HTMLElement,
  targetWidth: number,
  targetHeight: number,
  filename: string,
): Promise<void> {
  const pixelRatio = targetWidth / frame.offsetWidth;
  if (!Number.isFinite(pixelRatio) || pixelRatio <= 0) {
    throw new Error("Quadro de preview indisponível.");
  }

  const prevShadow = frame.style.boxShadow;
  const prevRadius = frame.style.borderRadius;
  frame.style.boxShadow = "none";
  frame.style.borderRadius = "0";

  let dataUrl: string;
  try {
    dataUrl = await toPng(frame, {
      pixelRatio,
      cacheBust: true,
      skipFonts: false,
    });
  } finally {
    frame.style.boxShadow = prevShadow;
    frame.style.borderRadius = prevRadius;
  }

  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Falha ao processar imagem."));
    img.src = dataUrl;
  });

  if (img.width !== targetWidth || img.height !== targetHeight) {
    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas indisponível.");
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    downloadDataUrl(canvas.toDataURL("image/png"), filename);
    return;
  }

  downloadDataUrl(dataUrl, filename);
}
