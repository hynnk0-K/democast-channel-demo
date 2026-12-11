import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "public/data/news.json");

// ✅ HTML 태그 제거 (공백 유지)
function removeHtmlTags(str) {
  return str
    .replace(/<\/?[^>]+(>|$)/g, "") // 모든 HTML 태그 제거
    .replace(/&nbsp;/g, " "); // &nbsp; → 공백 변환
}

export async function POST(req) {
  try {
    const { title, description, switchState } = await req.json();

    // ✅ 기존 JSON 파일 읽기
    let newsData = [];
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf-8").trim();

      if (fileContent) {
        try {
          newsData = JSON.parse(fileContent);
        } catch (error) {
          console.error("JSON 파싱 오류:", error);
          newsData = [];
        }
      }
    }

    // ✅ HTML 태그 제거 후 공백 유지
    if (switchState) {
      const newEntry = {
        title: title.trim() || "제목 없음",
        description: removeHtmlTags(description), // ✅ HTML 태그 제거 (공백 유지)
        switchState,
      };
      newsData = [newEntry, ...newsData]; // 최신 데이터가 가장 위에 오도록 추가
    }

    // ✅ JSON 파일 업데이트
    fs.writeFileSync(filePath, JSON.stringify(newsData, null, 2), "utf-8");

    return NextResponse.json({ message: "저장 완료!" }, { status: 200 });
  } catch (error) {
    console.error("파일 저장 중 오류 발생:", error);
    return NextResponse.json({ error: "저장 실패" }, { status: 500 });
  }
}
