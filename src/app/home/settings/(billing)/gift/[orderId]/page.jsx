"use client";

import { useEffect, useState } from "react";

import { useParams, useRouter } from "next/navigation";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import dayjs from "dayjs";
import { ChevronDown, ChevronUp } from "lucide-react";

import useSettingsStore from "@/store/settingsStore";
import useSnackbarStore from "@/store/snackbarStore";
import useIsMobile from "@/hooks/useIsMobile";

import { GiftIcon } from "../../_components/giftsection";
import ReceiptModal from "../../../subscription/[id]/_components/ReceiptModal";

const GiftOrderDetailPage = () => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const router = useRouter();
  const params = useParams();
  const orderId = params?.orderId;

  const { giftDetail, fetchGiftDetail, isLoading } = useSettingsStore();
  const { showConfirmSnackbar } = useSnackbarStore();
  
  const [receiverOpen, setReceiverOpen] = useState(true);
  const [paymentOpen, setPaymentOpen] = useState(true);
  const [refundOpen, setRefundOpen] = useState(true);
  const [receiptModal, setReceiptModal] = useState(false);
  const [receiptSrc, setReceiptSrc] = useState(null);

  useEffect(() => {
    if (orderId) {
      fetchGiftDetail(orderId);
    }
  }, [orderId]);

  const formatPrice = (price) => price?.toLocaleString() || 0;

  // const handleDelete = () => {
  //   showConfirmSnackbar("정말 삭제하시겠습니까?", () => {
  //     // API 호출 후 목록으로 이동
  //     router.back();
  //   });
  // };

  const getOrderStatusLabel = (d) => {
    if (d?.cancelYn === "Y" || !!d?.cancelAt) return "구매취소";

    if (d?.useYn === "Y" || !!d?.useAt) return "구매 결정 사용 완료";

    return "구매완료";
  };

  const handleViewReceipt = () => {
    if (!giftDetail?.receipt) return;
    setReceiptSrc(giftDetail.receipt);
    setReceiptModal(true);
  };

  if (isLoading || !giftDetail) {
    return (
      <Box sx={{ padding: "40px", textAlign: "center" }}>
        <Typography>로딩중...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: "720px", margin: "0 auto", padding: isMobile ? 0 :  "40px 0px" }}>
      {/* 헤더 */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: isMobile ? "10px" : "30px" }}>
        <Typography sx={{ ...theme.typography.variable.defaultMedium100, fontSize : isMobile ? "0.875rem" : "1rem", color: theme.palette.etc.text5 }}>
          주문일{" "}
          <span style={{ fontWeight: 700, color: theme.palette.etc.textBlack }}>
            {giftDetail.orderAt ? dayjs(giftDetail.orderAt).format("YYYY-MM-DD HH:mm:ss") : ""}
          </span>
        </Typography>
        {/* <Button
          onClick={handleDelete}
          sx={{
            backgroundColor: theme.palette.gray.G70,
            ...theme.typography.variable.smBold100,
            fontSize : isMobile ? "13px" : "0.875rem",
            fontWeight : isMobile ? "500" : "600",
            width: isMobile ? "44px" : "46px",
            height: isMobile ? "34px" :  "30px",
            padding: "8px 10px",
            color: "#FFF",
          }}
        >
          삭제
        </Button> */}
      </Box>

      {/* 수신자 정보 */}
      <Accordion
        expanded={isMobile ? true : receiverOpen}
        onChange={() => setReceiverOpen(!receiverOpen)}
        disableGutters
        elevation={0}
        sx={{
          border: theme.presets.createBorder(),
          borderRadius: "10px !important",
          mb: isMobile ? "10px" : "20px",
          "&::before": { display: "none" }
        }}
      >
        <AccordionSummary
          expandIcon={
            isMobile ? null : (receiverOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />)
          }
          sx={{
            padding: isMobile ? "0 10px" :  "20px",
            "& .MuiAccordionSummary-content": { margin: 0 }
          }}
        >
          <Typography sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "0.875rem" : "1rem" }}>
            to. {giftDetail.giftReceiverDisplayName || "필명"}
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ padding: isMobile ? "0px 10px" :  "0 20px 20px" }}>
          {/* 상품 정보 */}
          <Box sx={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <GiftIcon size={isMobile ? "xssmall" : "large"} />
            <Stack height={"100%"} justifyContent={"space-evenly"} gap={"4px"}>
              <Typography sx={{ ...theme.typography.variable.lgMedium100, fontSize: isMobile ? "0.875rem" : "1.125rem"  }}>
                {giftDetail.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}
              </Typography>
              <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "0.875rem" : "1.125rem" }}>
                {formatPrice(giftDetail.discountPrice || giftDetail.originalPrice)}원
              </Typography>
              <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "0.75rem" : "0.875rem", color: theme.palette.etc.text8 }}>
                수량 1개
              </Typography>
            </Stack>
          </Box>
          {/* 상태 + 영수증 버튼 */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: "10px",
              mb: isMobile ? "10px" : 0, 
              p: "10px",
              bgcolor: theme.palette.gray.G12,
              borderRadius: "10px"
            }}
          >
            <Typography sx={{ ...theme.typography.variable.smRegular100, fontSize: isMobile ? "0.75rem" : "0.875rem",color: "red" }}>
              {getOrderStatusLabel(giftDetail)}
            </Typography>
            <Button
              variant="outlined"
              size="small"
              onClick={handleViewReceipt}
              disabled={!giftDetail?.receipt}
              sx={{
                borderRadius: "10px",
                p: isMobile ? "10px 16px" : "16px 8px",
                width: "94px",
                height: "32px",
                ...theme.typography.variable.xsMedium100,
                color: theme.palette.etc.text5,
                borderColor: theme.palette.etc.text5
              }}
            >
              영수증 조회
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* 결제 정보 */}
      <Accordion
        expanded={isMobile ? true : paymentOpen}
        onChange={() => setPaymentOpen(!paymentOpen)}
        disableGutters
        elevation={0}
        sx={{
          border: theme.presets.createBorder(),
          borderRadius: "10px !important",
          mb: isMobile ? "10px" :  "20px",
          "&::before": { display: "none" }
        }}
      >
        <AccordionSummary
          expandIcon={
            isMobile ? null : (paymentOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />)
          }
          sx={{
            padding:  isMobile ? "0 20px" : "20px",
            "& .MuiAccordionSummary-content": { margin: 0 }
          }}
        >
          <Typography sx={{ ...theme.typography.variable.defaultRegular100, fontSize: isMobile ? "0.875rem" : "1rem"  }}>결제 정보</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ padding: isMobile ? "0 20px" :  "0 20px 20px" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", p: "13px 0" }}>
            <Typography sx={{ ...theme.typography.variable.defaultRegular100, fontSize: isMobile ? "0.875rem" : "1rem" ,color: theme.palette.etc.text8 }}>
              상품금액(1개)
            </Typography>
            <Typography sx={{ ...theme.typography.variable.defaultRegular100, fontSize: isMobile ? "0.875rem" : "1rem", color: theme.palette.etc.text8 }}>
              {formatPrice(giftDetail.discountPrice || giftDetail.originalPrice)}원
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              py: "12px",
              borderTop: theme.presets.createBorder()
            }}
          >
            <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "0.875rem": "1.125rem" }}>
              총 결제 금액({giftDetail.payMethod || "카드"})
            </Typography>
            <Typography sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "0.875rem": "1.125rem" }}>
              {formatPrice(giftDetail.orderAmt || giftDetail.discountPrice || giftDetail.originalPrice)}원
            </Typography>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* 상품 취소/환불 안내 */}
      <Accordion
        expanded={isMobile ? true : refundOpen}
        onChange={() => setRefundOpen(!refundOpen)}
        disableGutters
        elevation={0}
        sx={{
          border: theme.presets.createBorder(),
          borderRadius: "10px !important",
          "&::before": { display: "none" }
        }}
      >
        <AccordionSummary
          expandIcon={
            isMobile ? null : (refundOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />)
          }
          sx={{
            padding: isMobile ? "0 20px" :"20px",
            "& .MuiAccordionSummary-content": { margin: 0 }
          }}
        >
          <Typography sx={{ ...theme.typography.variable.defaultRegular100, fontSize: isMobile ? "0.75rem" : "1rem" }}>상품 취소/환불 안내</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ padding: isMobile ? "0 20px 10px" : "0 20px 20px" }}>
          <Typography
            sx={{ ...theme.typography.variable.defaultRegular100, fontSize: isMobile ? "0.75rem" : "1rem", color: theme.palette.etc.text8, mb: "12px" }}
          >
            데모캐스트 환불 조건
          </Typography>
          <Typography
            sx={{
              ...theme.typography.variable.smRegular140,
              color: theme.palette.etc.text8,
              fontSize: isMobile ? "0.75rem" : "1rem",
              whiteSpace: "pre-line"
            }}
          >
            {`- 데모캐스트 상품은 결제일 기준 7일 이내 콘텐츠 이용 이력이 없는 경우, 청약철회가 가능하며 전액 환불됩니다.
- 데모캐스트 상품은 콘텐츠 이용이 개시된 경우 또는 구매 후 이용 가능한 날로부터 7일이 경과된 경우, 청약철회가 제한될 수 있습니다.
- 그룹 구독 상품의 경우, 그룹 회원(초대를 통해 구독한 사용자)의 이용 이력도 상품 이용 개시의 기준에 포함됩니다.

만약, 사용자(구매회원)가 판매회원에게 직접 환불을 요청한다면, 판매회원은 데모캐스트 채널 대시보드 판매관리 메뉴에서 구매 번호로 조회하여 직접 환불할 수 있습니다.

데모캐스트 판매회원과 구매회원 간의 상품 거래를 위한 통신판매중개시스템의 운영 및 관리 책임만을 부담합니다.

콘텐츠의 내용, 상품의 거래와 관련하여 발생한 문제는 데모캐스트 채널 하단 푸터에 노출된 판매회원의 연락처로 직접 문의하도록 하고 있으며, 판매회원과 구매회원 간 합의한 바에 따라 해결함을 원칙으로 합니다.

따라서, 환불 역시 판매회원이 직접 해야 합니다.

환불 요청이 들어온 사용자(구매회원)의 상품의 구매 번호를 확인하여 조회한 후 환불하기 버튼을 눌러 면, 예상 환불 금액, 환불 가능 금액 등이 안내됩니다.

해당 내역을 참고로 환불 금액과 사유를 입력한 후 환불하기 버튼을 눌러 직접 환불 처리를 할 수 있습니다.

단건 콘텐츠 상품의 경우 부분 환불이 불가하며 전액 환불만 가능하므로 주의하세요.

판매회원의 직접 처리한 환불은 취소할 수 없기에 사용자와의 충분한 합의와 모든 내역을 확인하세요`}
          </Typography>
        </AccordionDetails>
      </Accordion>

      <ReceiptModal open={receiptModal} onClose={() => setReceiptModal(false)} src={receiptSrc} />
    </Box>
  );
};

export default GiftOrderDetailPage;