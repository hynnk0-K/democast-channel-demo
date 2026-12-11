"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Box, Button, Container, InputBase, Stack, Typography } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import { TheHeader } from "@/components/layout";

import faqData from "@/data/faqData";
import useIsMobile from "@/hooks/useIsMobile";

import { CATEGORIES, CategoryTabs, FAQSection } from "./_components";

export default function SupportPage() {
  const router = useRouter();
  const [activeCat, setActiveCat] = useState(CATEGORIES[0]);
  const [keyword, setKeyword] = useState("");
  const isMobile = useIsMobile();

  const sections = faqData?.[activeCat] || [];

  // 모바일 레이아웃
  if (isMobile) {
    return (
      <Stack sx={{ height: "100svh", display: "flex" }}>
        <TheHeader />
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            paddingTop: "66px",
            overflow: "hidden"
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: "720px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              height: "100%",
              gap: "18px"
            }}
          >
            {/* 카테고리 탭 */}
            <CategoryTabs activeCat={activeCat} setActiveCat={setActiveCat} isMobile={true} />

            {/* FAQ */}
            <Box
              sx={{
                flex: 1,
                overflowY: "auto",
                scrollbarGutter: "stable"
              }}
            >
              <Container
                maxWidth={false}
                sx={{
                  pt: 0,
                  pb: 6,
                  maxWidth: "1057px",
                  px: "22px"
                }}
              >
                <FAQSection sections={sections} keyword={keyword} />
              </Container>
            </Box>
          </Box>
        </Box>
      </Stack>
    );
  }

  // PC 레이아웃
  return (
    <Stack sx={{ width: "100%", minHeight: "100vh" }}>
      {/* 상단 그라데이션 헤더 */}
      <Box
        sx={{
          height: 160,
          background: "linear-gradient(90deg, #FB7F31 0%, #FE46B8 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative"
        }}
      >
        <Link href="/home">
          <Box
            sx={{
              position: "absolute",
              left: 24,
              top: 20,
              height: 40,
              display: "flex",
              alignItems: "center",
              cursor: "pointer"
            }}
          >
            <Image src="/icon-logo-square.svg" alt="Home" width={28} height={28} />
          </Box>
        </Link>
        <Typography
          sx={{
            color: "#fff",
            fontSize: 50,
            fontWeight: 700,
            position: "absolute",
            top: 34
          }}
        >
          DEMOCAST 고객지원
        </Typography>
        <Button
          sx={{ width: "164px", height: "40px", borderRadius: "100px", bgcolor: "#fff", position: "absolute", right: 60 }}
          onClick={() => router.push("/help")}
        >
          <Typography
            sx={theme => ({
              ...theme.typography.variable.defaultBold100,
              background: "linear-gradient(90deg, #FB7F31 0%, #FE46B8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            })}
          >
            DEMOCAST 가이드
          </Typography>
        </Button>

        {/* 검색바 */}
        <Box
          sx={{
            position: "absolute",
            bottom: -25,
            width: "min(500px, 90%)",
            height: 58,
            bgcolor: "#fff",
            borderRadius: 999,
            boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
            px: 2,
            display: "flex",
            alignItems: "center",
            gap: 1
          }}
        >
          <SearchIcon sx={{ color: "#999" }} />
          <InputBase
            fullWidth
            placeholder="DEMOCAST의 궁금한 점을 검색해 보세요."
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            sx={{ fontSize: 16 }}
          />
        </Box>
      </Box>

      {/* 본문 (최대 1057px) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "calc(100vh - 160px)",
          overflow: "hidden"
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            pt: 7,
            pb: 0,
            maxWidth: "1057px",
            pl: "0 !important",
            pr: "0 !important",
            flexShrink: 0
          }}
        >
          {/* 카테고리 탭 */}
          <CategoryTabs activeCat={activeCat} setActiveCat={setActiveCat} />
        </Container>

        {/* FAQ - 스크롤 가능 */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            scrollbarGutter: "stable"
          }}
        >
          <Container
            maxWidth={false}
            sx={{
              pt: 0,
              pb: 6,
              maxWidth: "1057px",
              pl: "0 !important",
              pr: "0 !important"
            }}
          >
            <FAQSection sections={sections} keyword={keyword} />
          </Container>
        </Box>
      </Box>
    </Stack>
  );
}
