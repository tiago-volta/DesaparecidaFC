import { toPng } from "html-to-image";
import { FEED_HEIGHT, FEED_WIDTH } from "./feed-canvas";

export const FEED_EXPORT = { width: 1080, height: 1350 } as const;
export const STORY_EXPORT = { width: 1080, height: 1920 } as const;

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

function waitForImages(root: HTMLElement) {
  const imgs = Array.from(root.querySelectorAll("img"));
  return Promise.all(
    imgs.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) resolve();
          else {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }
        }),
    ),
  );
}

/** Captura o quadro à resolução Instagram (1080×1350 feed, 1080×1920 stories). */
export async function exportPreviewFrame(
  frame: HTMLElement,
  targetWidth: number,
  targetHeight: number,
  filename: string,
): Promise<void> {
  const feedCanvas = frame.querySelector("[data-feed-canvas]") as HTMLElement | null;
  const captureEl = feedCanvas ?? frame;

  // Feed: canvas interno é 1080×1350 — capturar directamente evita bugs do CSS scale.
  const pixelRatio = feedCanvas
    ? targetWidth / FEED_WIDTH
    : targetWidth / frame.offsetWidth;

  if (!Number.isFinite(pixelRatio) || pixelRatio <= 0) {
    throw new Error("Quadro de preview indisponível.");
  }

  const restoreFrame = feedCanvas ? prepareFrameForFeedExport(frame, targetWidth, targetHeight) : () => {};

  if (feedCanvas) {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  }

  const prevShadow = captureEl.style.boxShadow;
  const prevRadius = captureEl.style.borderRadius;
  captureEl.style.boxShadow = "none";
  captureEl.style.borderRadius = "0";

  await waitForImages(captureEl);
  await document.fonts.ready;

  let dataUrl: string;
  try {
    dataUrl = await toPng(captureEl, {
      pixelRatio,
      cacheBust: true,
      skipFonts: false,
      width: feedCanvas ? FEED_WIDTH : undefined,
      height: feedCanvas ? FEED_HEIGHT : undefined,
    });
  } finally {
    captureEl.style.boxShadow = prevShadow;
    captureEl.style.borderRadius = prevRadius;
    restoreFrame();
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

/** Expande o frame ao tamanho lógico para o FeedCanvas calcular scale=1 antes da captura. */
function prepareFrameForFeedExport(
  frame: HTMLElement,
  targetWidth: number,
  targetHeight: number,
): () => void {
  const saved: Partial<CSSStyleDeclaration> = {};
  const props = [
    "position",
    "top",
    "left",
    "zIndex",
    "margin",
    "width",
    "height",
    "maxHeight",
    "maxWidth",
    "aspectRatio",
    "boxShadow",
    "borderRadius",
    "overflow",
  ] as const;

  for (const prop of props) {
    saved[prop] = frame.style[prop];
  }

  frame.style.position = "fixed";
  frame.style.top = "0";
  frame.style.left = "0";
  frame.style.zIndex = "99999";
  frame.style.margin = "0";
  frame.style.width = `${targetWidth}px`;
  frame.style.height = `${targetHeight}px`;
  frame.style.maxHeight = "none";
  frame.style.maxWidth = "none";
  frame.style.aspectRatio = "auto";
  frame.style.boxShadow = "none";
  frame.style.borderRadius = "0";
  frame.style.overflow = "hidden";

  return () => {
    for (const prop of props) {
      frame.style[prop] = saved[prop] ?? "";
    }
  };
}
