import jwt from "jsonwebtoken";
import NextAuth, { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import KakaoProvider from "next-auth/providers/kakao";
import NaverProvider from "next-auth/providers/naver";
import { signOut } from "next-auth/react";

const SERVER = process.env.NEXT_PUBLIC_API_URL;

export const authOptions = {
  debug: true,
  providers: [
    CredentialsProvider({
      id: "credentials-login",
      name: "Credentials Login",
      credentials: {
        userId: {},
        password: {}
      },
      async authorize(credentials) {
        try {
          const res = await fetch(`${SERVER}/signin`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ userId: credentials.userId, password: credentials.password })
          });

          if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
          }

          const json = await res.json();
          console.log("ressssssssss", json);

          if (!json || json.returnCode !== 200) {
            throw new Error(json.returnCode || "로그인 실패");
          }

          const { token, userInfo } = json.data;

          return {
            accessToken: token,
            userId: userInfo.userId, //유저 고유 id
            userName: userInfo.userName, // 유저 로그인 아이디
            displayName: userInfo.displayName, // 유저 필명
            channelList: userInfo.channelList || [],
            imagePath: userInfo.imagePath,
            firstLogin: userInfo.firstLogin,
            isApp: false
          };
        } catch (err) {
          console.error("로그인 오류:", err);
          throw err;
        }
      }
    }),
    CredentialsProvider({
      id: "app-token-login",
      name: "App Token Login",
      credentials: {
        token: {}
      },
      async authorize(credentials) {
        try {
          const res = await fetch(`${SERVER}/signin/reissue`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${credentials.token}`
            }
          });

          if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
          }

          const json = await res.json();

          if (!json || json.returnCode !== 200) {
            throw new Error(json.returnMessage || "로그인 실패");
          }

          const { token, userInfo } = json.data;

          return {
            accessToken: token,
            userId: userInfo.userId,
            userName: userInfo.userName,
            displayName: userInfo.displayName,
            channelList: userInfo.channelList || [],
            imagePath: userInfo.imagePath,
            firstLogin: userInfo.firstLogin,
            isApp: true
          };
        } catch (err) {
          console.error("Reissue 로그인 오류:", err);
          return null;
        }
      }
    }),

    KakaoProvider({
      clientId: process.env.KAKAO_CLIENT_ID,
      clientSecret: process.env.KAKAO_CLIENT_SECRET
    }),
    NaverProvider({
      clientId: process.env.NAVER_CLIENT_ID,
      clientSecret: process.env.NAVER_CLIENT_SECRET
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24
  },

  pages: {
    signIn: "/home"
  },

  callbacks: {
    async signIn({ user, account, profile }) {
      console.log("===== SIGNIN START =====");
      console.log("account:", account);
      console.log("profile:", profile);
      console.log("user:", user);

      if (account?.provider === "naver") {
        const code = account.access_token;

        try {
          const res = await fetch(`${SERVER}/signin/naver?accessToken=${code}`, { method: "GET" });

          const result = await res.json();

          if (result.returnCode !== 200) {
            console.error("네이버 로그인 실패:", result);
            return false;
          }

          const { token, userInfo } = result.data;

          user.accessToken = token;
          user.userId = userInfo.userId;
          user.userName = userInfo.userName;
          user.displayName = userInfo.displayName;
          user.channelList = userInfo.channelList || [];
          user.imagePath = userInfo.imagePath;
          user.firstLogin = userInfo.firstLogin;
          user.isApp = false;
        } catch (err) {
          console.error("네이버 로그인 서버 요청 실패:", err);
          return false;
        }
      }

      if (account?.provider === "kakao") {
        const code = account.access_token;

        try {
          const res = await fetch(`${SERVER}/signin/kakao?accessToken=${code}`, { method: "GET" });

          const result = await res.json();

          if (result.returnCode !== 200) {
            console.error("카카오 로그인 실패:", result);
            return false;
          }

          const { token, userInfo } = result.data;

          user.accessToken = token;
          user.userId = userInfo.userId;
          user.userName = userInfo.userName;
          user.displayName = userInfo.displayName;
          user.channelList = userInfo.channelList || [];
          user.imagePath = userInfo.imagePath;
          user.firstLogin = userInfo.firstLogin;
          user.isApp = false;
        } catch (err) {
          console.error("카카오 로그인 서버 요청 실패:", err);
          return false;
        }
      }

      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.userId = user.userId;
        token.userName = user.userName;
        token.displayName = user.displayName;
        token.accessToken = user.accessToken;
        token.channelList = user.channelList;
        token.imagePath = user.imagePath;
        token.firstLogin = user.firstLogin;
        token.isApp = user.isApp;
      }

      if (trigger === "update" && session?.user) {
        token.userId = session.user.userId ?? token.userId;
        token.userName = session.user.userName ?? token.userName;
        token.displayName = session.user.displayName ?? token.displayName;
        token.accessToken = session.user.accessToken ?? token.accessToken;
        token.channelList = session.user.channelList ?? token.channelList;
        token.imagePath = session.user.imagePath ?? token.imagePath;
        token.firstLogin = session.user.firstLogin ?? token.firstLogin;
        token.isApp = session.user.isApp ?? token.isApp;
      }

      // JWT 토큰 만료 확인 및 재발급 처리
      const decodedToken = jwt.decode(token.accessToken);
      const accessTokenExpires = decodedToken?.exp ? decodedToken.exp * 1000 : 0;

      if (Date.now() > accessTokenExpires) {
        try {
        } catch (error) {
          console.error("토큰 리프레시 실패:", error);
          token.error = error.message;
          if (typeof window !== "undefined") {
            await signOut({ callbackUrl: "/home" });
          } else {
            token.error = "RefreshTokenExpired";
          }
        }
      }

      return token;
    },
    async session({ session, token }) {
      session.user = {
        userId: token.userId,
        userName: token.userName,
        displayName: token.displayName,
        accessToken: token.accessToken,
        channelList: token.channelList,
        imagePath: token.imagePath,
        firstLogin: token.firstLogin,
        isApp: token.isApp
      };
      return session;
    }
  },

  secret: process.env.NEXTAUTH_SECRET
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

export async function auth() {
  const session = await getServerSession(authOptions);
  return session;
}
