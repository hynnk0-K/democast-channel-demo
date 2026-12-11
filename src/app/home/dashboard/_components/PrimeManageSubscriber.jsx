"use client";

import { useEffect, useMemo, useState } from "react";

import { Box, MenuItem, Pagination, Paper, Select, Stack, TextField, Typography, useTheme } from "@mui/material";

import { CommonButton, CustomDatePicker, CustomPagination, CustomSelect } from "@/components/common";

// import { CustomSelect } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";
import dayjs from "dayjs";
import { ChevronDown } from "lucide-react";

import useDashboardStore from "@/store/dashboardStore";

const CalendarSvgIcon = <img src="/icon-calander-gray.svg" width={24} height={24} />;

const SelectIcon = ({ ...props }) => <ChevronDown {...props} strokeWidth={1.5} size={20} stroke="var(--text-G7)" />;
const GRID_TEMPLATE = "106px 120px 112px 80px 110px 130px 118px 118px";
const HEADERS = [
  "구독자필명",
  "구독유형",
  "구독기간",
  "구독 시작일",
  "구독상태(권한만료일)",
  "결제상태",
  "마지막게시물확인일",
  "신규게시물알림수신"
];

export default function PrimeManageSubscriber() {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const { channelSubscribers = [], subscriberPageMeta, fetchSubscribers } = useDashboardStore();

  const PAGE_OPTIONS = ["선택", "10개 보기", "50개 보기", "100개 보기"];
  const [rowsPerPage, setRowsPerPage] = useState(subscriberPageMeta.size || 10);
  const [currentPage, setCurrentPage] = useState((subscriberPageMeta.page || 0) + 1);

  const [keyword, setKeyword] = useState("");
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [productType, setProductType] = useState("전체");
  const [subscriptionProduct, setSubscriptionProduct] = useState("전체");
  const [subscribeStatus, setSubscribeStatus] = useState("전체");
  const [paymentStatus, setPaymentStatus] = useState("전체");
  const [subscribeKind, setSubscribeKind] = useState("전체");

  /** 날짜 yyyyMMdd */
  const toYmd = d => {
    if (!d) return null;
    const date = dayjs(d);
    // return date.isValid() ? date.format("YYYYMMDD") : null;
    return dayjs(d).format("YYYY-MM-DD");
  };

  const mapSubscriptionType = v => {
    if (v === "정기월간") return "MONTHLY";
    return null;
  };
  const mapProductType = v => {
    if (!v || v === "전체") return null;

    if (v.includes("Standard") && v.includes("개인")) return "INDIVIDUAL";
    if (v.includes("Standard") && v.includes("법인")) return "CORPORATION";
    if (v.includes("University") && v.includes("대학생")) return "UNIVERSITY";

    return null;
  };

  const mapIsPay = v => {
    if (v === "유료") return "Y";
    if (v === "무료") return "N";
    return null;
  };
  const mapCancelYn = v => {
    if (v === "구독중") return "N";
    if (v === "해지예정") return "Y";
    return null;
  };
  const mapRefundYn = v => {
    if (v === "결제완료") return "N";
    if (v === "환불접수") return "Y";
    return null;
  };

  const loadFromServer = (page = currentPage - 1, size = rowsPerPage) => {
    fetchSubscribers({
      subscriber: keyword || null,
      subscriptionType: mapSubscriptionType(productType),
      productType: mapProductType(subscriptionProduct),
      isPay: mapIsPay(subscribeKind),
      cancelYn: mapCancelYn(subscribeStatus),
      refundYn: mapRefundYn(paymentStatus),
      subscribeStartAt: toYmd(startDate),
      subscribeEndAt: toYmd(endDate),
      page: page,
      size: size,
      sort: ["createAt,DESC"]
    });
    setLastUpdatedAt(new Date());
  };

  /** 최초 1회 서버 호출 */
  useEffect(() => {
    loadFromServer(0, rowsPerPage);
  }, []);

  /** 조회 버튼 */
  const handleSearch = () => {
    setCurrentPage(1);
    loadFromServer(0, rowsPerPage);
  };

  /** 페이지 변경 */
  const handlePageChange = p => {
    setCurrentPage(p);
    loadFromServer(p - 1, rowsPerPage);
  };

  /** 페이지 사이즈 변경 */
  const handlePageSizeChange = val => {
    const n = parseInt(val, 10);
    const nextSize = Number.isNaN(n) ? 10 : n;
    setRowsPerPage(nextSize);
    setCurrentPage(1);
    loadFromServer(0, nextSize);
  };

  /** 서버 페이징 totalPages */
  const totalPages = subscriberPageMeta.totalPages || 1;

  /** 날짜 포맷 */
  const formatDate = value => {
    if (!value) return "-";
    const d = dayjs(value);
    return d.isValid() ? d.format("YYYY.MM.DD") : value;
  };

  const formatDateTime = value => {
    if (!value) return "";
    const d = dayjs(value);
    return d.isValid() ? d.format("YYYY.MM.DD HH:mm:ss") : value;
  };

  const formatProductName = (productName, isMobile) => {
    if (!productName) return "-";

    const parts = String(productName).trim().split(/\s+/);

    if (parts.length < 2) {
      return productName;
    }

    const head = `${parts[0]}(${parts[1]})`;
    const tail = parts.slice(2).join(" ");

    return isMobile ? (tail ? `${head} ${tail}` : head) : tail ? `${head}\n${tail}` : head;
  };

  const formatPeriod = paymentCount => {
    if (paymentCount == null) return "-";
    return `${paymentCount}회차(1개월)`;
  };

  const formatSubscribeStatus = subscribeYn => (subscribeYn === "Y" ? "유지중" : "해지예정");

  const formatPaymentStatus = (cancelYn, cancelAt) => {
    let label = "-";
    if (cancelYn === "Y") label = "결제완료";
    else if (cancelYn === "N") label = "환불접수";

    const dt = formatDateTime(cancelAt);
    return dt ? `${label}\n(${dt})` : label;
  };

  const MyCalendarIcon = props => (
    <img src="/icon-calander-gray.svg" alt="calander" {...props} style={{ width: 24, height: 24 }} />
  );

  /** 마지막 업데이트 표시 */
  const formatLastUpdated = useMemo(() => {
    if (!lastUpdatedAt) return "-";
    const yyyy = lastUpdatedAt.getFullYear();
    const mm = String(lastUpdatedAt.getMonth() + 1).padStart(2, "0");
    const dd = String(lastUpdatedAt.getDate()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd}`;
  }, [lastUpdatedAt]);

  return (
    <Stack sx={{ width: "100%", mt: "20px" }}>
      <Typography
        sx={theme => ({
          ...theme.typography.variable.xlBold140,
          fontSize: isMobile ? "1.125rem" : "1.25rem",
          color: theme.palette.etc.textBlack
        })}
      >
        구독자 관리
      </Typography>
      <Stack spacing={"8px"} sx={{ mt: isMobile ? "20px" : "10px" }}>
        <Stack>
          <Stack
            spacing={"9px"}
            sx={theme => ({
              bgcolor: theme.palette.gray.G12,
              p: isMobile ? "20px" : "10px 20px",
              boxSizing: "border-box",
              borderRadius: "10px",
              maxHeight: isMobile ? "330px" : "93px"
            })}
          >
            {/* 모바일: 2열 그리드 레이아웃 / 데스크탑: 기존 레이아웃 */}
            {isMobile ? (
              <>
                {/* 모바일 레이아웃 */}
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", rowGap: "10px" }}>
                  {/* 구독자명 */}
                  <Stack spacing={"4px"} sx={{ minWidth: 0 }}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      구독자명
                    </Typography>
                    <TextField
                      value={keyword}
                      onChange={e => setKeyword(e.target.value)}
                      placeholder="구독자 ID/필명 검색"
                      size="small"
                      sx={theme => ({
                        width: "100%",
                        "& .MuiOutlinedInput-root": {
                          height: 32,
                          borderRadius: "8px",
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#e5e5e5 !important"
                          },
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#e5e5e5 !important"
                          },
                          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#e5e5e5 !important",
                            boxShadow: "none"
                          },
                          "& .MuiOutlinedInput-input": {
                            padding: "0 10px !important",
                            textAlign: "left !important",
                            fontWeight: 500,
                            fontSize: "12px",
                            color: theme.palette.etc.text12
                          }
                        }
                      })}
                      onKeyDown={e => {
                        if (e.key === "Enter") handleSearch();
                      }}
                    />
                  </Stack>

                  {/* 상품 유형 */}
                  <Stack spacing={"4px"} sx={{ minWidth: 0 }}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      상품 유형
                    </Typography>
                    <CustomSelect
                      label=""
                      items={["전체", "정기월간"]}
                      defaultValue={productType}
                      width="100%"
                      onChange={val => setProductType(val)}
                      bordered
                      textSx={theme => ({ color: theme.palette.etc.text12, fontSize: "0.75rem" })}
                      bgColor={theme => theme.palette.etc.textWhite}
                    />
                  </Stack>

                  {/* 구독상품 */}
                  <Stack spacing={"4px"} sx={{ minWidth: 0, overflow: "hidden" }}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      구독상품
                    </Typography>
                    <CustomSelect
                      label=""
                      items={["전체", "Standard(개인) 월간 정기"]}
                      defaultValue={subscriptionProduct}
                      width="100%"
                      onChange={val => setSubscriptionProduct(val)}
                      bordered
                      textSx={theme => ({ color: theme.palette.etc.text12, fontSize: "0.75rem" })}
                    />
                  </Stack>

                  {/* 구독유형 */}
                  <Stack spacing={"4px"} sx={{ minWidth: 0 }}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      구독유형
                    </Typography>
                    <CustomSelect
                      label=""
                      items={["전체", "유료", "무료"]}
                      defaultValue={subscribeKind}
                      width="100%"
                      onChange={val => setSubscribeKind(val)}
                      bordered
                      sx={{
                        "& .MuiTypography-root": {
                          fontSize: "12px",
                          color: theme.palette.etc.text12
                        }
                      }}
                    />
                  </Stack>
                </Box>

                {/* 구독기간 - 전체 너비 */}
                <Stack spacing={"4px"}>
                  <Typography
                    sx={theme => ({
                      fontSize: "0.75rem",
                      color: theme.palette.etc.text12,
                      fontWeight: 500
                    })}
                  >
                    구독기간
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={"4px"}>
                    <Box sx={{ flex: 1 }}>
                      <CustomDatePicker
                        selected={startDate}
                        onChange={setStartDate}
                        placeholder=""
                        icon={CalendarSvgIcon}
                        width={isMobile ? "100%" : 164}
                        height={isMobile ? 34 : 32}
                      />
                    </Box>
                    <Typography sx={theme => ({ fontSize: "0.75rem", color: theme.palette.etc.text12 })}>~</Typography>
                    <Box sx={{ flex: 1 }}>
                      <CustomDatePicker
                        selected={endDate}
                        onChange={setEndDate}
                        placeholder=""
                        icon={CalendarSvgIcon}
                        width={isMobile ? "100%" : 164}
                        height={isMobile ? 34 : 32}
                      />
                    </Box>
                  </Stack>
                </Stack>

                {/* 구독상태, 결제상태 - 2열 */}
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <Stack spacing={"4px"}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      구독상태
                    </Typography>
                    <CustomSelect
                      label=""
                      items={["전체", "구독중", "해지예정"]}
                      defaultValue={subscribeStatus}
                      width="100%"
                      height={32}
                      onChange={val => setSubscribeStatus(val)}
                      bordered
                      textSx={theme => ({ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 })}
                    />
                  </Stack>

                  <Stack spacing={"4px"}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      결제상태
                    </Typography>
                    <CustomSelect
                      label=""
                      items={["전체", "결제완료", "환불접수"]}
                      defaultValue={paymentStatus}
                      width="100%"
                      height={32}
                      onChange={val => setPaymentStatus(val)}
                      bordered
                      textSx={theme => ({ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 })}
                    />
                  </Stack>
                </Box>

                {/* 조회 버튼 - 전체 너비 */}
                <CommonButton
                  text={"조회"}
                  onClick={handleSearch}
                  sx={theme => ({
                    bgcolor: theme.palette.brand.primary,
                    height: "32px",
                    width: "100%"
                  })}
                  textSx={{
                    color: "#FFF",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    lineHeight: "100%"
                  }}
                  maxWidth="100%"
                  maxHeight={isMobile ? 32 : 32}
                />
              </>
            ) : (
              <>
                {/* 데스크탑 레이아웃 (기존) */}
                <Stack
                  display="flex"
                  alignItems="center"
                  width={"100%"}
                  gap={"24px"}
                  direction={"row"}
                  maxHeight={"32px"}
                  sx={{ flexWrap: "nowrap" }}
                >
                  {/* 구독자명 */}
                  <Stack direction={"row"} width={"198px"} alignItems={"center"} gap={"10px"}>
                    <Typography
                      sx={theme => ({
                        fontSize: "0.75rem",
                        color: theme.palette.etc.text12,
                        fontWeight: 500
                      })}
                    >
                      구독자명
                    </Typography>

                    <TextField
                      value={keyword}
                      onChange={e => setKeyword(e.target.value)}
                      placeholder="구독자 ID/필명 검색"
                      size="small"
                      sx={theme => ({
                        height: 36,
                        "& .MuiOutlinedInput-root": {
                          width: 140,
                          height: 36,
                          borderRadius: "8px",
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#e5e5e5 !important"
                          },
                          "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#e5e5e5 !important"
                          },
                          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "#e5e5e5 !important",
                            boxShadow: "none"
                          },
                          "& .MuiOutlinedInput-input": {
                            padding: "0 10px !important",
                            textAlign: "left !important",
                            fontWeight: 500,
                            fontSize: "12px",
                            color: theme.palette.etc.text12
                          }
                        },
                        "& .MuiInputBase-root.Mui-focused": {
                          boxShadow: "none !important"
                        }
                      })}
                      onKeyDown={e => {
                        if (e.key === "Enter") handleSearch();
                      }}
                    />
                  </Stack>

                  <CustomSelect
                    label="상품 유형"
                    items={["전체", "정기월간"]}
                    defaultValue={productType}
                    width={120}
                    height={32}
                    onChange={val => setProductType(val)}
                    bordered
                    textSx={theme => ({
                      "& .MuiSelect-select": {
                        fontSize: "12px",
                        color: theme.palette.etc.text12
                      }
                    })}
                    // textSx={theme => ({ color: theme.palette.etc.text12 })}
                    bgColor={theme => theme.palette.etc.textWhite}
                  />

                  <Box display="flex" alignItems="center" gap={"8px"}>
                    <Typography sx={theme => ({ fontSize: "0.75rem", color: theme.palette.etc.text12, fontWeight: 500 })}>
                      구독상품
                    </Typography>
                    <Select
                      value={subscriptionProduct}
                      onChange={e => setSubscriptionProduct(e.target.value)}
                      displayEmpty
                      IconComponent={SelectIcon}
                      renderValue={selected => {
                        if (!selected || selected === "전체") return "전체";
                        const singleLine = selected.replace(/\n/g, " ");
                        return (
                          <span
                            style={{
                              display: "block",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              width: "100%"
                            }}
                          >
                            {singleLine}
                          </span>
                        );
                      }}
                      sx={theme => ({
                        width: "120px",
                        maxWidth: "120px",
                        height: 32,
                        ...theme.typography.variable.xsRegular140,
                        "& .MuiSelect-select": {
                          display: "flex",
                          alignItems: "center",
                          whiteSpace: "nowrap",
                          padding: "0 32px 0 8px !important",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          color: theme.palette.etc.text12
                        },
                        "& .MuiSelect-icon": {
                          right: 0,
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "24px"
                        },
                        "& .MuiOutlinedInput-notchedOutline": {
                          border: "1px solid #e5e5e5 !important",
                          borderRadius: "8px"
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#e5e5e5 !important"
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#e5e5e5 !important",
                          boxShadow: "none"
                        }
                      })}
                      MenuProps={{
                        disableScrollLock: true,
                        PaperProps: {
                          sx: {
                            width: "120px",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
                            "& .MuiMenuItem-root": {
                              fontSize: "14px",
                              fontWeight: 500,
                              lineHeight: "140%",
                              padding: "8px 12px",
                              "&:hover, &.Mui-selected, &.Mui-selected:hover": {
                                backgroundColor: "var(--gray-G12) !important"
                              }
                            }
                          }
                        },
                        anchorOrigin: {
                          vertical: "bottom",
                          horizontal: "left"
                        },
                        transformOrigin: {
                          vertical: "top",
                          horizontal: "left"
                        }
                      }}
                    >
                      <MenuItem value="전체">전체</MenuItem>

                      <MenuItem
                        value={`Standard(개인)\n월간 정기`}
                        sx={{
                          whiteSpace: "pre-line",
                          textAlign: "center",
                          justifyContent: "center",
                          display: "flex"
                        }}
                      >
                        Standard(개인){"\n"}월간 정기
                      </MenuItem>
                    </Select>
                  </Box>

                  <CustomSelect
                    label="구독유형"
                    items={["전체", "유료", "무료"]}
                    defaultValue={subscribeKind}
                    width={120}
                    height={32}
                    onChange={val => setSubscribeKind(val)}
                    bordered
                    textSx={theme => ({ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 })}
                  />
                </Stack>

                {/* 날짜 */}
                <Stack
                  display="flex"
                  alignItems="center"
                  direction={"row"}
                  gap={"14px"}
                  maxHeight={"32px"}
                  sx={{ flexWrap: "nowrap" }}
                >
                  <Stack
                    display="flex"
                    alignItems="center"
                    direction={"row"}
                    gap={"24px"}
                    maxHeight={"32px"}
                    sx={{ flexWrap: "nowrap" }}
                  >
                    <Stack display="flex" alignItems="center" direction={"row"} spacing={"10px"} maxHeight={"32px"}>
                      <Typography
                        sx={theme => ({
                          fontSize: "0.75rem",
                          color: theme.palette.etc.text12,
                          fontWeight: 500
                        })}
                      >
                        구독기간
                      </Typography>

                      <Stack direction="row" alignItems="center" spacing={"4px"}>
                        <CustomDatePicker selected={startDate} onChange={setStartDate} placeholder="" icon={CalendarSvgIcon} />

                        <Typography sx={theme => ({ fontSize: "0.75rem", color: theme.palette.etc.text12 })}>~</Typography>

                        <CustomDatePicker selected={endDate} onChange={setEndDate} placeholder="" icon={CalendarSvgIcon} />
                      </Stack>
                    </Stack>

                    <CustomSelect
                      label="구독상태"
                      items={["전체", "구독중", "해지예정"]}
                      defaultValue={subscribeStatus}
                      width={120}
                      height={32}
                      onChange={val => setSubscribeStatus(val)}
                      bordered
                      textSx={theme => ({ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 })}
                    />
                    <CustomSelect
                      label="결제상태"
                      items={["전체", "결제완료", "환불접수"]}
                      defaultValue={paymentStatus}
                      width={120}
                      height={32}
                      onChange={val => setPaymentStatus(val)}
                      bordered
                      textSx={theme => ({ ...theme.typography.variable.xsMedium150, color: theme.palette.etc.text12 })}
                    />
                  </Stack>
                  <CommonButton
                    text={"조회"}
                    onClick={handleSearch}
                    sx={theme => ({
                      bgcolor: theme.palette.brand.primary,
                      height: "32px"
                    })}
                    textSx={{
                      color: "#FFF",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      lineHeight: "100%"
                    }}
                    maxWidth={50}
                    maxHeight={32}
                  />
                </Stack>
              </>
            )}
          </Stack>
        </Stack>

        {/* 마지막 업데이트 */}
        <Stack
          direction={"row"}
          gap={1}
          alignItems={"center"}
          justifyContent={isMobile ? "flex-start" : "flex-end"}
          sx={{ pb: "6px", pt: "16px" }}
        >
          <Typography
            sx={theme => ({
              ...theme.typography.variable.xsRegular140,
              color: theme.palette.etc.text7,
              order: 2
            })}
          >
            마지막 업데이트 : {formatLastUpdated}
          </Typography>
          {!isMobile && (
            <CustomSelect
              label=""
              items={PAGE_OPTIONS}
              value={`${rowsPerPage}개 보기`}
              defaultValue="선택"
              onChange={handlePageSizeChange}
              width={100}
            />
          )}
        </Stack>

        {/* 테이블 영역 - 모바일에서 가로 스크롤 */}
        {channelSubscribers.length === 0 ? (
          <Box
            sx={theme => ({
              p: "20px 0",
              textAlign: "center",
              ...theme.typography.variable.defaultRegular160,
              ...(isMobile && { fontSize: "14px" })
            })}
          >
            구독자가 없습니다.
          </Box>
        ) : (
          <Box
            sx={{
              width: "100%",
              overflowX: isMobile ? "auto" : "visible",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                display: "none"
              }
            }}
          >
            <Box sx={{ minWidth: isMobile ? "900px" : "auto" }}>
              <Paper
                sx={theme => ({
                  border: `1px solid ${theme.palette.border.line3}`,
                  overflowX: "hidden"
                })}
              >
                {/* 헤더 */}
                <Box
                  sx={theme => ({
                    display: "grid",
                    gridTemplateColumns: GRID_TEMPLATE,
                    alignItems: "center",
                    height: 32,
                    bgcolor: theme.palette.gray.G12,
                    borderBottom: `1px solid ${theme.palette.border.line3}`
                  })}
                >
                  {HEADERS.map(header => (
                    <Box
                      key={header}
                      sx={theme => ({
                        ...theme.typography.variable.xsRegular120,
                        textAlign: "center",
                        whiteSpace: "nowrap"
                      })}
                    >
                      {header}
                    </Box>
                  ))}
                </Box>

                {/* 바디 */}
                {channelSubscribers.map(row => {
                  const display = row.userName || row.displayName;
                  const isFree = (row.subscribeKind && String(row.subscribeKind).includes("무료")) || !row.productName;

                  const productDisplay = isFree ? "-" : (row.productName ?? "-");

                  const paymentDisplay = isFree ? "-" : formatPaymentStatus(row.cancelYn, row.cancelAt);

                  return (
                    <Box
                      key={`${row.userId}-${row.createAt}`}
                      sx={theme => ({
                        display: "grid",
                        gridTemplateColumns: GRID_TEMPLATE,
                        alignItems: "center",
                        height: 40,
                        borderBottom: `1px solid ${theme.palette.border.line3}`,
                        "&:hover": { bgcolor: theme.palette.gray.G20 }
                      })}
                    >
                      {/* 구독자 ID/필명 */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          whiteSpace: "pre-line",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {display}
                      </Box>

                      {/* 구독유형 (상품명 / 무료면 -) */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          whiteSpace: "pre-line",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {formatProductName(productDisplay)}
                      </Box>

                      {/* 구독기간 */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          whiteSpace: "pre-line",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {formatPeriod(row.paymentCount)}
                      </Box>

                      {/* 구독 시작일 */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {formatDate(row.createAt)}
                      </Box>

                      {/* 구독상태(권한만료일) */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          whiteSpace: "pre-line",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {formatSubscribeStatus(row.subscribeYn)}
                      </Box>

                      {/* 결제상태 */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          whiteSpace: "pre-line",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {paymentDisplay}
                      </Box>

                      {/* 마지막 게시물 확인일 */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {formatDate(row.latestReadAt)}
                      </Box>

                      {/* 신규게시물알림수신 */}
                      <Box
                        sx={theme => ({
                          ...theme.typography.variable.xsRegular120,
                          textAlign: "center",
                          color: theme.palette.etc.text12
                        })}
                      >
                        {row.postNotiYn === "Y" ? "ON" : "OFF"}
                      </Box>
                    </Box>
                  );
                })}
              </Paper>
            </Box>
          </Box>
        )}
        {/* 서버 페이지네이션 */}
        <Stack direction="row" justifyContent="center" sx={{ pt: 2 }}>
          <CustomPagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            isMobile={isMobile}
          />
        </Stack>
      </Stack>
    </Stack>
  );
}
