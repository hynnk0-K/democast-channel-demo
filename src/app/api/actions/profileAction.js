"use server";

import { auth } from "@/auth";

const SERVER = process.env.NEXT_PUBLIC_API_URL;

export async function updateProfileAction(formData) {
  const session = await auth();

  console.log("프로필 요청 데이터", formData);
  const res = await fetch(`${SERVER}/my/profile`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${session?.user.accessToken}`
    },
    body: formData
  });

  const json = await res.json();
  console.log("프로필 응답 데이터", json);

  return json;
}
