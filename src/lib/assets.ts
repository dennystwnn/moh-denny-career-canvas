// This project origin serves the immutable asset pointers on external hosts too.
const assetOrigin = "https://id-preview--f243007e-383c-5019-9815-d66f0faf5650.lovable.app";

export function assetUrl(asset: { url: string }): string {
  return new URL(asset.url, assetOrigin).href;
}