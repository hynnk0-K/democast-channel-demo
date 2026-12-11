import { useRef, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";

import { PopularChannelCard } from "@/app/home/_components";
import useIsMobile from "@/hooks/useIsMobile";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function PopularChannel({ popularList, onSubscribe }) {
  const theme = useTheme();
  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const isMobile = useIsMobile();
  const isMedia = useMediaQuery(theme.breakpoints.down("md"), { noSsr: true });

  const router = useRouter();

  const handleSlideChange = swiper => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <Stack
      sx={{
        paddingRight: "40px",
        marginTop: "30px",
        paddingTop: "30px",
        borderTop: theme.presets.createBorder(),
        gap: "10px",
        boxSizing: "border-box",
        ...(isMobile && {
          marginTop: "12px",
          paddingTop: "12px",
          paddingRight: 0
        })
      }}
    >
      <Box
        sx={{
          ...theme.layouts.flexContainerBetween,
          padding: "18px 0 10px"
        }}
      >
        <Typography sx={{ ...theme.typography.variable.lgBold100 }}>인기 채널</Typography>
        <Button onClick={() => router.push("/home/popular-channel")}>
          <Typography
            sx={{
              ...theme.typography.variable.smMedium100,
              ...(isMobile && {
                paddingRight: "0"
              })
            }}
          >
            전체보기
          </Typography>
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          position: "relative",
          ...(isMobile && {
            paddingLeft: "22px",
            marginLeft: "-22px",
            width: "calc(100% + 40px)",
            maxWidth: "calc(100% + 44px)"
          })
        }}
      >
        {!isMedia && !isBeginning && (
          <Button
            onClick={() => swiperRef.current?.slidePrev()}
            sx={{
              position: "absolute",
              left: "-40px",
              zIndex: 10,
              width: "40px",
              height: "40px",
              minWidth: "40px",
              flexShrink: 0
            }}
          >
            <Image src="/icon-arrow-left.svg" alt="이전" width={20} height={20} />
          </Button>
        )}
        <Swiper
          modules={[Navigation]}
          slidesPerView={isMedia ? 2.3 : 3}
          spaceBetween={isMedia ? 4 : 10}
          slidesOffsetAfter={isMedia ? 100 : 0}
          loop={false}
          onSwiper={swiper => {
            swiperRef.current = swiper;
            setIsEnd(swiper.isEnd);
          }}
          onSlideChange={handleSlideChange}
          style={{
            width: "100%",
            overflow: "hidden",
            boxSizing: "border-box"
          }}
          onResize={swiper => swiper.update()}
        >
          {popularList.map((channel, idx) => (
            <SwiperSlide
              key={idx}
              style={{
                flexShrink: 0,
                width: isMedia ? "161px" : "220px",
                minWidth: isMedia ? "161px" : "220px",
                maxWidth: isMedia ? "161px" : "220px",
                height: isMedia ? "183px" : "234px",
                minHeight: isMedia ? "183px" : "234px",
                maxHeight: isMedia ? "183px" : "234px"
              }}
            >
              <PopularChannelCard channel={channel} popularList={popularList} onSubscribe={onSubscribe} />
            </SwiperSlide>
          ))}
        </Swiper>

        {!isMedia && !isEnd && (
          <Button
            onClick={() => swiperRef.current?.slideNext()}
            sx={{
              position: "absolute",
              right: "-40px",
              zIndex: 10,
              width: "40px",
              height: "40px",
              minWidth: "40px",
              flexShrink: 0
            }}
          >
            <Image src="/icon-arrow-right.svg" alt="다음" width={20} height={20} />
          </Button>
        )}
      </Box>
    </Stack>
  );
}
