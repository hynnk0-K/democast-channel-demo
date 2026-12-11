import parse from "html-react-parser";
import { Element } from "domhandler";

export const parsePostHtmlContent = html => {
  return parse(html, {
    replace: domNode => {
      if (!(domNode instanceof Element)) return;

      const { name, attribs } = domNode;

      // 이미지 태그 변환
      if (name === "img" && attribs?.src) {
        return (
          <img
            src={attribs.src}
            alt={attribs.alt || "image"}
            style={{
              maxWidth: "100%",
              borderRadius: "8px",
              objectFit: "cover",
              margin: "12px 0",
            }}
          />
        );
      }

      // iframe은 무시 (렌더링 안 함)
      if (name === "iframe") {
        return <></>; // 아무것도 안 보이게
      }
    },
  });
};
