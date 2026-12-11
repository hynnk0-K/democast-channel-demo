"use client";

import Image from "next/image";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  useTheme
} from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { ArrowRight, ChevronDown, X } from "lucide-react";

// productType에 따른 라벨 매핑
const productTypeLabel = {
  INDIVIDUAL: "Standard • 개인",
  CORPORATION: "Standard • 법인",
  UNIVERSITY: "University • 대학생"
};

// subscriptionType에 따른 라벨 매핑
const subscriptionTypeLabel = {
  MONTHLY: "월간 정기 구독",
  ONE_TIME: "일시불 결제"
};

export default function CancellationPolicyModal({ open, onClose, item }) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const isMonthly = item?.subscriptionType === "MONTHLY";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          margin: 0,
          borderRadius: "20px",
          width: "500px",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 100,
          [theme.breakpoints.down("md")]: {
            top: "auto",
            left: "10px",
            right: "10px",
            bottom: "10px",
            transform: "none",
            width: "auto",
            maxWidth: "100%"
          }
        }
      }}
    >
      <DialogTitle
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexContainerBetween,
          padding: isMobile ? "12px 20px" : "20px"
        }}
      >
        <Typography
          sx={{
            ...theme.typography.variable.xlSemiBold100,
            [theme.breakpoints.down("md")]: {
              fontSize: "15px"
            }
          }}
        >
          청약철회 등 환불안내
        </Typography>
        <X size={20} color={theme.palette.border.line5} strokeWidth={1.5} onClick={onClose} style={{ cursor: "pointer" }} />
      </DialogTitle>

      <DialogContent sx={{ padding: "20px 0 !important" }}>
        <Box
          sx={{
            backgroundColor: theme.palette.background.paper,
            maxWidth: "350px",
            width: "100%",
            margin: "auto",
            border: theme.presets.createBorder(),
            padding: "20px",
            borderRadius: "16px",
            ...theme.layouts.flexColumnCenter,
            gap: "20px",
            "& .MuiAccordion-root:last-of-type": {
              borderRadius: "16px"
            },
            [theme.breakpoints.down("md")]: {
              gap: "10px"
            }
          }}
        >
          <Box
            sx={{
              ...theme.layouts.flexContainerBetween,
              height: "60px",
              width: "100%",
              [theme.breakpoints.down("md")]: {
                height: "48px"
              }
            }}
          >
            <Stack sx={{ gap: "6px" }}>
              <Typography
                sx={{
                  ...theme.typography.variable.xsMedium180Caros,
                  padding: "0 10px",
                  backgroundColor: theme.palette.brand.primary,
                  borderRadius: "6px",
                  color: "#fff"
                }}
              >
                {productTypeLabel[item?.productType] ?? "Standard • 개인"}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.lgBold100 }}>
                {subscriptionTypeLabel[item?.subscriptionType] ?? "월간 정기 구독"}
              </Typography>
            </Stack>

            <Image src="/icon-hot-event.png" alt="핫 이벤트" width={isMobile ? 41 : 60} height={isMobile ? 40 : 60} />
          </Box>

          <Box
            sx={{
              ...theme.layouts.flexAlignCenter,
              gap: "10px",
              [theme.breakpoints.down("md")]: {
                width: "100%",
                justifyContent: "flex-start"
              }
            }}
          >
            <Typography
              sx={{
                ...theme.typography.variable.smRegular100,
                textDecoration: "line-through"
              }}
            >
              정가 {item?.originalPrice.toLocaleString("ko-KR")}원
            </Typography>
            <ArrowRight strokeWidth={1.5} size={24} color={theme.palette.etc.text2} />
            <Typography
              sx={{
                ...theme.typography.variable.xxxlBold100,
                [theme.breakpoints.down("md")]: {
                  ...theme.typography.variable.xlBold100
                }
              }}
            >
              {item?.discountPrice.toLocaleString("ko-KR")}원
              <span
                style={{
                  ...(isMobile ? { ...theme.typography.variable.smRegular100 } : { ...theme.typography.variable.smRegular100 }),
                  marginLeft: "4px"
                }}
              >
                /월
              </span>
            </Typography>
          </Box>
          <Accordion
            disableGutters
            elevation={0}
            defaultExpanded={false}
            sx={{
              backgroundColor: theme.palette.gray.G12,
              padding: "14px 20px",
              borderRadius: "16px",
              "&::before": { display: "none" },
              width: "100%",
              [theme.breakpoints.down("md")]: {
                padding: "10px 20px"
              }
            }}
          >
            <AccordionSummary
              sx={{
                ...theme.typography.variable.smRegular150,
                border: "none",
                minHeight: "auto",
                margin: 0,
                padding: 0,
                "& .MuiAccordionSummary-content": {
                  margin: 0,
                  padding: 0,
                  minHeight: "auto"
                },
                boxSizing: "border-box"
              }}
              expandIcon={<ChevronDown strokeWidth={1.5} size={24} />}
            >
              혜택
            </AccordionSummary>
            <AccordionDetails
              sx={{
                padding: 0,
                whiteSpace: "pre-line",
                marginTop: "10px",
                color: theme.palette.etc.text5,
                ...theme.typography.variable.smRegular110
              }}
            >
              {item?.description}
            </AccordionDetails>
          </Accordion>
        </Box>

        <Stack sx={{ marginTop: "10px", padding: "10px 20px" }}>
          <Typography sx={{ ...theme.typography.variable.defaultBold150 }}>기본조건</Typography>
          <Stack
            sx={{
              whiteSpace: "pre-line",
              ...theme.typography.variable.smRegular150,
              color: theme.palette.etc.text8,
              "& .bullet-body": {
                display: "flex",
                gap: "8px",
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
                본 상품은 결제일 기준 7일 이내 콘텐츠 이용 이력이 없는 경우, 청약철회등이 가능하며 전액 환불됩니다.{"\n"}
                청약철회등의 구체적인 행사방법은 
                <a
                  href={isMobile ? "https://mhelp.demotv.example.com/" : "https://help.demotv.example.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme.palette.etc.text8 }}
                >
                  고객센터
                </a>
                에서 확인 가능합니다.
              </span>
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
                상품의 콘텐츠 이용이 개시된 경우 또는 구매후 이용 가능한 날로부터 7일이 경과된 경우, 청약철회가 제한될 수
                있습니다.
              </span>
            </div>
            <div className="bullet-body">
              <span>•</span>
              <span>
                그룹 상품의 경우(구독 상품 중 그룹형 구독인 경우), 그룹 회원(초대를 통해 구독한 이용권자)의 이용도 상품 이용에
                포함됩니다.
              </span>
            </div>
            <div className="bullet-body">
              <span>•</span>
              <span>
                구매 조건, 추가 조건에서 정하지 않은 사항 또는 정함이 있더라도 법령에 반하는 사항은
                전자상거래등에서의소비자보호에관한법률 등 관련 법령에서 정한 바에 따릅니다.
              </span>
            </div>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
