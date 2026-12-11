"use client";

import { useMemo, useState } from "react";

import { Box, Dialog, DialogContent, MenuItem, Select, Stack, Typography, useTheme } from "@mui/material";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";

import adminApis from "@/api/admin";
import { AdminGridCell, AdminGridColumHeader } from "@/app/admin/_components";
import { ChevronDown } from "lucide-react";

const SelectIcon = ({ ...props }) => <ChevronDown {...props} strokeWidth={1.5} size={20} stroke="var(--text-G7)" />;

export default function PrimeRequestTable({
  rows = [], // 서버에서 받은 이미 정렬되고 페이징된 데이터
  rowsPerPage = 10,
  currentPage = 1, // 외부에서 넘겨주는 현재 페이지 (1부터 시작)
  totalCount = 0, // 전체 아이템 수
  totalPages = 0, // 전체 페이지 수 (서버에서 받음)
  pagination = true,
  onPageChange, // 페이지 변경 시 콜백 (newPage는 1부터 시작)
  handleStatusChange // 상태 변경 시 콜백
}) {
  const theme = useTheme();

  // 서버에서 이미 페이징된 데이터를 받으므로 그대로 사용
  const pagedRows = Array.isArray(rows) ? rows : [];

  // 페이지 변경 핸들러
  const handlePageChange = (event, newPage) => {
    if (onPageChange) {
      onPageChange(newPage, rowsPerPage, null);
    }
  };

  const gridColumHeader = [
    // { key: "checkbox", content: <Checkbox />, flex: 0.3 },
    { key: "requestAt", content: "신청일", flex: 1 },
    { key: "channelName", content: "채널명", flex: 1 },
    { key: "channelCreateAt", content: "채널생성일", flex: 1.5 },
    { key: "postCount", content: "게시글", flex: 1 },
    { key: "subscribe", content: "구독자", flex: 1 },
    { key: "certificateIimage", content: "판매업 신고", flex: 1 },
    { key: "quasiInvestmentAdvice", content: "유사투자 자문업 신고", flex: 1 },
    { key: "result", content: "최종변경 시간", flex: 1 },
    // { key: "result", content: "상태", flex: 1 },
    { key: "resultYn", content: "처리상태", flex: 1 }
  ];
  const totalFlex = useMemo(() => gridColumHeader.reduce((sum, col) => sum + (col.flex || 1), 0), [gridColumHeader]);

  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState("");

  const handleCertImageClick = async row => {
    if (row.businessId) {
      try {
        const res = await adminApis.getPrimeUserImageResource(row.businessId);
        // devLog("info", "사업자등록증 조회 응답:", res);
        if (res?.data?.data) {
          // Base64 문자열 정리 (공백, 줄바꿈 제거)
          const base64String = String(res.data.data).trim().replace(/\s/g, "");
          setImageSrc(base64String);
          setImageModalOpen(true);
        }
      } catch (err) {
        console.error("사업자등록증 조회 실패", err);
      }
    }
  };

  const handleQuasiClick = async row => {
    if (row.quasiId) {
      try {
        const res = await adminApis.getPrimeUserImageResource(row.quasiId);
        // devLog("info", "유사투자자문업 신고서 조회 응답:", res);
        if (res?.data?.data) {
          // Base64 문자열 정리 (공백, 줄바꿈 제거)
          const base64String = String(res.data.data).trim().replace(/\s/g, "");
          setImageSrc(base64String);
          setImageModalOpen(true);
        }
      } catch (err) {
        console.error("유사투자자문업 신고서 조회 실패", err);
      }
    }
  };

  const selectOption = [
    { label: "승인", value: "Y" },
    { label: "반려", value: "N" },
    { label: "대기", value: "W" }
  ];

  const handleChannelClick = handle => {
    // 환경 변수 우선 사용
    let redirectBase = process.env.NEXT_PUBLIC_APPLICATION_URL;

    if (!redirectBase) {
      // 현재 도메인 확인
      const currentOrigin = window.location.origin;
      const currentHost = window.location.hostname;

      // admin 도메인이면 실제 애플리케이션 도메인으로 변환
      if (currentHost.includes("admin")) {
        // admin.example.com -> dev.example.com
        // prd-admin.example.com -> prd.example.com
        redirectBase = currentOrigin.replace("admin.", "");
      } else if (currentHost === "localhost" || currentHost === "127.0.0.1") {
        // 로컬 개발 환경이면 dev.example.com 사용
        redirectBase = "https://dev.example.com";
      } else {
        // 로컬 개발 환경이면 현재 origin 사용 (localhost:3000)
        redirectBase = currentOrigin;
      }
    }

    const url = `${redirectBase}/home/channel/${handle}`;
    window.open(url, "_blank");
  };

  return (
    <Stack sx={{ width: "100%", flex: 1, overflow: "hidden" }}>
      <Stack
        sx={{
          width: "100%",
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          border: theme.presets.createBorder(),
          borderRadius: "8px"
        }}
      >
        {/* 헤더 - sticky로 고정, 같은 스크롤 컨테이너 안에 */}
        <Stack
          direction="row"
          sx={theme => ({
            position: "sticky",
            top: 0,
            zIndex: 10,
            flexShrink: 0,
            bgcolor: theme.palette.etc.text8
          })}
        >
          {gridColumHeader.map(item => {
            return <AdminGridColumHeader key={item.key} label={item.content} flex={item.flex} totalFlex={totalFlex} />;
          })}
        </Stack>
        {/* 내부 내용 */}
        {pagedRows.map((row, index) => (
          <Stack
            key={row.id}
            sx={{
              borderRight: theme.presets.createBorder(),
              borderLeft: theme.presets.createBorder()
            }}
          >
            {/* 상단 줄 */}
            <Stack direction="row" sx={{ width: "100%", minHeight: "45.422px" }}>
              <AdminGridCell columnWidth={`${(gridColumHeader.find(item => item.key === "requestAt").flex / totalFlex) * 100}%`}>
                {row.requestAt}
              </AdminGridCell>
              <AdminGridCell
                columnWidth={`${(gridColumHeader.find(item => item.key === "channelName").flex / totalFlex) * 100}%`}
                isLink={true}
                onClick={() => handleChannelClick(row.handle)}
              >
                {row.channelName}
              </AdminGridCell>
              <AdminGridCell
                columnWidth={`${(gridColumHeader.find(item => item.key === "channelCreateAt").flex / totalFlex) * 100}%`}
              >
                {row.channelCreateAt}
              </AdminGridCell>
              <AdminGridCell columnWidth={`${(gridColumHeader.find(item => item.key === "postCount").flex / totalFlex) * 100}%`}>
                {row.postCount}
              </AdminGridCell>
              <AdminGridCell columnWidth={`${(gridColumHeader.find(item => item.key === "subscribe").flex / totalFlex) * 100}%`}>
                {row.subscribe}
              </AdminGridCell>
              {row.certificateIimage === "Y" ? (
                <AdminGridCell
                  columnWidth={`${(gridColumHeader.find(item => item.key === "certificateIimage").flex / totalFlex) * 100}%`}
                  isLink={true}
                  onClick={() => handleCertImageClick(row)}
                >
                  {row.certificateIimage}
                </AdminGridCell>
              ) : (
                <AdminGridCell
                  columnWidth={`${(gridColumHeader.find(item => item.key === "certificateIimage").flex / totalFlex) * 100}%`}
                >
                  {row.certificateIimage}
                </AdminGridCell>
              )}
              {row.quasiInvestmentAdvice === "Y" ? (
                <AdminGridCell
                  columnWidth={`${(gridColumHeader.find(item => item.key === "quasiInvestmentAdvice").flex / totalFlex) * 100}%`}
                  isLink={true}
                  onClick={() => handleQuasiClick(row)}
                >
                  {row.quasiInvestmentAdvice}
                </AdminGridCell>
              ) : (
                <AdminGridCell
                  columnWidth={`${(gridColumHeader.find(item => item.key === "quasiInvestmentAdvice").flex / totalFlex) * 100}%`}
                >
                  {row.quasiInvestmentAdvice}
                </AdminGridCell>
              )}

              {/* <AdminGridCell flex={gridColumHeader.find(item => item.key === "requestAt").flex}>{row.requestAt}</AdminGridCell> */}
              <AdminGridCell columnWidth={`${(gridColumHeader.find(item => item.key === "result").flex / totalFlex) * 100}%`}>
                {row.result}
              </AdminGridCell>
              <Box
                // columnWidth={`${(gridColumHeader.find(item => item.key === "resultYn").flex / totalFlex) * 100}%`}
                sx={{
                  width: `${(gridColumHeader.find(item => item.key === "resultYn").flex / totalFlex) * 100}%`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Select
                  value={row.resultYn}
                  onChange={e => handleStatusChange && handleStatusChange(row, e.target.value)}
                  IconComponent={SelectIcon}
                  sx={{
                    width: "100%",
                    maxWidth: "150px",
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: 400,
                    lineHeight: "150%",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: theme.presets.createBorder()
                    },
                    "& .MuiSelect-icon": {
                      right: 8,
                      top: "50%",
                      transform: "translateY(-50%)"
                    },
                    "& .MuiSelect-select": {
                      px: "12px",
                      py: "10px"
                    }
                  }}
                  MenuProps={{
                    PaperProps: { className: "select-menu-paper" },
                    MenuListProps: { className: "select-menu-list" }
                  }}
                >
                  {selectOption.map(opt => (
                    <MenuItem
                      key={opt.value}
                      value={opt.value}
                      sx={{
                        fontSize: "0.875rem",
                        fontWeight: 400,
                        lineHeight: "150%",
                        textAlign: "center",
                        justifyContent: "center"
                      }}
                    >
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
              <Dialog open={imageModalOpen} onClose={() => setImageModalOpen(false)} maxWidth="sm" fullWidth>
                <DialogContent sx={{ textAlign: "center" }}>
                  {imageSrc
                    ? (() => {
                        // URL인지 확인 (http://, https://, 또는 /로 시작하지만 Base64가 아닌 경우)
                        const isUrl =
                          imageSrc.startsWith("http://") ||
                          imageSrc.startsWith("https://") ||
                          (imageSrc.startsWith("/") && !imageSrc.startsWith("/9j/") && imageSrc.length < 100);

                        if (isUrl) {
                          // 일반 URL인 경우
                          return <img src={imageSrc} alt="cert file preview" style={{ maxWidth: "100%", maxHeight: "500px" }} />;
                        }

                        // Base64 문자열인 경우 - 이미지 타입 자동 감지
                        let mimeType = "image/jpeg"; // 기본값 (대부분 JPEG)
                        const base64Start = imageSrc.substring(0, 20);

                        if (base64Start.startsWith("/9j/4") || base64Start.startsWith("/9j/")) {
                          mimeType = "image/jpeg";
                        } else if (base64Start.startsWith("iVBORw0KGgo")) {
                          mimeType = "image/png";
                        } else if (base64Start.startsWith("R0lGODlh")) {
                          mimeType = "image/gif";
                        } else if (base64Start.startsWith("JVBERi0")) {
                          mimeType = "application/pdf";
                        }

                        const dataUrl = imageSrc.startsWith("data:") ? imageSrc : `data:${mimeType};base64,${imageSrc}`;

                        // PDF인 경우 iframe 사용
                        if (mimeType === "application/pdf") {
                          return (
                            <iframe
                              src={dataUrl}
                              title="cert pdf preview"
                              style={{ width: "100%", height: "500px", border: "none" }}
                            />
                          );
                        }

                        // 이미지인 경우 img 태그 사용
                        return (
                          <img
                            src={dataUrl}
                            alt="cert file preview"
                            style={{ maxWidth: "100%", maxHeight: "500px", objectFit: "contain" }}
                          />
                        );
                      })()
                    : null}
                </DialogContent>
              </Dialog>
            </Stack>

            {/* 하단 줄 */}
            <Stack
              direction={"row"}
              spacing={"20px"}
              sx={theme => ({
                backgroundColor: theme.palette.gray.G20,
                py: "6.5px",
                px: "20px",
                borderBottom: theme.presets.createBorder()
              })}
            >
              <Typography fontSize={13} color={theme => theme.palette.text.secondary}>
                콘텐츠 정보 : {row.contentInfo}
              </Typography>
              <Typography fontSize={13} color={theme => theme.palette.text.secondary}>
                판매유형 : {row.sellType}
              </Typography>
            </Stack>
            <Stack
              direction={"row"}
              spacing={"20px"}
              sx={theme => ({
                backgroundColor: theme.palette.gray.G20,
                py: "6.5px",
                px: "20px",
                borderBottom: theme.presets.createBorder()
              })}
            >
              <Typography fontSize={13} color={theme => theme.palette.text.secondary}>
                콘텐츠 소개 : {row.contentIntro}
              </Typography>
            </Stack>
            <Stack
              direction={"row"}
              spacing={"20px"}
              sx={theme => ({
                backgroundColor: theme.palette.gray.G20,
                py: "6.5px",
                px: "20px",
                borderBottom: theme.presets.createBorder()
              })}
            >
              <Typography fontSize={13} color={theme => theme.palette.text.secondary}>
                래퍼런스 : {row.reference}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Stack>

      {pagination && (
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={handlePageChange}
          variant="outlined"
          shape="rounded"
          sx={{
            alignSelf: "center",
            mt: 3
          }}
          renderItem={item => (
            <PaginationItem
              {...item}
              sx={{
                border: "none",
                "&.Mui-selected": {
                  bgcolor: "hsla(20, 71%, 47%, 1)",
                  color: "#fff"
                }
              }}
            />
          )}
        />
      )}
    </Stack>
  );
}
