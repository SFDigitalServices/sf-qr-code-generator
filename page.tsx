"use client";

import { useState, useRef, useCallback } from "react";
import QRCode from "qrcode";
import { Container } from "@/design-system";
import { HeadingXl, BodyText, HeadingSm } from "@/design-system";
import { Button } from "@/design-system";
import { IconDownload } from "@sfgov/design-system/icons";
import { sizeOptions, citySealUrl, errorCorrectionLevel, sealSizeRatio } from "./mockData";

function isValidUrl(input: string): boolean {
  try {
    const url = new URL(input);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function QrCodeGeneratorPrototype() {
  const [url, setUrl] = useState("");
  const [size, setSize] = useState<number>(512);
  const [error, setError] = useState("");
  const [generating, setGenerating] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQrCode = useCallback(async () => {
    // Validate URL
    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError("Enter a destination URL.");
      return;
    }
    if (!isValidUrl(trimmedUrl)) {
      setError("Enter a valid URL starting with https:// or http://.");
      return;
    }

    setError("");
    setGenerating(true);
    setPreviewDataUrl(null);

    try {
      // Create an offscreen canvas for QR code generation
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      // Generate QR code onto canvas
      await QRCode.toCanvas(canvas, trimmedUrl, {
        width: size,
        margin: 2,
        errorCorrectionLevel,
        color: {
          dark: "#0b0b0b",
          light: "#fcfcfc",
        },
      });

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not get canvas context");

      // Load and draw the City seal in the center
      const sealImg = new Image();
      await new Promise<void>((resolve) => {
        sealImg.onload = () => {
          const sealSize = Math.round(size * sealSizeRatio);
          const sealX = Math.round((size - sealSize) / 2);
          const sealY = Math.round((size - sealSize) / 2);

          // Draw a white circle behind the seal for contrast
          ctx.beginPath();
          ctx.arc(
            size / 2,
            size / 2,
            sealSize / 2 + Math.round(size * 0.02),
            0,
            Math.PI * 2
          );
          ctx.fillStyle = "#fcfcfc";
          ctx.fill();

          // Draw the seal
          ctx.drawImage(sealImg, sealX, sealY, sealSize, sealSize);
          resolve();
        };
        sealImg.onerror = () => {
          console.warn("City seal could not be loaded. Generating QR code without seal overlay.");
          resolve();
        };
        sealImg.src = citySealUrl;
      });

      // Generate data URL for preview and download
      const dataUrl = canvas.toDataURL("image/png");
      setPreviewDataUrl(dataUrl);
    } catch (err) {
      setError("Something went wrong generating the QR code. Try again.");
      console.error(err);
    } finally {
      setGenerating(false);
    }
  }, [url, size]);

  const handleDownload = useCallback(() => {
    if (!previewDataUrl) return;
    const link = document.createElement("a");
    link.download = `sf-qr-code-${size}.png`;
    link.href = previewDataUrl;
    link.click();
  }, [previewDataUrl, size]);

  return (
    <Container as="main" className="py-40">
      <div className="max-w-md">
        <HeadingXl as="h1">QR code generator</HeadingXl>
        <BodyText as="p" className="text-neutral700 mb-28">
          Generate official City and County of San Francisco QR codes with the
          City seal. Paste a URL, pick a size, and download a PNG.
        </BodyText>

        {/* URL input */}
        <div className="mb-20">
          <label
            htmlFor="qr-url"
            className="font-body text-heading-xs text-neutral900 mb-space-label block"
          >
            Destination URL
          </label>
          <input
            id="qr-url"
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError("");
            }}
            placeholder="https://sf.gov/example"
            className="w-full border-1 border-neutral400 rounded px-12 py-8 font-body text-body text-neutral900 placeholder:text-neutral400 focus:outline-focus"
            aria-describedby={error ? "qr-url-error" : undefined}
            aria-invalid={error ? true : undefined}
          />
          {error && (
            <p id="qr-url-error" className="text-danger500 text-small font-body mt-4" role="alert">
              {error}
            </p>
          )}
        </div>

        {/* Size picker */}
        <fieldset className="mb-28">
          <legend className="font-body text-heading-xs text-neutral900 mb-space-label block">
            Size
          </legend>
          <div className="flex gap-12">
            {sizeOptions.map((option) => (
              <label
                key={option.value}
                className={`flex-1 cursor-pointer rounded border-1 px-12 py-8 text-center transition-colors ${
                  size === option.value
                    ? "border-primary500 bg-primary10 text-primary700"
                    : "border-neutral200 bg-white text-neutral700 hover:border-neutral400"
                }`}
              >
                <input
                  type="radio"
                  name="qr-size"
                  value={option.value}
                  checked={size === option.value}
                  onChange={() => setSize(option.value)}
                  className="sr-only"
                />
                <span className="font-body text-small block font-medium">
                  {option.value}px
                </span>
                <span className="font-body text-small block text-neutral500">
                  {option.description}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Generate button */}
        <Button
          variant="primary"
          block
          onClick={generateQrCode}
          disabled={generating}
        >
          {generating ? "Generating…" : "Generate QR code"}
        </Button>

        {/* Preview and download */}
        {previewDataUrl && (
          <div className="mt-28 border-1 border-neutral200 rounded p-20">
            <HeadingSm as="h2" className="mb-12">
              Preview
            </HeadingSm>
            <div className="flex justify-center mb-20 bg-neutral10 rounded p-16">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewDataUrl}
                alt={`QR code linking to ${url}`}
                className="max-w-full"
                style={{ width: Math.min(size, 320), height: Math.min(size, 320) }}
              />
            </div>
            <Button variant="secondary" block onClick={handleDownload}>
              <IconDownload width={16} height={16} className="mr-8" />
              Download PNG ({size}×{size})
            </Button>
          </div>
        )}

        {/* Hidden canvas for generation */}
        <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
      </div>
    </Container>
  );
}
