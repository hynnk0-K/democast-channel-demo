"use client";

import { useState } from "react";

import Image from "next/image";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Collapse,
  Dialog,
  DialogContent,
  Stack,
  Tab,
  Tabs,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { ChevronDown, ChevronUp } from "lucide-react";

import BenefitAccordion from "./BenefitAccordion";
import GiftIcon from "./GiftIcon";

// 상세정보 아코디언
const RED_VALUE_LABELS = ["이용조건", "환불조건 및 방법"];
const HIDE_ON_MOBILE_LABELS = ["유효기간", "이용조건"];
const COLUMN_LAYOUT_LABELS = ["환불조건 및 방법"];
const BLACK_VALUE_LABELS_MOBILE = ["발행자", "고객센터"];

const normalizeBlocks = raw => {
  if (!raw) return [];
  return raw
    .split(/\n\s*\n/)
    .map(b => b.trim())
    .filter(Boolean);
};

const renderTextWithLink = (text, theme) => {
  const urlRegex = /(https?:\/\/[^\s)]+)/g;
  return text.split(urlRegex).map((part, idx) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: theme.palette.etc.text8,
            textDecoration: "underline",
            wordBreak: "break-all"
          }}
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

const DetailAccordion = ({ title, content, rows, isLast = false }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const displayRows = rows ? rows.filter(r => !(isMobile && HIDE_ON_MOBILE_LABELS.includes(r.k))) : null;

  const getValueColor = rowKey => {
    if (!isMobile && RED_VALUE_LABELS.includes(rowKey)) {
      return "#FF0000";
    }
    if (isMobile && BLACK_VALUE_LABELS_MOBILE.includes(rowKey)) {
      return theme.palette.etc.textBlack;
    }
    return theme.palette.etc.text8;
  };

  return (
    <Accordion
      disableGutters
      elevation={0}
      sx={{
        bgcolor: "transparent",
        "&::before": { display: "none" },
        "&:last-of-type": { borderBottom: "none" }
      }}
    >
      <AccordionSummary
        expandIcon={<ChevronDown size={20} color={theme.palette.etc.textBlack} />}
        sx={{
          px: 0,
          py: isMobile ? "14px" : "16px",
          minHeight: isMobile ? "44px" : "48px",
          borderBottom: isLast ? "none" : theme.presets.createBorder(),
          "& .MuiAccordionSummary-content": { m: 0 },
          "&.Mui-expanded": { minHeight: isMobile ? "44px" : "48px" }
        }}
      >
        <Typography
          sx={{
            ...theme.typography.variable.defaultRegular100,
            fontSize: isMobile ? "13px" : "1rem",
            color: theme.palette.etc.text5
          }}
        >
          {title}
        </Typography>
      </AccordionSummary>

      <AccordionDetails
        sx={{
          px: 0,
          pt: 0,
          pb: "16px",

          ...(isMobile && {
            mt: "10px",
            p: "14px",
            borderRadius: "12px"
          })
        }}
      >
        <Box
          sx={{
            ...(isMobile
              ? { p: 0 }
              : {
                  borderRadius: "12px",
                  p: "16px"
                })
          }}
        >
          {displayRows ? (
            <Stack sx={{ gap: "10px" }}>
              {displayRows.map((row, idx) => {
                const isColumnLayout = isMobile && COLUMN_LAYOUT_LABELS.includes(row.k);

                return (
                  <Box
                    key={idx}
                    sx={{
                      display: isColumnLayout ? "flex" : "grid",
                      flexDirection: isColumnLayout ? "column" : undefined,
                      gridTemplateColumns: isColumnLayout ? undefined : isMobile ? "90px 1fr" : "110px 1fr",
                      columnGap: isColumnLayout ? undefined : "16px",
                      gap: isColumnLayout ? "8px" : undefined,
                      alignItems: "start",
                      py: "10px",
                      borderBottom: theme.presets.createBorder()
                    }}
                  >
                    <Typography
                      sx={{
                        ...theme.typography.variable.smRegular120,
                        color: theme.palette.etc.text8,
                        fontSize: isMobile ? "0.75rem" : "0.875rem",
                        lineHeight: 1.6
                      }}
                    >
                      {row.k}
                    </Typography>

                    <Typography
                      sx={{
                        ...theme.typography.variable.smRegular120,
                        color: getValueColor(row.k),
                        fontSize: isMobile ? "0.75rem" : "0.875rem",
                        lineHeight: 1.6,
                        whiteSpace: "pre-wrap",
                        wordBreak: "keep-all"
                      }}
                    >
                      {row.v}
                    </Typography>
                  </Box>
                );
              })}
            </Stack>
          ) : (
            <Stack sx={{ gap: "10px" }}>
              {normalizeBlocks(content).map((block, idx) => {
                const trimmed = block.trim();

                // 불릿 문단
                if (trimmed.startsWith("-") || trimmed.startsWith("•")) {
                  const lines = trimmed
                    .split("\n")
                    .map(l => l.trim())
                    .filter(Boolean);

                  return (
                    <Box component="ul" key={idx} sx={{ pl: "18px", m: 0 }}>
                      {lines.map((line, i) => (
                        <Typography
                          component="li"
                          key={i}
                          sx={{
                            ...theme.typography.variable.smRegular120,
                            color: theme.palette.etc.text8,
                            fontSize: isMobile ? "0.75rem" : "0.875rem",
                            lineHeight: 1.6,
                            mb: "4px"
                          }}
                        >
                          {line.replace(/^[-•]\s*/, "")}
                        </Typography>
                      ))}
                    </Box>
                  );
                }

                return (
                  <Typography
                    key={idx}
                    sx={{
                      ...theme.typography.variable.smRegular120,
                      color: theme.palette.etc.text8,
                      fontSize: isMobile ? "0.75rem" : "0.875rem",
                      lineHeight: 1.6,
                      whiteSpace: "pre-wrap",
                      wordBreak: "keep-all"
                    }}
                  >
                    {renderTextWithLink(block, theme)}
                  </Typography>
                );
              })}
            </Stack>
          )}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

const detailContentsWeb = {
  cancelPolicy: `데모캐스트 환불 조건

- 데모캐스트 상품은 결제일 기준 7일 이내 콘텐츠 이용 이력이 없는 경우, 청약철회가 가능하며 전액 환불됩니다.
- 데모캐스트 상품은 콘텐츠 이용이 개시된 경우 또는 구매 후 이용 가능한 날로부터 7일이 경과된 경우, 청약철회가 제한될 수 있습니다.
- 그룹 구독 상품의 경우, 그룹 회원(초대를 통해 구독한 사용자)의 이용 이력도 상품 이용 개시의 기준에 포함됩니다.

만약, 사용자(구매회원)가 판매회원에게 직접 환불을 요청한다면, 판매회원은 데모캐스트 채널 대시보드 판매관리 메뉴에서 구매 번호로 조회하여 직접 환불할 수 있습니다.`,

  transactionInfo: `1. 유효기간 정책 및 연장 방법

교환권 영수증 발행 안내
1. 교환권은 구매하실 때 현금 영수증이 발행되지 않으며, 선물 받으신 분께서 사용하신 대행업체 발행됩니다.
2. 모바일상품권의 경우 개인정보보호법에 따라 물품 수취 시점에 대해서의 방법으로 진행되므로 변경 수 없습니다.
토스페이먼츠 홈페이지(https://www.tosspayments.com)

물품 재고 불가 시 정책
물품교환권의 교환에 대해 해당 물품이 제공 불가하거나 제공에 필요한 통상적인 기간이 지체되는 경우에는 해당 교환권과 동일한 금액적 가치의 교환이 불가능할 수 있습니다. 다른 교환상품으로 교환이 불가능한 경우에는 구매자에게 취소/환불할 수 있습니다.`,

  purchaseNotice: `• 미성년자가 법정대리인의 동의 없이 상품 거래 계약을 체결하는 경우, 미성년자 본인 또는 법정대리인이 그 계약을 취소할 수 있습니다.
• 초대를 통한 구독 이용은 초대자 설정 범위 내에서만 이용할 수 있습니다.
• 청약철회 등 환불 정책은 상품 상세설명 페이지 내 "청약철회등 환불 안내"를 참조해 주시기 바랍니다.`
};

const detailContentsMobile = {
  cancelPolicy: `데모캐스트 환불 조건

- 데모캐스트 상품은 결제일 기준 7일 이내 콘텐츠 이용 이력이 없는 경우, 청약철회가 가능하며 전액 환불됩니다.
- 데모캐스트 상품은 콘텐츠 이용이 개시된 경우 또는 구매 후 이용 가능한 날로부터 7일이 경과된 경우, 청약철회가 제한될 수 있습니다.
- 그룹 구독 상품의 경우, 그룹 회원(초대를 통해 구독한 사용자)의 이용 이력도 상품 이용 게시의 기준에 포함됩니다.

만약, 사용자(구매회원)가 판매회원에게 직접 환불을 요청한다면, 판매회원은 데모캐스트 채널 대시보드 판매관리 메뉴에서 구매 번호로 조회하여 직접 환불할 수 있습니다.

데모캐스트 판매회원과 구매회원 간의 상품 거래를 위한 통신판매중개시스템의 운영 및 관리 책임만을 부담합니다.

콘텐츠의 내용, 상품의 거래와 관련하여 발생한 문제는 데모캐스트 채널 하단 푸터에 노출된 판매회원의 연락처로 직접 문의하도록 가이드 하고 있으며, 판매회원과 구매회원 간 합의한 바에 따라 해결함을 원칙으로 합니다.

따라서, 환불 역시 판매회원이 직접 해야 합니다.

환불 요청이 들어온 사용자(구매회원)의 상품의 구매 번호를 확인하여 조회한 후 환불하기 버튼을 누르면, 예상 환불 금액, 환불 가능 금액 등이 안내됩니다.

해당 내역을 참고로 환불 금액과 사유를 입력한 후 환불하기 버튼을 눌러 직접 환불 처리를 할 수 있습니다.

단건 콘텐츠 상품의 경우 부분 환불이 불가하며 전액 환불만 가능하므로 주의하세요.

판매회원이 직접 처리한 환불은 취소할 수 없기에 사용자와의 충분한 합의와 모든 내역을 확인하세요.`,

  transactionInfo: `1. 유효기간 정책 및 연장 방법

교환권 영수증 발행 안내
1. 교환권은 구매하실 때 현금 영수증이 발행되지 않으며, 선물 받으신 분께서 사용하신 대행업체 발행됩니다.
2. 거래명세서(또는 거래확인서)의 발급은 결제 수단에 따라 아래의 방법으로 진행할 수 있습니다.
토스페이먼츠 홈페이지(https://www.tosspayments.com)

물품 재고 불가 시 정책
물품교환권 교환권에 대해 해당 물품의 재공이 불가능하거나 제공에 필요한 통상적인 기간이 지체되는 경우에는 해당 교환권과 동일한 금전적 가치의 교환권으로 변경할 수 있으며, 다른 교환권으로 교환이 불가능한 경우에는 구매자 전액을 취소/환불할 수 있습니다.`,

  purchaseNotice: `• 미성년자가 법정대리인의 동의 없이 상품 거래 계약을 체결하는 경우, 미성년자 본인 또는 법정대리인이 그 계약을 취소할 수 있습니다.
• 초대를 통한 구독의 변경 및 해지는 초대자가 관리 페이지에 이용권자는 초대자가 설정한 범위 내에서만 구독 이용이 가능합니다. 단, 초대를 통해 구독 중인 이용자는 스스로 초대 수락을 철회하고 구독 이용을 해지할 수 있습니다.
• 청약철회등 환불 관련 정책은 상품 상세설명 페이지 내 "청약철회등 환불 안내"를 참조해 주시기 바랍니다.`
};

const GiftDetailModal = ({ open, onClose, gift, onUse }) => {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const productInfoRowsWeb = [
    { k: "발행자", v: gift?.channelUserDisplayName || "필명" },

    {
      k: "유효기간",
      v: `${gift?.subscribeEndAt ? dayjs(gift.subscribeEndAt).format("YYYY.MM.DD") : "2025.00.00"} (구매일로부터 30일)`
    },

    {
      k: "이용조건",
      v: "유효기간 연장은 불가하며, 최초유효기간 만료 후에는 결제금액의 90%환불이 가능합니다."
    },

    {
      k: "환불조건 및 방법",
      v:
        "구매자취소(청약철회) 가능 기간까지는 구매자가 취소를 요청할 수 있으며 실제 결제 금액의 100%가 구매자에게 결제 취소 / 환불 됩니다.\n" +
        "이후에는 수신자가 상품을 선택할 수 있으나, 실제 결제 금액의 90%가 수신자에게 현금 수령이 환불됩니다.\n" +
        "(구매자와 수신자가 동일이거나 동일자의 연결자 선택 및 수신자 선택에 따라 실제 결제 금액의 90%를 현금으로 환불 받을 수 있습니다.)\n" +
        "선물취소, 환불은 선물함에서 직접 할 수 있습니다."
    },

    { k: "고객센터", v: "0000-0000" }
  ];

  const productInfoRowsMobile = [
    { k: "발행자", v: gift?.channelUserDisplayName || "필명" },

    {
      k: "환불조건 및 방법",
      v:
        "구매(선물) 후 7일 이내에는 구매자가 취소를 요청할 수 있으며, 실제 결제 금액 100% 전액이 취소 / 환불 됩니다.\n" +
        "선물 가능 여부와 진행 상황은 선물함에서 직접 확인하거나 고객센터를 통해 안내받으실 수 있습니다."
    },

    { k: "고객센터", v: "00-0000-0000" }
  ];

  const [activeTab, setActiveTab] = useState(0);
  const [benefitOpen, setBenefitOpen] = useState(false);

  if (!gift) return null;

  const benefits =
    typeof gift.description === "string"
      ? gift.description.split("\n").filter(Boolean)
      : Array.isArray(gift.description)
        ? gift.description
        : [];

  const formatPrice = price => price?.toLocaleString() || 0;

  const getSubscriptionLabel = type => {
    switch (type) {
      case "MONTHLY":
        return "월간 정기 구독";
      case "ONE_TIME":
        return "한 달 구독";
      default:
        return "한 달 구독";
    }
  };

  // const productInfoRows = isMobile ? productInfoRowsMobile : productInfoRowsWeb;
  const productInfoRows = isMobile ? productInfoRowsMobile : productInfoRowsMobile;
  // const detailContents = isMobile ? detailContentsMobile : detailContentsWeb;
  const detailContents = isMobile ? detailContentsMobile : detailContentsMobile;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          // 데스크탑: 중앙
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "20px",
          padding: "30px 20px",
          width: "600px",
          maxWidth: "600px",
          margin: 0,

          // 모바일
          [theme.breakpoints.down("md")]: {
            top: "auto",
            bottom: 10,
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)",
            width: "calc(100% - 20px)",
            maxWidth: "calc(100% - 20px)",
            maxHeight: "640px",
            borderRadius: "20px",
            padding: "20px 20px",
            overflowY: "auto",
            // 스크롤바 숨기기
            "&::-webkit-scrollbar": {
              display: "none"
            },
            scrollbarWidth: "stable",
            msOverflowStyle: "none"
          }
        }
      }}
    >
      <DialogContent sx={{ padding: 0 }}>
        {/* 헤더 */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", mb: "24px" }}>
          <Box
            sx={{
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              backgroundColor: theme.palette.gray.G14,
              overflow: "hidden"
            }}
          >
            {/* {gift.userImagePath && ( */}
            <Image
              src={gift.userImagePath || "/img-channel-default.png"}
              alt="프로필"
              width={isMobile ? 30 : 40}
              height={isMobile ? 30 : 40}
              style={{ objectFit: "cover" }}
            />
            {/* )} */}
          </Box>
          <Typography
            sx={{
              ...theme.typography.variable.xlBold100,
              fontSize: isMobile ? "1rem" : "1.25rem",
              color: theme.palette.etc.textBlack
            }}
          >
            {gift.userDisplayName || "필명"}님의 선물
          </Typography>
        </Box>

        {/* 선물 정보 카드 */}
        <Box
          sx={{
            border: `1px solid ${theme.palette.gray.G16}`,
            borderRadius: "10px",
            padding: "20px",
            backgroundColor: theme.palette.gray.G12,
            mb: "10px"
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "center",
              justifyContent: "space-between",
              gap: isMobile ? "10px" : "auto",
              bgcolor: theme.palette.etc.textWhite,
              p: "20px",
              borderRadius: "16px",
              border: theme.presets.createBorder()
            }}
          >
            <Box sx={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <GiftIcon size={isMobile ? "small" : "large"} />
              <Stack sx={{ flex: 1, gap: "8px" }}>
                <Typography
                  sx={{
                    ...theme.typography.variable.lgMedium100,
                    fontSize: isMobile ? "15px" : "1.125rem",
                    color: theme.palette.etc.textBlack
                  }}
                >
                  {getSubscriptionLabel(gift.subscriptionType)}
                </Typography>
                <Typography sx={{ ...theme.typography.variable.xlBold100, color: theme.palette.etc.textBlack }}>
                  {formatPrice(gift.discountPrice || gift.originalPrice)}원
                  <span style={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text5 }}>
                    /{gift.subscriptionType === "MONTHLY" ? "1개월" : "1회"}
                  </span>
                </Typography>
              </Stack>
            </Box>
            <BenefitAccordion benefits={benefits} width={isMobile ? "100%" : "220px"} />
          </Box>
        </Box>

        {/* 탭 */}
        <Tabs
          value={activeTab}
          onChange={(e, v) => setActiveTab(v)}
          sx={{
            borderBottom: theme.presets.createBorder(),
            mb: isMobile ? "16px" : "20px",
            minHeight: isMobile ? "40px" : "48px",
            display: "flex",
            overflowX: "auto",
            "& .MuiTab-root": {
              ...theme.typography.variable.defaultMedium100,
              fontSize: isMobile ? "13px" : "1rem",
              color: theme.palette.etc.textBlack,
              justifyContent: isMobile ? "flex-start" : "center",
              minWidth: isMobile ? "50%" : "0px",
              minHeight: isMobile ? "36px" : "48px",
              flex: isMobile ? "0 0 auto" : 1,
              padding: isMobile ? "12px 6rem 12px 0" : "12px 16px"
            },
            "& .Mui-selected": {
              ...theme.typography.variable.defaultBold100,
              color: theme.palette.etc.textBlack,
              fontSize: isMobile ? "13px" : "1rem"
            },
            "& .MuiTabs-indicator": {
              backgroundColor: theme.palette.brand.primary
            }
          }}
        >
          <Tab label="선물정보" />
          <Tab label="상세정보" />
        </Tabs>

        {/* 선물정보 탭 */}
        {activeTab === 0 && (
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              padding: "20px",
              margin: 0,
              bgcolor: isMobile ? theme.palette.gray.G12 : "transparent",
              borderRadius: "10px"
            }}
          >
            <Box component="li" sx={{ display: "flex", py: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8, width: "147px" }}>
                {isMobile ? "유효기간" : "• 유효기간"}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100 }}>
                {gift.subscribeEndAt ? dayjs(gift.subscribeEndAt).format("YYYY년 MM월 DD일") : "2026년 00월 00일"}
              </Typography>
            </Box>
            <Box component="li" sx={{ display: "flex", py: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8, width: "147px" }}>
                {isMobile ? "선물주문일" : "• 선물주문일"}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100 }}>
                {gift.orderAt ? dayjs(gift.orderAt).format("YYYY년 MM월 DD일") : "2026년 00월 00일"}
              </Typography>
            </Box>
            <Box component="li" sx={{ display: "flex", py: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8, width: "147px" }}>
                {isMobile ? "선물상태" : "• 선물상태"}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100 }}>
                {gift.useYn === "Y" ? "사용완료" : "'선물함' 보관중"}
              </Typography>
            </Box>
            <Box component="li" sx={{ display: "flex", py: "8px" }}>
              <Typography sx={{ ...theme.typography.variable.smRegular100, color: theme.palette.etc.text8, width: "147px" }}>
                {isMobile ? "고객센터" : "• 고객센터"}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100 }}>0000-0000</Typography>
            </Box>
          </Box>
        )}

        {/* 상세정보 탭 */}
        {activeTab === 1 && (
          <Stack
            sx={{
              gap: "0",
              p: isMobile ? "10px 20px" : "20px",
              bgcolor: isMobile ? theme.palette.gray.G12 : "transparent",
              borderRadius: "10px"
            }}
          >
            <DetailAccordion title="상품 고시정보" rows={productInfoRows} />
            <DetailAccordion title="취소/환불 정책 및 방법" content={detailContents.cancelPolicy} />
            <DetailAccordion title="거래 조건에 관한 정보" content={detailContents.transactionInfo} />
            <DetailAccordion title="구매시 주의사항" content={detailContents.purchaseNotice} isLast />
          </Stack>
        )}

        {/* 버튼 영역 */}
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", mt: "24px" }}>
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              height: isMobile ? "40px" : "50px",
              border: `1px solid ${theme.palette.border.line4}`,
              borderRadius: isMobile ? "10px" : "8px",
              color: theme.palette.border.line4,
              ...theme.typography.variable.defaultBold100,
              fontSize: isMobile ? "0.75rem" : "1rem"
            }}
          >
            취소
          </Button>
          <Button
            variant="contained"
            onClick={() => onUse(gift)}
            disabled={gift.useYn === "Y"}
            sx={{
              height: isMobile ? "40px" : "50px",
              backgroundColor: theme.palette.brand.primary,
              borderRadius: isMobile ? "10px" : "8px",
              color: "#fff",
              ...theme.typography.variable.defaultBold100,
              fontSize: isMobile ? "0.75rem" : "1rem",
              "&:hover": { backgroundColor: theme.palette.brand.primary },
              "&:disabled": { backgroundColor: theme.palette.gray.G20 }
            }}
          >
            사용하기
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default GiftDetailModal;
