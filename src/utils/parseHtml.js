import useAuthStore from "@/store/authStore";

export const extractText = html => {
  if (!html) return "";

  let cleaned = html;

  // 이미지/비디오 wrapper 제거
  cleaned = cleaned.replace(
    /<div[^>]*class=["']?[^"']*(se-image-container|se-video-container)[^"']*["']?[^>]*>[\s\S]*?<\/div>/gi,
    ""
  );

  //  figure 제거
  cleaned = cleaned.replace(/<figure[^>]*>[\s\S]*?<\/figure>/gi, "");

  //  img 제거
  cleaned = cleaned.replace(/<img[^>]*>/gi, "");

  //  iframe 제거
  cleaned = cleaned.replace(/<iframe[^>]*>[\s\S]*?<\/iframe>/gi, "");

  //  video 제거
  cleaned = cleaned.replace(/<video[^>]*>[\s\S]*?<\/video>/gi, "");

  //  oembed 제거
  cleaned = cleaned.replace(/<oembed[^>]*>[\s\S]*?<\/oembed>/gi, "");

  cleaned = cleaned.replace(/<p>\s*<\/p>/gi, "");
  cleaned = cleaned.replace(/<p>\s*<br\s*\/?>\s*<\/p>/gi, "");

  return cleaned.trim();
};

export const extractIframe = (html, options = {}) => {
  if (!html) return null;

  const containerMatch = html.match(/<div[^>]*class=['"][^'"]*se-video-container[^'"]*['"][^>]*>[\s\S]*?<\/div>/i);

  let iframeHtml = null;

  if (containerMatch) {
    const iframeInside = containerMatch[0].match(/<iframe\b[^>]*>(.*?)<\/iframe>/i);
    if (iframeInside) iframeHtml = iframeInside[0];
  }

  if (!iframeHtml) {
    const iframeMatch = html.match(/<iframe\b[^>]*>(.*?)<\/iframe>/i);
    if (iframeMatch) iframeHtml = iframeMatch[0];
  }

  if (!iframeHtml) return null;

  const { autoplay = useAuthStore.getState().videoAutoplayYn } = options;

  if (autoplay) {
    const srcMatch = iframeHtml.match(/src=['"]([^'"]+)['"]/i);
    if (srcMatch) {
      let src = srcMatch[1];

      const joiner = src.includes("?") ? "&" : "?";

      // 유튜브 자동재생 필수 옵션
      const newSrc = src + joiner + "autoplay=1&mute=1&playsinline=1"; // ← 추가됨

      iframeHtml = iframeHtml.replace(src, newSrc);
    }
  }

  return iframeHtml;
};
