import { redirect } from "next/navigation";

import { auth } from "@/auth";

export default async function Page() {
  const session = await auth();

  // 세션 있으면 → 로그아웃 페이지로 보냄
  if (session) {
    redirect("/logout");
  }

  // 세션 없으면 → 홈
  redirect("/home");
}
