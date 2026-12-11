// app/home/settings/(billing)/_components/giftsection/MySentGiftsSection.jsx
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  Collapse,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import dayjs from "dayjs";
import { ChevronDown, ChevronUp, ChevronRight, SlidersHorizontal } from "lucide-react";

import useIsMobile from "@/hooks/useIsMobile";
import useSettingsStore from "@/store/settingsStore";
import { CustomDatePicker, CustomSelect } from "@/components/common";
import GiftIcon from "./GiftIcon";

const CalendarSvgIcon = (
  <img src="/icon-calander-gray.svg" width={24} height={24} />
);

const toApiDate = (d) => (d ? dayjs(d).format("YYYY-MM-DD") : null);

const buildSendParams = (filters) => {
  return {
    detailYn: "Y",
    orderStartDate: toApiDate(filters.orderStartDate),
    orderEndDate: toApiDate(filters.orderEndDate),
    subscriptionType: filters.subscriptionType === "전체" ? null : filters.subscriptionType,
    cancelYn: filters.cancelYn === "전체" ? null : filters.cancelYn
  };
};

const applyPeriodToDates = (periodValue) => {
  if (!periodValue || periodValue === "ALL") {
    return { orderStartDate: null, orderEndDate: null };
  }

  const now = dayjs();
  const end = now.endOf("day").toDate();
  const num = parseInt(periodValue, 10);
  const unit = periodValue.includes("Y") ? "year" : "month";
  const start = now.subtract(num, unit).startOf("day").toDate();

  return { orderStartDate: start, orderEndDate: end };
};

const PERIOD_OPTIONS = [
  { label: "전체", value: "ALL" },
  { label: "6개월", value: "6M" },
  { label: "1년", value: "1Y" },
  { label: "2년", value: "2Y" },
  { label: "3년", value: "3Y" },
  { label: "4년", value: "4Y" },
  { label: "5년", value: "5Y" }
];

const PRODUCT_TYPE_OPTIONS = [
  { label: "전체", value: "" },
  { label: "한 달 구독", value: "ONE_TIME" }
];

const ORDER_STATUS_OPTIONS = [
  { label: "전체", value: "" },
  { label: "구매완료", value: "N" },
  { label: "구매취소", value: "Y" }
];

const MySentGiftsSection = () => {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const router = useRouter();
  const { sentGifts, fetchSentGifts, isLoading } = useSettingsStore();

  const [open, setOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    period: "ALL",
    orderStartDate: null,
    orderEndDate: null,
    subscriptionType: "",
    cancelYn: ""
  });

  useEffect(() => {
    if (open) {
      fetchSentGifts();
    }
  }, [open]);

  const handleSearch = async () => {
    const params = buildSendParams(filters);
    await fetchSentGifts(params);
  };

  useEffect(() => {
    handleSearch();
  }, []);

  const formatPrice = (price) => price?.toLocaleString() || 0;

  const handleDetailClick = (gift) => {
    router.push(`/home/settings/gift/${gift.orderId}`);
  };

  return (
    <Box>
      {/* 헤더 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          padding: isMobile ? "10px 0" : "14px 20px",
          cursor: "pointer",
          borderRadius: "8px",
          "&:hover": { backgroundColor: theme.palette.gray.G12 }
        }}
        onClick={() => setOpen(!open)}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
          <Box
            sx={{
              width: isMobile ? "28px" : "32px",
              height: isMobile ? "28px" : "32px",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: theme.palette.gray.G18
            }}
          >
            <Image
              src="/icon-prime-channel.svg"
              alt="My 선물하기"
              width={isMobile ? 16 : 20}
              height={isMobile ? 16 : 20}
            />
          </Box>
          <Typography
            sx={{
              ...theme.typography.variable.lgBold100,
              fontSize: isMobile ? "13px" : "1.125rem"
            }}
          >
            My 선물하기
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: isMobile ? "4px" : "8px" }}>
          <Typography
            sx={{
              ...theme.typography.variable.smRegular100,
              fontSize: isMobile ? "12px" : "0.875rem",
              color: theme.palette.etc.textBlack
            }}
          >
            주문내역
          </Typography>
          {open ? (
            <ChevronUp strokeWidth={1.5} size={isMobile ? 16 : 20} color={theme.palette.etc.textBlack} />
          ) : (
            <ChevronDown strokeWidth={1.5} size={isMobile ? 16 : 20} color={theme.palette.etc.textBlack} />
          )}
        </Box>
      </Box>

      {/* 펼침 내용 */}
      <Collapse in={open}>
        <Box sx={{ gap: isMobile ? "12px" : "20px", padding: isMobile ? "10px 20px" : "20px 0 0 30px" }}>
          {/* 안내 메시지 & 상세조회 */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: isMobile ? "6px" : "9px",
              mb: isMobile ? "10px" : "16px"
            }}
          >
            <Typography
              sx={{
                ...theme.typography.variable.smRegular100,
                color: isMobile ? theme.palette.etc.textBlack : theme.palette.etc.text8
              }}
            >
              최근 6개월간 주문하신 내역입니다.
            </Typography>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setShowFilter(!showFilter);
              }}
            >
              <SlidersHorizontal size={isMobile ? 14 : 16} color={theme.palette.etc.text8} />
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular100,
                  fontSize: isMobile ? "11px" : "0.875rem",
                  color: theme.palette.etc.text8
                }}
              >
                상세조회
              </Typography>
            </Box>
          </Box>

          {/* 필터 영역 */}
          <Collapse in={showFilter}>
            <Box sx={{ mb: isMobile ? "12px" : "20px", borderRadius: "10px" }}>
              {isMobile ? (
                // 모바일 필터 레이아웃
                <Stack spacing="11px">
                  {/* 기간 */}
                  <Stack spacing="6px">
                    <Typography
                      sx={{
                        ...theme.typography.variable.xsMedium150,
                        fontSize: "11px",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      }}
                    >
                      기간
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing="8px">
                      <CustomSelect
                        label=""
                        items={PERIOD_OPTIONS.map((o) => o.label)}
                        defaultValue="전체"
                        width={80}
                        height="30px"
                        bordered
                        onChange={(label) => {
                          const opt = PERIOD_OPTIONS.find((o) => o.label === label);
                          const periodValue = opt?.value ?? "ALL";
                          const { orderStartDate, orderEndDate } = applyPeriodToDates(periodValue);
                          setFilters((p) => ({
                            ...p,
                            period: periodValue,
                            orderStartDate,
                            orderEndDate
                          }));
                        }}
                      />
                      <CustomDatePicker
                        selected={filters.orderStartDate}
                        onChange={(d) => setFilters((p) => ({ ...p, period: "ALL", orderStartDate: d }))}
                        icon={CalendarSvgIcon}
                        width={100}
                        height={30}
                        dateFormat="yyyy.MM.dd"
                      />
                      <Typography sx={{ fontSize: "12px", color: theme.palette.etc.text12 }}>~</Typography>
                      <CustomDatePicker
                        selected={filters.orderEndDate}
                        onChange={(d) => setFilters((p) => ({ ...p, period: "ALL", orderEndDate: d }))}
                        icon={CalendarSvgIcon}
                        width={100}
                        height={30}
                        dateFormat="yyyy.MM.dd"
                      />
                    </Stack>
                  </Stack>

                  {/* 상품구분 & 주문상태 - 가로 배치 */}
                  <Stack direction="row" spacing="12px">
                    <Stack spacing="6px" flex={1}>
                      <Typography
                        sx={{
                          ...theme.typography.variable.xsMedium150,
                          fontSize: "11px",
                          color: theme.palette.etc.text12,
                          fontWeight: 500
                        }}
                      >
                        상품구분
                      </Typography>
                      <CustomSelect
                        label=""
                        items={PRODUCT_TYPE_OPTIONS.map((o) => o.label)}
                        defaultValue="전체"
                        width="100%"
                        height="30px"
                        bordered
                        onChange={(label) => {
                          const opt = PRODUCT_TYPE_OPTIONS.find((o) => o.label === label);
                          setFilters((p) => ({ ...p, subscriptionType: opt?.value ?? "ALL" }));
                        }}
                      />
                    </Stack>
                    <Stack spacing="6px" flex={1}>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          color: theme.palette.etc.text12,
                          fontWeight: 500
                        }}
                      >
                        주문상태
                      </Typography>
                      <CustomSelect
                        label=""
                        items={ORDER_STATUS_OPTIONS.map((o) => o.label)}
                        defaultValue="전체"
                        width="100%"
                        height="30px"
                        bordered
                        onChange={(label) => {
                          const opt = ORDER_STATUS_OPTIONS.find((o) => o.label === label);
                          setFilters((p) => ({ ...p, cancelYn: opt?.value ?? "ALL" }));
                        }}
                      />
                    </Stack>
                  </Stack>

                  {/* 조회하기 버튼 */}
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSearch}
                    sx={{
                      height: "40px",
                      borderRadius: "8px" ,
                      backgroundColor: theme.palette.brand.primary,
                      ...theme.typography.variable.defaultBold100,
                      fontSize:"0.75rem" ,
                      fontWeight: 500
                    }}
                  >
                    조회하기
                  </Button>

                  {/* 안내 문구 */}
                  <Box
                    component="ul"
                    sx={{
                      p: "10px 0 10px 16px",
                      m: 0,
                      borderBottom: theme.presets.createBorder()
                    }}
                  >
                    <Typography
                      component="li"
                      sx={{
                        ...theme.typography.variable.xsRegular160,
                        fontSize: "12px",
                        color: theme.palette.etc.text8
                      }}
                    >
                      선물하기, 종료된 주문 조회 제공
                    </Typography>
                    <Typography
                      component="li"
                      sx={{
                        ...theme.typography.variable.xsRegular160,
                        fontSize: "12px",
                        color: theme.palette.etc.text8
                      }}
                    >
                      조회기간 설정은 최대 1년, 주문 정보조회는 최대 5년까지 가능
                    </Typography>
                  </Box>
                </Stack>
              ) : (
                // 데스크탑 필터 레이아웃 (기존 유지)
                <>
                  <Stack flexDirection="row" gap="14px">
                    <Stack spacing="8px">
                      <Typography
                        sx={{
                          ...theme.typography.variable.xsMedium150,
                          fontSize: "0.75rem",
                          color: theme.palette.etc.text12,
                          fontWeight: 500
                        }}
                      >
                        기간
                      </Typography>
                      <Stack direction="row" gap="14px">
                        <CustomSelect
                          label=""
                          items={PERIOD_OPTIONS.map((o) => o.label)}
                          defaultValue="전체"
                          width={120}
                          bordered
                          onChange={(label) => {
                            const opt = PERIOD_OPTIONS.find((o) => o.label === label);
                            const periodValue = opt?.value ?? "ALL";
                            const { orderStartDate, orderEndDate } = applyPeriodToDates(periodValue);
                            setFilters((p) => ({
                              ...p,
                              period: periodValue,
                              orderStartDate,
                              orderEndDate
                            }));
                          }}
                        />
                        <Stack direction="row" alignItems="center" spacing="4px">
                          <CustomDatePicker
                            selected={filters.orderStartDate}
                            onChange={(d) => setFilters((p) => ({ ...p, period: "ALL", orderStartDate: d }))}
                            icon={CalendarSvgIcon}
                            width={104}
                            height={36}
                            dateFormat="yyyy.MM.dd"
                          />
                          <Typography sx={{ fontSize: "0.75rem", color: theme.palette.etc.text12 }}>~</Typography>
                          <CustomDatePicker
                            selected={filters.orderEndDate}
                            onChange={(d) => setFilters((p) => ({ ...p, period: "ALL", orderEndDate: d }))}
                            icon={CalendarSvgIcon}
                            width={104}
                            height={36}
                            dateFormat="yyyy.MM.dd"
                          />
                        </Stack>
                      </Stack>
                    </Stack>
                    <Box sx={{ display: "flex", flexDirection: "row", gap: "14px", mb: "16px", flexWrap: "nowrap" }}>
                      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
                        <Typography
                          sx={{
                            ...theme.typography.variable.xsMedium150,
                            fontSize: "0.75rem",
                            color: theme.palette.etc.text12,
                            fontWeight: 500
                          }}
                        >
                          상품구분
                        </Typography>
                        <CustomSelect
                          label=""
                          items={PRODUCT_TYPE_OPTIONS.map((o) => o.label)}
                          defaultValue="전체"
                          width={120}
                          bordered
                          onChange={(label) => {
                            const opt = PRODUCT_TYPE_OPTIONS.find((o) => o.label === label);
                            setFilters((p) => ({ ...p, subscriptionType: opt?.value ?? "ALL" }));
                          }}
                        />
                      </Box>
                      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
                        <Typography
                          sx={{
                            fontSize: "0.75rem",
                            color: theme.palette.etc.text12,
                            fontWeight: 500
                          }}
                        >
                          주문상태
                        </Typography>
                        <CustomSelect
                          label=""
                          items={ORDER_STATUS_OPTIONS.map((o) => o.label)}
                          defaultValue="전체"
                          width={120}
                          bordered
                          onChange={(label) => {
                            const opt = ORDER_STATUS_OPTIONS.find((o) => o.label === label);
                            setFilters((p) => ({ ...p, cancelYn: opt?.value ?? "ALL" }));
                          }}
                        />
                      </Box>
                    </Box>
                  </Stack>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSearch}
                    sx={{
                      height: "44px",
                      borderRadius: "8px",
                      backgroundColor: theme.palette.brand.primary,
                      ...theme.typography.variable.defaultBold100,
                      fontSize: "1rem",
                      "&:hover": { backgroundColor: theme.palette.brand.primary }
                    }}
                  >
                    조회하기
                  </Button>
                  <Box
                    component="ul"
                    sx={{
                      mb: "16px",
                      p: "10px 0 10px 20px",
                      borderBottom: theme.presets.createBorder()
                    }}
                  >
                    <Typography
                      component="li"
                      sx={{
                        ...theme.typography.variable.xsRegular160,
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text8
                      }}
                    >
                      선물하기, 종료된 주문 조회 제공
                    </Typography>
                    <Typography
                      component="li"
                      sx={{
                        ...theme.typography.variable.xsRegular160,
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text8
                      }}
                    >
                      조회기간 설정은 최대 1년, 주문 정보조회는 최대 5년까지 가능
                    </Typography>
                  </Box>
                </>
              )}
            </Box>
          </Collapse>

          {/* 선물 목록 */}
          {sentGifts.length === 0 ? (
            <Typography
              sx={{
                ...theme.typography.variable.defaultRegular100,
                fontSize: isMobile ? "13px" : "1rem",
                color: theme.palette.etc.text8,
                padding: isMobile ? "16px 8px" : "20px 10px",
                textAlign: "center"
              }}
            >
              선물하기 내역이 없습니다.
            </Typography>
          ) : (
            sentGifts.map((gift, index) => (
              <Box key={gift.orderId || index} sx={{ mb: isMobile ? "16px" : "24px", mt: isMobile ? "16px" : "40px" }}>
                {/* 주문일 */}
                <Typography
                  sx={{
                    ...theme.typography.variable.defaultRegular100,
                    fontSize: isMobile ? "0.875rem" : "1rem",
                    color: theme.palette.etc.textBlack,
                    mb: isMobile ? "10px" : "20px"
                  }}
                >
                  {!isMobile && "주문일 "}
                  <span style={{ fontWeight: 600, color: theme.palette.etc.textBlack }}>
                    {dayjs(gift.orderAt).format("YYYY-MM-DD HH:mm:ss")}
                  </span>
                </Typography>

                {/* 선물 카드 */}
                <Box
                  sx={{
                    border: theme.presets.createBorder(),
                    borderRadius: isMobile ? "10px" : "10px",
                    padding: isMobile ? "10px" : "20px",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    "&:hover": {
                      boxShadow: `0px 0px 10px 0px ${theme.palette.border.line3}`,
                      borderColor: theme.palette.etc.textBlack
                    }
                  }}
                  onClick={() => handleDetailClick(gift)}
                >
                  {/* 수신자 & 상세보기 */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: isMobile ? "12px" : "16px"
                    }}
                  >
                    <Typography
                      sx={{ ...theme.typography.variable.defaultBold100, fontSize: isMobile ? "0.875rem" : "1rem" }}
                    >
                      to. {gift.giftReceiverDisplayName || "필명"}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: isMobile ? "8px" : "2px"
                      }}
                    >
                      <Typography
                        sx={{
                          ...theme.typography.variable.smRegular100,
                          fontSize: isMobile ? "0.75rem" : "0.875rem",
                          color: theme.palette.etc.text5
                        }}
                      >
                        상세보기
                      </Typography>
                      <ChevronRight size={isMobile ? 14 : 16} color={theme.palette.etc.text5} />
                    </Box>
                  </Box>

                  {/* 상품 정보 */}
                  <Box sx={{ display: "flex", gap: isMobile ? "12px" : "20px", alignItems: "center" }}>
                    <GiftIcon size={isMobile ? "xsmall" : "large"} />
                    <Stack height={"100%"} justifyContent={"space-evenly"} gap={isMobile ? "6px" : "4px"}>
                      <Typography
                        sx={{ ...theme.typography.variable.lgMedium100, fontSize: isMobile ? "15px" : "1.125rem" }}
                      >
                        {gift.subscriptionType === "MONTHLY" ? "월간 정기 구독" : "한 달 구독"}
                      </Typography>
                      <Typography
                        sx={{ ...theme.typography.variable.lgBold100, fontSize: isMobile ? "0.875rem" : "1.125rem" }}
                      >
                        {formatPrice(gift.discountPrice || gift.originalPrice)}원
                        <span
                          style={{
                            ...theme.typography.variable.smRegular100,
                            fontSize: "0.875rem",
                            color: isMobile ? theme.palette.etc.textBlack : theme.palette.etc.text8,
                            fontWeight: 400
                          }}
                        >
                          /1회
                        </span>
                      </Typography>
                      <Typography
                        sx={{
                          ...theme.typography.variable.smRegular100,
                          fontSize: isMobile ? "0.75rem" : "0.875rem",
                          color: theme.palette.etc.text8
                        }}
                      >
                        수량 1개
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Collapse>
    </Box>
  );
};

export default MySentGiftsSection;