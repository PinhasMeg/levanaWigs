const SIZE_PATTERN = /-(xxlarge|xlarge|large|medium|small)\.jpg$/i;

export function pixiesetSize(url, size = "large") {
  if (!url || !url.includes("images.pixieset.com")) {
    return url;
  }

  if (SIZE_PATTERN.test(url)) {
    return url.replace(SIZE_PATTERN, `-${size}.jpg`);
  }

  return url;
}

export const PIXIET_FALLBACKS = ["large", "medium", "xlarge"];
