"use client";

import { useRef, useState } from "react";

import { Box, Button, useMediaQuery } from "@mui/material";

import { Card } from "@/components/common";

import useIsMobile from "@/hooks/useIsMobile";
import theme from "@/theme/theme";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";

export default function RecommendationCardV2({ item, fetchData }) {
  const swiperRef = useRef(null);
  const isMobile = useIsMobile();
  const isMedia = useMediaQuery(theme.breakpoints.down("md"), { noSsr: true });

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  if (!Array.isArray(item) || item.length === 0) return null;

  const SLIDE_COUNT = 5; // 한번에 이동할 개수

  const handleNext = () => swiperRef.current?.slideTo(swiperRef.current.activeIndex + SLIDE_COUNT);
  const handlePrev = () => swiperRef.current?.slideTo(swiperRef.current.activeIndex - SLIDE_COUNT);

  return (
    <Box
      sx={{
        ...theme.layouts.flexContainerCenter,
        position: "relative",
        width: "100%",
        maxWidth: "1460px",
        px: isMobile ? "0px" : "50px",
        margin: "auto",
        display: "flex",
        boxSizing: "border-box",
        ...(isMobile && {
          paddingLeft: "22px",
          marginLeft: "-22px",
          width: "calc(100% + 40px)",
          maxWidth: "calc(100% + 44px)"
        })
      }}
    >
      {!isMobile && (
        <Button
          onClick={handlePrev}
          variant="text"
          sx={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%) ",
            width: "40px",
            height: "40px",
            p: 0,
            zIndex: 2,
            visibility: isBeginning ? "hidden" : "visible"
          }}
        >
          <ChevronLeft size={28} strokeWidth={1.6} color={theme.palette.etc.textBlack} />
        </Button>
      )}
      <Swiper
        loop={false}
        onSwiper={swiper => (swiperRef.current = swiper)}
        onReachBeginning={() => setIsBeginning(true)}
        onFromEdge={() => {
          setIsBeginning(false);
          setIsEnd(false);
        }}
        onReachEnd={() => setIsEnd(true)}
        slidesPerView={isMedia ? 2.2 : "auto"}
        spaceBetween={isMedia ? 4 : 10}
        slidesOffsetAfter={isMedia ? 300 : 0}
        style={{ width: "100%" }}
      >
        {item.map((data, index) => (
          <SwiperSlide
            key={index}
            style={{
              flexShrink: 0,
              width: isMedia ? "180px" : "264px",
              minWidth: isMedia ? "180px" : "264px",
              maxWidth: isMedia ? "180px" : "264px",
              height: isMedia ? "220px" : "280px",
              minHeight: isMedia ? "220px" : "280px",
              maxHeight: isMedia ? "220px" : "280px"
            }}
          >
            <Card cardData={data} id={data.id} index={index} fetchData={fetchData} />
          </SwiperSlide>
        ))}
      </Swiper>
      {!isMobile && (
        <Button
          onClick={handleNext}
          variant="text"
          sx={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: "40px",
            height: "40px",
            minWidth: "40px",
            p: 0,
            zIndex: 2,
            visibility: isEnd ? "hidden" : "visible"
          }}
        >
          <ChevronRight size={28} strokeWidth={1.6} color={theme.palette.etc.textBlack} />
        </Button>
      )}
    </Box>
  );
}
