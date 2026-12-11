"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import Image from "next/image";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Fade,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { ChevronDown, X } from "lucide-react";
import { useSession } from "next-auth/react";

import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import { SellerInfoModal } from "../../payment/agree/_components";
import CancelAlertModal from "./CancelAlertModal";

const cancelTypeList = [
  { value: "DEPTH", label: "제공되는 콘텐츠의 깊이, 신뢰성, 분석력이 기대 수준보다 낮습니다." },
  { value: "NOT_MATCH", label: "내가 원하는 분야나 전략과 잘 맞지 않습니다." },
  { value: "NOT_FREQUENT", label: "콘텐츠가 자주 올라오지 않거나, 예고된 일정대로 업데이트 되지 않습니다." },
  { value: "NOT_WORTH", label: "콘텐츠의 양이나 질이 구독료에 비해 충분하지 않습니다." },
  { value: "NO_RESPONSE", label: "질문, 의견, 피드백에 대한 작가의 응답이 느리거나 부족합니다." },
  { value: "OTHER", label: "기타(직접입력)" }
];

export default function CancelSubscriptionModal({
  open,
  onclose,
  orderId,
  channelId,
  channelName: propChannelName,
  channelUserDisplayName: propDisplayName
}) {
  const theme = useTheme();
  const { data: session } = useSession();
  const [stage, setStage] = useState(1);
  const [checked, setChecked] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const [data, setData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  // const [wrapHeight, setWrapHeight] = useState(0);
  const [wrapHeight, setWrapHeight] = useState("auto");

  const [sellerData, setSellerData] = useState();
  const [sellerInfoModal, setSellerInfoModal] = useState(false);

  const displayChannelName = data?.channelName || propChannelName || "";
  const displayUserName = data?.channelUserDisplayName || propDisplayName || "";

  const isMobile = useIsMobile();

  const fetchOrder = async () => {
    if (!orderId) return;
    try {
      const res = await api.get(`/my/order/${orderId}`, {
        headers: {
          Authorization: `Bearer ${session?.user.accessToken}`
        }
      });
      const { data, returnCode } = res.data;
      if (returnCode === 200) setData(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (!open) {
      setStage(1);
      setChecked("");
      setOtherReason("");
      setData(null);
      setWrapHeight("auto");
      return;
    }

    if (orderId) {
      fetchOrder();
    }
  }, [open, orderId]);

  useLayoutEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      const nextHeight = stage === 1 ? stage1Ref.current?.offsetHeight : stage2Ref.current?.offsetHeight;

      if (nextHeight) {
        setWrapHeight(nextHeight);
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [stage, data, checked, otherReason, open]);

  const handleCancelConfirm = async () => {
    let reason = "";

    if (checked === "OTHER") {
      reason = otherReason.trim();
    } else {
      const selected = cancelTypeList.find(c => c.value === checked);
      reason = selected?.label ?? "";
    }

    if (!reason) {
      useSnackbarStore.getState().showSnackbar("해지사유를 선택해주세요.");
      return;
    }

    try {
      const res = await api.post(
        "/order/cancel",
        { orderId, cancelReason: reason },
        {
          headers: {
            Authorization: `Bearer ${session?.user.accessToken}`
          }
        }
      );

      if (res?.data.returnCode === 200) {
        onclose();
        fetchOrder();
        setModalOpen(true);
      }
    } catch (e) {
      // console.error("해지 요청 실패", e);
    }
  };

  const fetchSellerInfo = async () => {
    try {
      const res = await api.get(`/product/seller-info?channelId=${channelId}`, {
        headers: { Authorization: `Bearer ${session?.user.accessToken}` }
      });
      if (res?.data.returnCode === 200) {
        setSellerData(res?.data.data);
      }
    } catch (err) {
      // console.error("판매자 정보 조회 실패", err);
    }
  };
  useEffect(() => {
    if (!open || !channelId) return;
    fetchSellerInfo();
  }, [open, channelId]);

  return (
    <>
      <Dialog
        open={open}
        onClose={onclose}
        maxWidth={false}
        fullWidth={false}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "12px",
            width: "100%",
            maxWidth: "600px",
            maxHeight: "800px",
            ...theme.layouts.flexColumn,
            padding: "30px 20px",
            overflow: "visible",
            zIndex: 60,

            ...(isMobile && {
              padding: 0,
              margin: 0,
              top: "auto",
              bottom: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "calc(100% - 20px)",
              maxWidth: "600px",
              maxHeight: "640px",
              overflow: "hidden"
            })
          }
        }}
      >
        <DialogTitle
          sx={{
            ...theme.layouts.flexContainerBetween,
            borderBottom: theme.presets.createBorder(isMobile ? "#ddd" : theme.palette.etc.text7),
            padding: "0 0 12px 0",

            ...(isMobile && {
              padding: "12px 20px"
            })
          }}
        >
          <Typography
            sx={{
              ...theme.typography.variable.lgBold100,
              color: theme.palette.etc.text5,
              fontSize: isMobile ? "15px" : undefined
            }}
          >
            구독관리
          </Typography>
          <X strokeWidth={1.5} size={20} onClick={onclose} color={theme.palette.etc.text6} />
        </DialogTitle>
        <DialogContent
          sx={{
            marginTop: "20px",
            padding: 0,
            position: "relative",

            ...(isMobile && {
              padding: "20px"
            })
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              overflow: "hidden",
              minHeight: "200px",
              height: wrapHeight === "auto" ? "auto" : wrapHeight,
              transition: "height 0.25s ease"
            }}
          >
            <Fade in={stage === 1} timeout={200} unmountOnExit>
              <Stack
                ref={stage1Ref}
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  gap: isMobile ? "20px" : "44px",
                  paddingBottom: isMobile ? "0px" : "30px"
                }}
              >
                <Stack sx={{ gap: isMobile ? "10px" : "20px" }}>
                  <Typography
                    sx={{
                      ...theme.typography.variable.xxxlBold100,
                      textAlign: "center",
                      height: isMobile ? "22px" : "35px",
                      display: "flex",
                      justifyContent: "center",
                      ...(isMobile && { fontSize: "16px" })
                    }}
                  >
                    {session?.user.displayName}님, 잠시만 기다려주세요!
                  </Typography>
                  <Typography
                    sx={{
                      ...theme.typography.variable.xl2Medium120,
                      textAlign: "center",
                      ...(isMobile && { fontSize: "13px" })
                    }}
                  >
                    지금은 잠깐의 고민일 수 있지만,
                    <br />이 연결은 쉽게 다시 오지 않을지도 모릅니다.
                  </Typography>
                  <Typography
                    sx={{
                      ...theme.typography.variable.xlRegular100,
                      color: theme.palette.etc.text8,
                      textDecoration: "underline",
                      textAlign: "center",
                      ...(isMobile && { fontSize: "13px" })
                    }}
                  >
                    현재 이용 기간 :{" "}
                    {`${dayjs(data?.subscribeStartAt).format("YYYY.MM.DD")}~${dayjs(data?.subscribeEndAt).format("YYYY.MM.DD")}`}
                  </Typography>
                </Stack>
                <Image
                  src="/icon-cancel-subscription.svg"
                  alt="사람 이미지"
                  width={isMobile ? 120 : 168}
                  height={isMobile ? 98 : 136}
                  style={{ margin: "auto" }}
                  priority
                />
                <Typography
                  sx={{
                    ...theme.typography.variable.lgBold100,
                    fontSize: isMobile ? "14px" : "auto",
                    lineHeight: isMobile ? "130%" : "auto",
                    mt: isMobile ? "10px" : 0,
                    textAlign: "center"
                  }}
                >
                  {`${displayChannelName}, ${displayUserName}`}
                  채널은 <br />
                  여전히 당신의 여정에 함께하고 싶습니다.
                </Typography>
              </Stack>
            </Fade>

            <Fade in={stage === 2} timeout={200} unmountOnExit>
              <Stack
                ref={stage2Ref}
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  backgroundColor: theme.palette.gray.G12,
                  padding: "20px",
                  borderRadius: "16px",
                  gap: isMobile ? "0" : "20px"
                }}
              >
                <Stack
                  sx={{
                    gap: isMobile ? "6px" : "22px",
                    marginBottom: isMobile ? "10px" : "22px"
                  }}
                >
                  <Typography
                    sx={{
                      ...theme.typography.variable.xxxlBold100,
                      textAlign: "center",
                      ...(isMobile && { fontSize: "16px" })
                    }}
                  >
                    정기 결제를 해지하시겠습니까?
                  </Typography>
                  <Box
                    sx={{
                      ...theme.layouts.flexColumn,
                      alignItems: "center",
                      ...(isMobile && { flexDirection: "row", justifyContent: "center", gap: "10px" })
                    }}
                  >
                    <Typography
                      sx={{
                        ...theme.typography.variable.xlMedium180,
                        textAlign: "center",
                        ...(isMobile && { fontSize: "14px" })
                      }}
                    >
                      종료예정일
                    </Typography>
                    <span
                      style={{
                        ...theme.typography.variable.xxxxlBold150,
                        color: theme.palette.brand.primary,
                        fontSize: isMobile ? "14px" : "30px"
                      }}
                    >
                      {dayjs(data?.subscribeEndAt).format("YYYY.MM.DD")}
                    </span>
                  </Box>
                </Stack>
                <Stack
                  sx={{
                    boxShadow: "0px 0px 10px 0px #0000001A",
                    borderRadius: "16px",
                    gap: "20px",
                    padding: "20px",
                    backgroundColor: theme.palette.background.paper,
                    ...(isMobile && { padding: "10px", gap: "10px" })
                  }}
                >
                  <Typography
                    sx={{
                      ...theme.typography.variable.defaultSemiBold100,
                      borderBottom: theme.presets.createBorder(),
                      paddingBottom: "8px",
                      paddingTop: "8px",
                      ...(isMobile && { paddingBottom: "10px", paddingTop: "10px" })
                    }}
                  >
                    해지 사유
                  </Typography>
                  <Stack sx={{ gap: isMobile ? 0 : "30px" }}>
                    {cancelTypeList.map(option => {
                      const isOther = option.value === "OTHER";

                      return (
                        <Box
                          key={option.value}
                          sx={{
                            ...theme.layouts.flexAlignCenter,
                            gap: "12px",
                            ...(isMobile && { padding: "6px 10px" })
                          }}
                        >
                          <Checkbox
                            icon={
                              <Box
                                sx={{
                                  width: "18px",
                                  height: "18px",
                                  border: theme.presets.createBorder("#C5C5C5"),
                                  borderRadius: "50%"
                                }}
                              />
                            }
                            checkedIcon={
                              <Box
                                sx={{
                                  width: "18px",
                                  height: "18px",
                                  backgroundColor: theme.palette.brand.primary,
                                  borderRadius: "50%",
                                  position: "relative",
                                  ...theme.layouts.flexContainerCenter,
                                  "&::before": {
                                    content: '""',
                                    width: "8px",
                                    height: "8px",
                                    backgroundColor: "#ffffff",
                                    borderRadius: "50%",
                                    position: "absolute"
                                  }
                                }}
                              />
                            }
                            checked={checked === option.value}
                            onChange={() => setChecked(option.value)}
                            sx={{ padding: 0, marginTop: "2px" }}
                          />

                          <Stack sx={{ flexGrow: 1, gap: "8px" }}>
                            {!isOther && (
                              <Typography
                                sx={{
                                  ...theme.typography.variable.defaultMedium120,
                                  ...(isMobile && { fontSize: "12px" })
                                }}
                              >
                                {option.label}
                              </Typography>
                            )}

                            {isOther && (
                              <textarea
                                className="textarea-base"
                                placeholder="기타(직접입력)"
                                disabled={checked !== "OTHER"}
                                value={otherReason}
                                onChange={e => setOtherReason(e.target.value)}
                                style={{
                                  height: isMobile && checked === "OTHER" ? "60px" : isMobile ? "30px" : "40px",
                                  padding: isMobile ? "4px 10px" : "8px 10px",
                                  resize: "none",
                                  borderRadius: "4px",
                                  outline: "none",
                                  width: "100%",
                                  background: "#EEEEEE80",
                                  overflow: checked !== "OTHER" ? "hidden" : "auto"
                                }}
                              />
                            )}
                          </Stack>
                        </Box>
                      );
                    })}
                  </Stack>
                </Stack>
              </Stack>
            </Fade>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              marginTop: isMobile ? "20px" : "40px",
              height: isMobile ? "40px" : "50px"
            }}
          >
            <Button
              variant="outlined"
              sx={{
                border: theme.presets.createBorder(theme.palette.border.line4),
                fontSize: isMobile ? "0.75rem" : "1rem",
                borderRadius: "8px"
              }}
              onClick={() => {
                if (stage === 1) {
                  setStage(2);
                  return;
                }
                if (stage === 2) {
                  handleCancelConfirm();
                  return;
                }
              }}
            >
              해지하기
            </Button>
            <Button variant="default" onClick={onclose} sx={{ borderRadius: "8px", fontSize: isMobile ? "0.75rem" : "1rem" }}>
              유지하기
            </Button>
          </Box>

          <Box sx={{ marginTop: isMobile ? "10px" : "30px" }}>
            <Fade in={stage === 1} timeout={200} unmountOnExit>
              <Stack spacing="10px" borderRadius={"10px"} p={"10px 20px"} sx={{ backgroundColor: theme.palette.gray.G12 }}>
                {/* 판매자 정보 */}
                <Accordion
                  disableGutters
                  elevation={0}
                  defaultExpanded={false}
                  sx={{
                    "&::before": { display: "none" },
                    bgcolor: "transparent",
                    width: "100%"
                  }}
                >
                  <AccordionSummary
                    sx={{
                      ...theme.typography.variable.defaultSemiBold100,
                      border: "none",
                      minHeight: "auto",
                      margin: 0,
                      padding: "6px 0",
                      borderRadius: "10px",
                      "& .MuiAccordionSummary-content": {
                        margin: 0,
                        padding: 0,
                        minHeight: "auto"
                      },
                      boxSizing: "border-box",
                      ...(isMobile && {
                        fontSize: "0.75rem"
                      })
                    }}
                    expandIcon={<ChevronDown strokeWidth={1.5} size={24} />}
                  >
                    판매자 정보
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      padding: "0 0 14.5px 0 !important",
                      whiteSpace: "pre-line",
                      marginTop: "10px",
                      ...theme.layouts.flexColumn,
                      gap: "18px",
                      "& .footer-policy": {
                        ...theme.typography.variable.smRegular150,
                        color: theme.palette.etc.text8,
                        ...(isMobile && { fontSize: "10px" })
                      },
                      ...(isMobile && { marginTop: 0 })
                    }}
                  >
                    <Typography className="footer-policy">상호명 (주)회사명 ㅣ 대표자 홍길동</Typography>
                  </AccordionDetails>
                </Accordion>
                <Divider />
                {/* 데모캐스트TV 사업자 정보 */}
                <Accordion
                  disableGutters
                  elevation={0}
                  defaultExpanded={false}
                  sx={{
                    "&::before": { display: "none" },
                    bgcolor: "transparent",
                    width: "100%"
                  }}
                >
                  <AccordionSummary
                    sx={{
                      ...theme.typography.variable.defaultSemiBold100,
                      border: "none",
                      minHeight: "auto",
                      margin: 0,
                      padding: "6px 0",
                      borderRadius: "10px",
                      "& .MuiAccordionSummary-content": {
                        margin: 0,
                        padding: 0,
                        minHeight: "auto"
                      },
                      boxSizing: "border-box",
                      ...(isMobile && { fontSize: "0.75rem" })
                    }}
                    expandIcon={<ChevronDown strokeWidth={1.5} size={24} />}
                  >
                    데모캐스트TV 사업자 정보
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      padding: "0 0 10px 0 !important",
                      whiteSpace: "pre-line",
                      marginTop: "10px",
                      ...theme.layouts.flexColumn,
                      gap: "18px",
                      "& .footer-policy": {
                        ...theme.typography.variable.smRegular150,
                        color: theme.palette.etc.text8,
                        ...(isMobile && { fontSize: "10px" })
                      },
                      ...(isMobile && { marginTop: 0 })
                    }}
                  >
                    <Typography className="footer-policy">
                      ㈜데모미디어티브이는 통신판매중개시스템의 제공자로서 통신판매의 당
                      <br />
                      사자가 아닙니다.
                      <br />
                      콘텐츠판매, 환불 등과 관련한 의무와 책임은 판매자에게 있습니다.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            </Fade>
            <Fade in={stage === 2} timeout={200} unmountOnExit>
              <Stack
                sx={{
                  padding: "7px 10px",
                  whiteSpace: "pre-line",
                  ...theme.typography.variable.smRegular150,
                  color: theme.palette.etc.text8,
                  "& .bullet-body": {
                    display: "flex",
                    gap: "4px",
                    paddingLeft: "4px",
                    ...(isMobile && { fontSize: "12px" })
                  }
                }}
              >
                <div className="bullet-body">
                  <span>•</span>
                  <span>다음 결제 예정일부터 결제되지 않도록 처리되며 위 종료 예정일까지는 콘텐츠 이용이 가능합니다.</span>
                </div>
                <div className="bullet-body">
                  <span>•</span>
                  <span>종료 예정일 이후 구독은 자동 해지되며 그룹 상품의 경우 그룹 회원의 구독도 자동 해지 처리됩니다.</span>
                </div>
                <div className="bullet-body">
                  <span>•</span>
                  <span>
                    청약철회등 및 결제 취소/환불 관련 자세한 사항은 이용 중이신 데모캐스트 Prime 채널 하단 푸터에 노출된 판매자의
                    연락처로 문의해주시기 바랍니다.{" "}
                    <span
                      style={{ cursor: "pointer", textDecoration: "underline", color: theme.palette.etc.textBlack }}
                      onClick={() => setSellerInfoModal(true)}
                    >
                      채널 정보보기
                    </span>
                  </span>
                </div>
              </Stack>
            </Fade>
          </Box>
        </DialogContent>
      </Dialog>
      <CancelAlertModal open={modalOpen} onClose={setModalOpen} />
      <SellerInfoModal open={sellerInfoModal} onClose={() => setSellerInfoModal(false)} sellerItem={sellerData} />
    </>
  );
}
