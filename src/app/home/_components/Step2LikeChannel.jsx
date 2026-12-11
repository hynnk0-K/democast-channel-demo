"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, Checkbox, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { Check } from "lucide-react";

import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

export default function Step2LikeChannel({ user, setStep, categoryId }) {
  const theme = useTheme();
  const [data, setData] = useState([]);
  const [selectedChannels, setSelectedChannels] = useState([]);
  const isMobile = useIsMobile();

  const fetchSubscribe = async () => {
    const params = new URLSearchParams();

    categoryId.forEach(id => {
      params.append("categoryIds", id);
    });

    try {
      const res = await api.get(`/channel/favorite?${params.toString()}`, {
        headers: { Authorization: `Bearer ${user.accessToken}` }
      });

      const { data, returnCode } = res.data;
      if (returnCode === 200) setData(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (user && categoryId.length > 0) fetchSubscribe();
  }, [user, categoryId]);

  const toggleChannel = channelId => {
    setSelectedChannels(prev => {
      const exists = prev.find(item => item.channelId === channelId);

      if (exists) {
        return prev.filter(item => item.channelId !== channelId);
      }

      return [...prev, { channelId, userId: user.userId }];
    });
  };

  const selectAll = () => {
    const all = data.map(v => ({
      channelId: v.channelId,
      userId: user.userId
    }));
    setSelectedChannels(all);
  };

  const clearAll = () => {
    setSelectedChannels([]);
  };

  const handleNext = async () => {
    if (selectedChannels.length === 0) {
      setStep(prev => prev + 1);
      return;
    }

    try {
      const body = {
        channelIds: selectedChannels.map(ch => ch.channelId),
        userId: user.userId
      };

      const res = await api.post("/channel/subscribe-multi", body, {
        headers: { Authorization: `Bearer ${user.accessToken}` }
      });

      if (res?.data.returnCode === 200) {
        setStep(prev => prev + 1);
      }
    } catch (err) {
      console.error("관심 채널 등록 실패", err);
    }
  };

  const isAllSelected = selectedChannels.length === data.length && data.length > 0;
  return (
    <Stack>
      <Stack>
        <Typography
          onClick={() => {
            isAllSelected ? clearAll() : selectAll();
          }}
          sx={{
            ...theme.typography.variable.defaultMedium120,
            marginLeft: "auto",
            cursor: "pointer",
            ...(isMobile && { fontSize: "12px" })
          }}
        >
          {isAllSelected ? "모두해제" : "모두선택"}
        </Typography>
        {data?.map(v => {
          const isChecked = selectedChannels.some(ch => ch.channelId === v.channelId);

          return (
            <Box
              key={v.channelId}
              sx={{
                display: "flex",
                gap: "17px",
                padding: "24px 0",
                borderBottom: theme.presets.createBorder(),
                alignItems: "flex-start"
              }}
            >
              <Box
                sx={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "6px",
                  overflow: "hidden",
                  position: "relative",
                  flexShrink: 0,
                  ...(!v.channelImage ? { backgroundColor: "#D9D9D9" } : {})
                }}
              >
                {v.channelImage && <Image src={v.channelImage} alt="채널이미지" fill style={{ objectFit: "cover" }} />}
              </Box>

              <Stack sx={{ gap: "4px", flexGrow: 1 }}>
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                  <Typography sx={{ ...theme.typography.variable.defaultMedium120, ...(isMobile && { fontSize: "15px" }) }}>
                    {v.channelName ? `${v.channelName},${v.name}` : v.name}
                  </Typography>
                  {v.userGrade === 2 && <Image src="/icon-premium-badge.svg" alt="유료회원뱃지" width={14} height={14} />}
                </Box>

                <Typography sx={{ ...theme.typography.variable.xsRegular100, color: theme.palette.etc.text7 }}>
                  {v.handle}
                </Typography>

                <Typography
                  className="text-max-2line"
                  sx={{
                    ...theme.typography.variable.xsRegular120,
                    color: theme.palette.etc.text7,
                    whiteSpace: "pre-line",
                    marginTop: "4px"
                  }}
                >
                  {v.introMessage}
                </Typography>
              </Stack>

              <Checkbox
                checked={isChecked}
                onChange={() => toggleChannel(v.channelId)}
                icon={
                  <Box
                    sx={{
                      width: "20px",
                      height: "20px",
                      border: theme.presets.createBorder("#A9AFB3"),
                      borderRadius: "4px"
                    }}
                  />
                }
                checkedIcon={
                  <Box
                    sx={{
                      backgroundColor: theme.palette.brand.primary,
                      width: "20px",
                      height: "20px",
                      borderRadius: "4px",
                      ...theme.layouts.flexContainerCenter
                    }}
                  >
                    <Check color="#fff" size={16} />
                  </Box>
                }
              />
            </Box>
          );
        })}
      </Stack>

      <Button
        variant="default"
        sx={{
          height: "44px",
          marginTop: "40px",
          width: "100%",
          ...theme.typography.variable.defaultBold100,
          ...(isMobile && { marginTop: "auto" })
        }}
        onClick={handleNext}
      >
        {selectedChannels.length}개 구독하고 계속하기
      </Button>
    </Stack>
  );
}
