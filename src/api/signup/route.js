import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "public/data/users.json");

// ✅ JSON 파일에서 유저 데이터 불러오기
function readUserData() {
  if (!fs.existsSync(filePath)) return [];
  const fileContent = fs.readFileSync(filePath, "utf-8").trim();
  return fileContent ? JSON.parse(fileContent) : [];
}

// ✅ JSON 파일에 유저 데이터 저장
function writeUserData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// ✅ 회원가입 API
export async function POST(req) {
  try {
    const { id, password, nickname } = await req.json();

    // ✅ 필수 입력값 확인
    if (!id || !password || !nickname) {
      return NextResponse.json({ error: "모든 필드를 입력해주세요." }, { status: 400 });
    }

    // ✅ 기존 유저 목록 불러오기
    let users = readUserData();

    // ✅ 중복 확인
    if (users.some(user => user.id === id)) {
      return NextResponse.json({ error: "이미 존재하는 아이디입니다." }, { status: 400 });
    }

    // ✅ 새 유저 추가
    const newUser = { id, password, nickname };
    users.push(newUser);
    writeUserData(users); // ✅ JSON 파일 업데이트

    return NextResponse.json({ message: "회원가입 성공!" }, { status: 200 });
  } catch (error) {
    console.error("회원가입 중 오류 발생:", error);
    return NextResponse.json({ error: "회원가입 실패" }, { status: 500 });
  }
}
