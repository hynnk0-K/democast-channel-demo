import { NextResponse } from "next/server";

export async function GET(request) {
  // console.log(">>> NICE route.js HIT!", request.url);

  const url = new URL(request.url);

  const encData = url.searchParams.get("enc_data");

  let success = false;

  try {
    const backendRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/nice-auth/callback`, {
      method: "POST",
      body: JSON.stringify({
        encData
      })
    });

    const json = await backendRes.json();
    success = json && (json.returnCode === 0 || json.returnCode === 200);
  } catch (e) {
    console.error("NICE callback → backend 호출 실패:", e);
    success = false;
  }

  const frontOrigin = process.env.NEXTAUTH_URL || "https://dev.example.com";

  const html = `
    <!doctype html>
    <html lang="ko">
    <head>
      <meta charset="UTF-8" />
      <title>본인인증 결과</title>
    </head>
    <body>  
      <script>
        try {
          if (window.opener) {
            window.opener.postMessage(
              {
                type: "DEMOCAST_NICE_AUTH_DONE",
                success: ${success ? "true" : "false"}
              },
              "${frontOrigin}"
            );
          }
        } catch (e) {
          console.error(e);
        } finally {
          window.close();
        }
      </script>
    </body>
    </html>
  `;

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8"
    }
  });
}
