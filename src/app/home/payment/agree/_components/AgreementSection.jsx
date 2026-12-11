"use client";

import { useState } from "react";

import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Stack, Typography, useTheme } from "@mui/material";

import SellerInfoModal from "@/components/common/SellerInfoModal";

import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { Check, ChevronDown, ChevronRight } from "lucide-react";

import CancellationPolicyModal from "./CancellationPolicyModal";
import SellerPrivacyModal from "./SellerPrivacyModal";

// productType에 따른 라벨 매핑
const productTypeLabel = {
  INDIVIDUAL: "Standard • 개인",
  CORPORATION: "Standard • 법인",
  UNIVERSITY: "University • 대학생"
};

// subscriptionType에 따른 라벨 매핑
const subscriptionTypeLabel = {
  MONTHLY: "월 정기 결제",
  ONE_TIME: "일시불 결제"
};

export default function AgreementSection({ item, sellerItem, checks, setChecks }) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const [sellerInfo, setSellerInfo] = useState(false);
  const [cancellationPolicy, setCancellationPolicy] = useState(false);
  const [sellerPrivacy, setSellerPrivacy] = useState(false);

  const toggleAll = () => {
    const next = !checks.all;
    setChecks({
      all: next,
      items: Object.fromEntries(Object.keys(checks.items).map(key => [key, next]))
    });
  };

  const toggleItem = key => {
    const nextValue = !checks.items[key];
    const nextItems = {
      ...checks.items,
      [key]: nextValue
    };

    const isAllChecked = Object.values(nextItems).every(v => v === true);

    setChecks({
      all: isAllChecked,
      items: nextItems
    });
  };

  const itemsList = [
    { key: "item1", label: "구매 조건 확인 및 동의" },
    { key: "item2", label: "청약철회등 환불 안내 동의(필수)", hasDetail: true, onclick: () => setCancellationPolicy(true) },
    { key: "item3", label: "판매자 개인정보 제공 동의(필수)", hasDetail: true, onclick: () => setSellerPrivacy(true) },
    { key: "item4", label: "하단 유의사항 확인 및 동의(필수)" },
    { key: "item5", label: "채널의 마케팅 알림 수신 동의(선택)" }
  ];

  // 일시불인 경우 "다음 결제금액" 표시 여부
  const isMonthly = item?.subscriptionType === "MONTHLY";

  return (
    <Stack
      sx={{
        gap: "20px",
        marginTop: "10px",
        overflowY: "auto",

        paddingBottom: isMobile ? "20px" : "30px",
        scrollbarGutter: "stable",
        WebkitOverflowScrolling: "touch",
        [theme.breakpoints.down("md")]: {
          marginTop: 0,
          maxHeight: "400px"
        }
      }}
    >
      <Stack sx={{ gap: "10px", borderBottom: theme.presets.createBorder(), paddingBottom: "24px" }}>
        <Box sx={{ ...theme.layouts.flexContainerBetween }}>
          <Typography
            sx={{
              ...theme.typography.variable.defaultBold120,
              [theme.breakpoints.down("md")]: {
                ...theme.typography.variable.smBold120
              }
            }}
          >
            판매자 정보
          </Typography>
          <Button
            variant="text"
            sx={{
              ...theme.typography.variable.xsRegular150,
              border: theme.presets.createBorder(theme.palette.etc.textBlack, "0.5px"),
              borderRadius: 0,
              padding: "0 4px",
              [theme.breakpoints.down("md")]: {
                fontSize: "11px"
              }
            }}
            onClick={() => setSellerInfo(true)}
          >
            판매자 상세 정보 확인
          </Button>
        </Box>
        <Stack sx={{ gap: "8px" }}>
          <Box sx={{ display: "grid", gridTemplateColumns: isMobile ? "80px 1fr" : "182px 1fr", gap: "30px" }}>
            <Typography sx={{ ...theme.typography.variable.xsRegular100 }}>상호명</Typography>
            <Typography sx={{ ...theme.typography.variable.xsRegular100 }}>{sellerItem?.businessName}</Typography>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: isMobile ? "80px 1fr" : "182px 1fr", gap: "30px" }}>
            <Typography sx={{ ...theme.typography.variable.xsRegular100 }}>대표자</Typography>
            <Typography sx={{ ...theme.typography.variable.xsRegular100 }}>{sellerItem?.representative}</Typography>
          </Box>
        </Stack>
      </Stack>
      <Stack sx={{ gap: "20px" }}>
        <Accordion
          disableGutters
          elevation={0}
          sx={{
            "&::before": { display: "none" },
            width: "100%",
            borderBottom: theme.presets.createBorder(),
            paddingBottom: "20px"
          }}
        >
          <AccordionSummary
            sx={{
              ...theme.typography.variable.defaultBold120,
              border: "none",
              minHeight: "auto",
              margin: 0,
              padding: 0,
              boxSizing: "border-box",
              [theme.breakpoints.down("md")]: {
                ...theme.typography.variable.smBold120
              },
              "& .MuiAccordionSummary-content": {
                margin: 0,
                padding: 0,
                minHeight: "auto"
              }
            }}
            expandIcon={<ChevronDown strokeWidth={1.5} size={24} />}
          >
            상품정보제공 고시
          </AccordionSummary>
          <AccordionDetails sx={{ marginTop: "10px", padding: 0 }}>
            <Stack
              sx={{
                gap: isMobile ? "10px" : "14px",
                "& .accordion-layout": {
                  display: "grid",
                  gridTemplateColumns: isMobile ? "130px 1fr" : "182px 1fr",
                  gap: "30px",
                  "& .accordion-layout-text": { ...theme.typography.variable.xsRegular100 },
                  "& .accordion-layout-text.tit": { color: theme.palette.etc.text8 },
                  "& .accordion-layout-text.content": { color: theme.palette.etc.text5 }
                }
              }}
            >
              <Box className="accordion-layout">
                <Typography className="accordion-layout-text tit">제작자 또는 공급자</Typography>
                <Typography className="accordion-layout-text content">주식회사 {sellerItem?.representative} 회사</Typography>
              </Box>
              <Box className="accordion-layout">
                <Typography className="accordion-layout-text tit" sx={{ color: "#FF0000 !important" }}>
                  이용기간
                </Typography>
                <Typography className="accordion-layout-text content" sx={{ color: "#FF0000 !important" }}>
                  {dayjs(item?.subscribeEndDate).format("YYYY.MM.DD")}
                </Typography>
              </Box>
              <Box className="accordion-layout">
                <Typography className="accordion-layout-text tit">최소시스템사양, 필수 소프트웨어</Typography>
                <Typography className="accordion-layout-text content">
                  Chrome 브라우저, Edge, Android 8.0 이상, iOS 14.0 이상
                </Typography>
              </Box>
              <Box className="accordion-layout">
                <Typography className="accordion-layout-text tit">청약철회 또는 계약해지에 따른 효과</Typography>
                <Typography className="accordion-layout-text content">청약철회등 환불 안내 기준 확인</Typography>
              </Box>
              <Box className="accordion-layout">
                <Typography className="accordion-layout-text tit">소비자 상담전화</Typography>
                <Typography className="accordion-layout-text content">{sellerItem?.phoneNumber}</Typography>
              </Box>
            </Stack>
          </AccordionDetails>
        </Accordion>

        <Accordion
          disableGutters
          elevation={0}
          sx={{
            "&::before": { display: "none" },
            width: "100%"
          }}
        >
          <AccordionSummary
            sx={{
              ...theme.typography.variable.defaultBold120,
              border: "none",
              minHeight: "auto",
              margin: 0,
              padding: 0,
              boxSizing: "border-box",
              "& .MuiAccordionSummary-content": {
                margin: 0,
                padding: 0,
                minHeight: "auto"
              },
              [theme.breakpoints.down("md")]: {
                ...theme.typography.variable.smBold120
              }
            }}
            expandIcon={<ChevronDown strokeWidth={1.5} size={24} />}
          >
            청약철회등 환불 안내
          </AccordionSummary>
          <AccordionDetails
            sx={{
              marginTop: "10px",
              padding: 0,
              whiteSpace: "pre-line",
              ...theme.typography.variable.xsRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                alignItems: "flex-start",
                gap: "4px",
                paddingLeft: "4px"
              },
              [theme.breakpoints.down("md")]: {
                fontSize: "11px"
              }
            }}
          >
            기본 조건
            <div className="bullet-body">
              <span>•</span>
              <span>본 상품은 결제일 기준 7일 이내 콘텐츠 이용 이력이 없는 경우, 청약철회등이 가능하며 전액 환불됩니다.</span>
            </div>
            <div className="bullet-body">
              <span>•</span>
              <span>
                환불은 최초 이용한 결제 수단으로 진행됩니다. 단, 부득이한 사유로 동일한 결제수단으로의 취소가 어렵거나 불가능한
                경우 원결제수단과 다른 방법으로 환불이 진행될 수 있습니다.
              </span>
            </div>
            <div className="bullet-body">
              <span>•</span>
              <span>
                상품의 콘텐츠 이용이 개시된 경우 또는 구매후 이용 가능한 날로부터 7일이 경과된 경우, 청약철회가 제한될 수 있습니다
              </span>
            </div>
            <div className="bullet-body">
              <span>•</span>
              <span>
                구매 조건, 추가 조건에서 정하지 않은 사항 또는 정함이 있더라도 법령에 반하는 사항은
                전자상거래등에서의소비자보호에관한법률 등 관련 법령에서 정한 바에 따릅니다.
              </span>
            </div>
          </AccordionDetails>
        </Accordion>
      </Stack>
      <Stack sx={{ gap: "20px" }}>
        <Typography
          sx={{
            ...theme.typography.variable.defaultBold120,
            borderBottom: theme.presets.createBorder(),
            paddingBottom: "10px",
            [theme.breakpoints.down("md")]: {
              ...theme.typography.variable.smBold120
            }
          }}
        >
          구매 정보 확인
        </Typography>

        <Stack
          sx={{
            gap: isMobile ? "10px" : "14px",
            "& .pay-info-layout": {
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              "& .pay-info-layout-text": { ...theme.typography.variable.smRegular100 },
              "& .pay-info-layout-text.tit": { color: theme.palette.etc.text8 },
              "& .pay-info-layout-text.content": { color: theme.palette.etc.text5, textAlign: "right" }
            }
          }}
        >
          <Box className="pay-info-layout">
            <Typography className="pay-info-layout-text tit">상품유형</Typography>
            <Typography className="pay-info-layout-text content">
              {productTypeLabel[item?.productType] ?? "Standard • 개인"}
            </Typography>
          </Box>
          <Box className="pay-info-layout">
            <Typography className="pay-info-layout-text tit">결제방식</Typography>
            <Typography className="pay-info-layout-text content">
              {subscriptionTypeLabel[item?.subscriptionType] ?? "월 정기 결제"}
            </Typography>
          </Box>
          <Box className="pay-info-layout">
            <Typography className="pay-info-layout-text tit">상품판매가</Typography>
            <Typography className="pay-info-layout-text content">{item?.discountPrice?.toLocaleString("ko-KR")}원</Typography>
          </Box>
          <Box className="pay-info-layout">
            <Typography className="pay-info-layout-text tit">이번 결제금액</Typography>
            <Typography className="pay-info-layout-text content">{item?.discountPrice?.toLocaleString("ko-KR")}원</Typography>
          </Box>
          {isMonthly && (
            <Box className="pay-info-layout">
              <Typography className="pay-info-layout-text tit">다음 결제금액</Typography>
              <Typography className="pay-info-layout-text content">{item?.discountPrice?.toLocaleString("ko-KR")}원</Typography>
            </Box>
          )}
        </Stack>

        <Box sx={{ ...theme.layouts.flexColumn, gap: "10px", marginTop: isMobile ? 0 : "20px" }}>
          <Box
            onClick={toggleAll}
            sx={{
              ...theme.layouts.flexAlignCenter,
              gap: "8px",
              cursor: "pointer",
              padding: isMobile ? "8px 16px" : "13px 16px",
              borderRadius: "6px",
              border: theme.presets.createBorder(checks.all ? theme.palette.etc.textBlack : undefined)
            }}
          >
            <Box
              sx={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: theme.presets.createBorder(checks.all ? theme.palette.brand.primary : theme.palette.etc.text8, "2px"),
                ...theme.layouts.flexContainerCenter
              }}
            >
              <Check size={12} strokeWidth={3} color={checks.all ? theme.palette.brand.primary : theme.palette.etc.text8} />
            </Box>
            <Typography
              sx={{
                ...theme.typography.variable.smMedium100,
                [theme.breakpoints.down("md")]: {
                  fontSize: "13px"
                }
              }}
            >
              전체 동의 <span style={{ color: theme.palette.brand.primary }}>(선택 동의 포함)</span>
            </Typography>
          </Box>

          <Stack sx={{ gap: isMobile ? "8px" : "18px" }}>
            {itemsList.map(({ key, label, hasDetail, onclick }) => (
              <Box
                key={key}
                sx={{
                  ...theme.layouts.flexAlignCenter,
                  gap: "8px",
                  padding: isMobile ? "8px 0 8px 16px" : "13px 0 13px 16px",
                  cursor: "pointer",
                  borderBottom: theme.presets.createBorder()
                }}
                onClick={() => toggleItem(key)}
              >
                <Check
                  size={16}
                  strokeWidth={3}
                  color={checks.items[key] ? theme.palette.brand.primary : theme.palette.etc.text8}
                />

                <Typography sx={{ ...theme.typography.variable.smRegular100 }}>{label}</Typography>

                {hasDetail && (
                  <Button onClick={onclick} variant="text" sx={{ marginLeft: "auto" }}>
                    <ChevronRight size={24} color={theme.palette.etc.text8} strokeWidth={1.5} />
                  </Button>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      </Stack>
      <Stack sx={{ gap: "10px", marginTop: "10px" }}>
        <Typography
          sx={{
            ...theme.typography.variable.defaultBold120,
            [theme.breakpoints.down("md")]: {
              ...theme.typography.variable.smBold120
            }
          }}
        >
          유의사항
        </Typography>
        <Stack
          sx={{
            whiteSpace: "pre-line",
            ...theme.typography.variable.xsRegular150,
            color: theme.palette.etc.text8,
            "& .bullet-body": {
              display: "flex",
              gap: "4px",
              paddingLeft: "4px"
            },
            [theme.breakpoints.down("md")]: {
              fontSize: "11px"
            }
          }}
        >
          <div className="bullet-body">
            <span>•</span>
            <span>
              미성년자가 법정대리인의 동의 없이 상품 거래 계약을 체결하는 경우, 미성년자 본인 또는 법정대리인은 그 계약을 취소할
              수 있습니다.
            </span>
          </div>
          <div className="bullet-body">
            <span>•</span>
            <span>
              초대를 통한 구독의 변경 및 해지는 초대자의 권한에 따르며 이용권자는 초대자가 설정한 범위 내에서만 구독 이용이
              가능합니다. 단, 초대를 통해 구독 중인 이용자는 스스로 초대 수락을 철회하고 구독 이용을 해지할 수 있습니다.
            </span>
          </div>
          <div className="bullet-body">
            <span>•</span>
            <span>
              청약철회등 환불 관련 정책은 상품 상세설명 페이지 내 &quot;청약철회등 환불 안내&quot;를 참조해 주시기 바랍니다.
            </span>
          </div>
        </Stack>
      </Stack>
      <SellerInfoModal
        open={sellerInfo}
        onClose={() => setSellerInfo(false)}
        sellerItem={sellerItem}
        channelId={item?.channelId}
      />
      <CancellationPolicyModal open={cancellationPolicy} onClose={() => setCancellationPolicy(false)} item={item} />
      <SellerPrivacyModal open={sellerPrivacy} onClose={() => setSellerPrivacy(false)} />
    </Stack>
  );
}
