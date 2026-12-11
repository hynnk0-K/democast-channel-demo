// utils/stripHtmlTags.js

export function stripHtmlTags(htmlString) {
  if (!htmlString) return "";

  // 1. html 태그 제거
  const noTags = htmlString.replace(/<[^>]*>?/gm, "");

  // 2. 엔터티(공백 문자 같은 것) 디코딩 (필요하면 추가)
  const text = noTags.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&");

  return text.trim();
}
