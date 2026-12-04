import QRCode from "qrcode";
import { isValidUrl } from "./url.js";

// Level H keeps the code readable with about 30% of it covered. The seal and
// its white circle cover about 5%, so scanning still works.
const ERROR_CORRECTION = "H";
const SEAL_WIDTH_RATIO = 0.22;
const SEAL_PATH = "/assets/seal-black.svg";
const DARK = "#0b0b0b";
const LIGHT = "#fcfcfc";
const PREVIEW_MAX_PX = 320;

const urlInput = document.getElementById("qr-url");
const urlError = document.getElementById("qr-url-error");
const generateButton = document.getElementById("generate-btn");
const preview = document.getElementById("preview-section");
const previewImage = document.getElementById("preview-img");
const downloadButton = document.getElementById("download-btn");
const downloadLabel = document.getElementById("download-label");
const status = document.getElementById("status");

let pngDataUrl = null;
let pngSize = 0;
let isMaking = false;

class SealLoadError extends Error {}

function selectedSize() {
  return Number(document.querySelector('input[name="qr-size"]:checked').value);
}

function showError(message) {
  urlError.textContent = message;
  urlError.hidden = false;
  urlInput.setAttribute("aria-invalid", "true");
  urlInput.setAttribute("aria-describedby", "qr-url-hint qr-url-error");
}

function clearError() {
  urlError.textContent = "";
  urlError.hidden = true;
  urlInput.removeAttribute("aria-invalid");
  urlInput.setAttribute("aria-describedby", "qr-url-hint");
}

function loadSeal() {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new SealLoadError("seal failed to load"));
    image.src = SEAL_PATH;
  });
}

function drawSeal(context, seal, size) {
  const sealSize = Math.round(size * SEAL_WIDTH_RATIO);
  const offset = Math.round((size - sealSize) / 2);
  context.beginPath();
  context.arc(size / 2, size / 2, sealSize / 2 + Math.round(size * 0.02), 0, Math.PI * 2);
  context.fillStyle = LIGHT;
  context.fill();
  context.drawImage(seal, offset, offset, sealSize, sealSize);
}

async function makePng(text, size) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  await QRCode.toCanvas(canvas, text, {
    width: size,
    margin: 2,
    errorCorrectionLevel: ERROR_CORRECTION,
    color: { dark: DARK, light: LIGHT },
  });
  drawSeal(canvas.getContext("2d"), await loadSeal(), size);
  return canvas.toDataURL("image/png");
}

async function onGenerate() {
  // Ignore repeat clicks while working. The button stays focusable so keyboard focus isn't lost.
  if (isMaking) return;
  const text = urlInput.value.trim();
  if (!text) {
    showError("Enter a web address.");
    return;
  }
  if (!isValidUrl(text)) {
    showError("Enter a web address that starts with https:// or http://.");
    return;
  }
  clearError();
  status.textContent = "";
  isMaking = true;
  generateButton.setAttribute("aria-disabled", "true");
  generateButton.textContent = "Making QR code…";
  const size = selectedSize();
  try {
    pngDataUrl = await makePng(text, size);
    pngSize = size;
    previewImage.src = pngDataUrl;
    previewImage.alt = `QR code for ${text}`;
    previewImage.width = Math.min(size, PREVIEW_MAX_PX);
    previewImage.height = Math.min(size, PREVIEW_MAX_PX);
    downloadLabel.textContent = `Download image (${size} × ${size} pixels)`;
    preview.hidden = false;
    status.textContent = "Your QR code is ready. Download it below.";
  } catch (error) {
    showError(
      error instanceof SealLoadError
        ? "The City seal did not load. Reload the page and try again."
        : "The QR code could not be made. The web address may be too long. Try a shorter one.",
    );
  } finally {
    isMaking = false;
    generateButton.removeAttribute("aria-disabled");
    generateButton.textContent = "Make QR code";
  }
}

function onDownload() {
  if (!pngDataUrl) return;
  const link = document.createElement("a");
  link.download = `sf-qr-code-${pngSize}.png`;
  link.href = pngDataUrl;
  link.click();
}

urlInput.addEventListener("input", clearError);
generateButton.addEventListener("click", onGenerate);
downloadButton.addEventListener("click", onDownload);
