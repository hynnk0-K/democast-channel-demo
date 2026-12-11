import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import "@/styles/tiptap.css";

import "@/styles/reset.css";

import "@/styles/globals.css";

import Providers from "./providers";

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/x-icon" href="/icon-logo-square.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <title>데모캐스트</title>
      </head>
      <body>
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
