// Mock data for QR Code generator

export const sizeOptions = [
  { label: "Small (256×256)", value: 256, description: "Digital use" },
  { label: "Medium (512×512)", value: 512, description: "Print materials" },
  { label: "Large (1024×1024)", value: 1024, description: "Signage and posters" },
] as const;

// City seal embedded as base64 to avoid CORS issues when hosted cross-origin.
// Source: https://media.api.sf.gov/images/city_seal_vIQITjf.max-800x600.png (resized to 200x200)
export { citySealBase64 as citySealUrl } from "./city-seal-data";

// Error correction level H allows ~30% of the code to be obscured
// This is required for the seal overlay to work without breaking scannability
export const errorCorrectionLevel = "H" as const;

// The seal overlay covers approximately 22% of the QR code area
// This is within the 30% tolerance of High error correction
export const sealSizeRatio = 0.22;
