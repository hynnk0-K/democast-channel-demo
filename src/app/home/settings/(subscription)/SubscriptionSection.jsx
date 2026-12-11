"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { Box, Button, ClickAwayListener, Collapse, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import CancelLabel from "../_components/CancelLabel";
import CancelSubscriptionModal from "../_components/CancelSubscriptionModal";
import MySubscriptionList from "./MySubscriptionList";
import CancelAlertModal from "./_components/CancelAlertModal";

const DEFAULT_COUNT = 3;
export default function SubscriptionSection() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const { data: session } = useSession();
  const [moreList, setMoreList] = useState(false);
  const [search, setSearch] = useState("");
  const [searchModal, setSearchModal] = useState(false);
  const [data, setData] = useState([]);

  const [cancelModal, setCancelModal] = useState(false);
  const [cancelData, setCancelData] = useState(null);

  const [endModal, setEndModal] = useState(false);
  const [endDate, setEndDate] = useState(null);

  const fetchSubscribe = async () => {
    try {
      const res = await api.get("/my/subscribe", {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });
      const { data, returnCode } = res.data;
      if (returnCode === 200) setData(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (session) fetchSubscribe();
  }, [session]);

  const filteredData = data.filter(item =>
    search.trim() === ""
      ? true
      : item.channelName?.toLowerCase().includes(search.toLowerCase()) ||
        item.channelUserDisplayName?.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubscribe = async data => {
    if (data.channelUserGrade === 2) {
      setCancelData(data);
      setCancelModal(true);
      return;
    }
    if (data.channelUserGrade === 1) {
      try {
        const res = await api.post(
          "/channel/subscribe",
          {
            channelId: data.channelId,
            userId: session?.user.userId
          },
          {
            headers: {
              Authorization: `Bearer ${session?.user.accessToken}`
            }
          }
        );
        if (res.data.returnCode === 200) {
          useSnackbarStore
            .getState()
            .showSnackbar(`${data.channelName}채널,${data.channelUserDisplayName} 구독이 취소되었습니다.`);
          fetchSubscribe();
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <Stack sx={{ gap: "10px" }}>
      <Typography
        sx={{ ...theme.typography.variable.xlBold100, fontSize: isMobile ? "1rem" : "1.25rem", color: theme.palette.etc.text2 }}
      >
        구독
      </Typography>
      <Stack
        sx={{
          border: theme.presets.createBorder(),
          borderRadius: "10px",
          padding: isMobile ? "10px" : "30px",
          gap: isMobile ? "10px" : "20px",
          backgroundColor: theme.palette.background.default
        }}
      >
        <Stack sx={{ gap: "8px", position: "relative" }}>
          <ClickAwayListener onClickAway={() => setSearchModal(false)}>
            <Box sx={{ position: "relative" }}>
              <input
                className="input-base"
                type="text"
                placeholder="검색"
                style={{
                  width: "100%",
                  textIndent: "46px",
                  borderRadius: isMobile ? "10px" : "auto"
                }}
                value={search}
                onChange={e => setSearch(e.target.value)}
                readOnly={isMobile}
                onFocus={() => {
                  if (!isMobile) setSearchModal(true);
                }}
                onClick={() => {
                  if (isMobile) setSearchModal(true);
                }}
              />
              <Box
                component="span"
                sx={{
                  position: "absolute",
                  left: "20px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "18px",
                  height: "18px",
                  backgroundImage: 'url("/icon-search-gray.svg")',
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat"
                }}
              />
              {searchModal && (
                <MySubscriptionList
                  open={searchModal}
                  onClose={() => setSearchModal(false)}
                  search={search}
                  onChangeSearch={setSearch}
                  item={data}
                  onSelect={selected => {
                    setSearch(selected.channelName);
                    setSearchModal(false);
                  }}
                />
              )}
            </Box>
          </ClickAwayListener>
        </Stack>

        <Stack sx={{ gap: isMobile ? "0" : "10px" }}>
          {filteredData?.slice(0, DEFAULT_COUNT).map(item => (
            <Box
              key={item.subscribeId}
              sx={{
                ...theme.layouts.flexContainerBetween,
                padding: isMobile ? "10px" : "12px 10px",
                gap: "10px"
              }}
            >
              <Box
                sx={{
                  width: isMobile ? "30px" : "40px",
                  height: isMobile ? "30px" : "40px",
                  borderRadius: isMobile ? "10px" : "6px",
                  overflow: "hidden",
                  position: "relative",
                  flexShrink: 0
                }}
              >
                <Image
                  src={item.channelImage || "/img-channel-default.png"}
                  alt="채널 이미지"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <Stack sx={{ gap: isMobile ? "6px" : "10px" }}>
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultMedium100,
                      fontSize: isMobile ? "0.75rem" : "1rem",
                      color: theme.palette.etc.text4
                    }}
                  >
                    {item.channelUserDisplayName ? `${item.channelName}, ${item.channelUserDisplayName}` : item.channelName}
                  </Typography>
                  {item.channelUserGrade === 2 && (
                    <Image src="/icon-premium-badge.svg" alt="유표회원뱃지" width={14} height={14} />
                  )}
                  {!isMobile && item.cancelYn === "Y" && <CancelLabel />}
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Typography
                    sx={{
                      ...theme.typography.variable.smRegular100,
                      fontSize: isMobile ? "0.75rem" : "0.875rem",
                      color: theme.palette.etc.text8
                    }}
                  >
                    {item.channelUserGrade === 2 ? "유료구독" : "무료구독"}
                  </Typography>
                  {isMobile && item.cancelYn === "Y" && <CancelLabel />}
                </Box>
              </Stack>
              {item.cancelYn === "Y" ? (
                <Button
                  sx={{
                    bgcolor: theme.palette.etc.text8,
                    color: "#FFF",
                    marginLeft: "auto",
                    p: isMobile ? "10px 0" : "10px auto",
                    minWidth: isMobile ? "60px" : "81px",
                    maxWidth: isMobile ? "60px" : "81px",
                    width: isMobile ? "60px" : "81px",
                    height: isMobile ? "30px" : "32px",
                    ...theme.typography.variable.xsMedium100,
                    fontSize: isMobile ? "0.625rem" : "0.75rem",
                    borderRadius: "8px",
                    flexShrink: 0
                  }}
                  onClick={() => {
                    setEndDate(item.subscribeEndAt);
                    setEndModal(true);
                  }}
                >
                  종료예정일
                </Button>
              ) : (
                <Button
                  variant="default-dark"
                  sx={{
                    marginLeft: "auto",
                    p: isMobile ? "10px 0" : "10px 18px",
                    minWidth: isMobile ? "60px" : "81px",
                    maxWidth: isMobile ? "60px" : "81px",
                    width: isMobile ? "60px" : "81px",
                    height: isMobile ? "30px" : "32px",
                    ...theme.typography.variable.xsMedium100,
                    fontSize: isMobile ? "0.625rem" : "0.75rem",
                    borderRadius: "8px",
                    flexShrink: 0
                  }}
                  onClick={() => handleSubscribe(item)}
                >
                  구독취소
                </Button>
              )}
            </Box>
          ))}

          <Collapse in={moreList}>
            <Stack sx={{ gap: isMobile ? "0" : "10px" }}>
              {filteredData?.slice(DEFAULT_COUNT).map(item => (
                <Box
                  key={item.subscribeId}
                  sx={{
                    ...theme.layouts.flexContainerBetween,
                    padding: isMobile ? "10px" : "12px 10px",
                    gap: "10px"
                  }}
                >
                  <Box
                    sx={{
                      width: isMobile ? "30px" : "40px",
                      height: isMobile ? "30px" : "40px",
                      borderRadius: isMobile ? "10px" : "6px",
                      overflow: "hidden",
                      position: "relative",
                      flexShrink: 0
                    }}
                  >
                    <Image
                      src={item.channelImage || "/img-channel-default.png"}
                      alt="채널 이미지"
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </Box>

                  <Stack sx={{ gap: isMobile ? "6px" : "10px" }}>
                    <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                      <Typography
                        sx={{
                          ...theme.typography.variable.defaultMedium100,
                          fontSize: isMobile ? "0.75rem" : "1rem",
                          color: theme.palette.etc.text4
                        }}
                      >
                        {item.channelUserDisplayName ? `${item.channelName}, ${item.channelUserDisplayName}` : item.channelName}
                      </Typography>
                      {item.channelUserGrade === 2 && (
                        <Image src="/icon-premium-badge.svg" alt="유표회원뱃지" width={14} height={14} />
                      )}
                      {!isMobile && item.cancelYn === "Y" && <CancelLabel />}
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <Typography
                        sx={{
                          ...theme.typography.variable.smRegular100,
                          fontSize: isMobile ? "0.75rem" : "0.875rem",
                          color: theme.palette.etc.text8
                        }}
                      >
                        {item.channelUserGrade === 2 ? "유료구독" : "무료구독"}
                      </Typography>
                      {isMobile && item.cancelYn === "Y" && <CancelLabel />}
                    </Box>
                  </Stack>
                  {item.cancelYn === "Y" ? (
                    <Button
                      sx={{
                        bgcolor: theme.palette.etc.text8,
                        color: "#FFF",
                        marginLeft: "auto",
                        p: isMobile ? "10px 0" : "10px auto",
                        minWidth: isMobile ? "60px" : "81px",
                        maxWidth: isMobile ? "60px" : "81px",
                        width: isMobile ? "60px" : "81px",
                        height: isMobile ? "30px" : "32px",
                        ...theme.typography.variable.xsMedium100,
                        fontSize: isMobile ? "0.625rem" : "0.75rem",
                        borderRadius: "8px",
                        flexShrink: 0
                      }}
                      onClick={() => {
                        setEndDate(item.subscribeEndAt);
                        setEndModal(true);
                      }}
                    >
                      종료예정일
                    </Button>
                  ) : (
                    <Button
                      variant="default-dark"
                      sx={{
                        marginLeft: "auto",
                        p: isMobile ? "10px 0" : "10px 18px",
                        minWidth: isMobile ? "60px" : "81px",
                        maxWidth: isMobile ? "60px" : "81px",
                        width: isMobile ? "60px" : "81px",
                        height: isMobile ? "30px" : "32px",
                        ...theme.typography.variable.xsMedium100,
                        fontSize: isMobile ? "0.625rem" : "0.75rem",
                        borderRadius: "8px",
                        flexShrink: 0
                      }}
                      onClick={() => handleSubscribe(item)}
                    >
                      구독취소
                    </Button>
                  )}
                </Box>
              ))}
            </Stack>
          </Collapse>
        </Stack>

        {!moreList && filteredData?.length > DEFAULT_COUNT && (
          <Button
            variant="secondary"
            onClick={() => setMoreList(true)}
            sx={{
              minWidth: "auto",
              fontSize: isMobile ? "0.75rem" : "auto",
              "&:hover": {
                backgroundColor: theme.palette.brand.primary,
                color: "#fff"
              }
            }}
          >
            더보기
          </Button>
        )}
      </Stack>
      <CancelSubscriptionModal
        open={cancelModal}
        onclose={() => setCancelModal(false)}
        orderId={cancelData?.orderId}
        channelId={cancelData?.channelId}
        channelName={cancelData?.channelName}
        channelUserDisplayName={cancelData?.channelUserDisplayName}
      />
      <CancelAlertModal open={endModal} onClose={() => setEndModal(false)} endDate={endDate} />
    </Stack>
  );
}
