"use client";

import Image from "next/image";
import parse from "html-react-parser"; // 추가
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import { formatKoreanDate } from "@/utils/date"; 
import useHomeStore from "@/store/homeStore";
import useSnackbarStore from "@/store/snackbarStore";
import useIsMobile from "@/hooks/useIsMobile";

export default function NoticeDetailModal({
  open,
  onClose,
  notice,
  noticeTypeMeta = {}
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const openPostModal = useHomeStore(s => s.openPostModal);
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);

  if (!notice) return null;

  const { channelNoticeType, subject, content, createAt, postTitle } = notice;
  
  const isReportNotice =
    channelNoticeType === "REPORT" ||
    noticeTypeMeta[channelNoticeType]?.type === "REPORT";

  if (!isReportNotice) {
    const headerTitle =
      channelNoticeType === "NOTICE"
        ? "공지사항"
        : (noticeTypeMeta[channelNoticeType]?.label ?? "이벤트/프로모션");
    
    return (
      <Dialog
        disableScrollLock={true}
        open={open}
        onClose={onClose}
        maxWidth={false}
        fullWidth={false}
        PaperProps={{
          sx: {
            position: "fixed",
            margin: 0,
            borderRadius: "20px",
            overflow: "hidden",
            zIndex: 130,

            ...(!isMobile && {
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "600px",
            }),

            ...(isMobile && {
              top: "auto",          
              left: "20px",
              right: "20px",
              bottom: "10px",       
              transform: "none",    
              width: "auto",
              maxWidth: "none",
              maxHeight: "calc(100dvh - 20px)",
            }),
          }
        }}
      >
        {/* 상단 바 */}
        <DialogTitle
          sx={{
            borderBottom: theme.presets.createBorder(),
            ...theme.layouts.flexContainerBetween,
            p: "18px 20px"
          }}
        >
          <Stack spacing="6px">
            <Typography sx={{ ...theme.typography.variable.lgBold150, fontSize: isMobile ? "1rem" : "1.125rem", color: theme.palette.etc.text5 }}>
              {headerTitle}
            </Typography>
  
            <Typography
              sx={{
                ...theme.typography.variable.smRegular140, 
                color: theme.palette.etc.text8
              }}
            >
              {formatKoreanDate(createAt)}
            </Typography>
          </Stack>
  
          <Button
            onClick={onClose}
            variant="text"
            sx={{
              width: "24px",
              height: "24px",
              ...theme.layouts.flexContainerCenter,
              "&:hover": { backgroundColor: "#ddd" },
              minWidth: 0
            }}
          >
            <Image src="/icon-close-gray.svg" alt="닫기" width={20} height={20} />
          </Button>
        </DialogTitle>
  
        {/* 본문 */}
        <DialogContent sx={{ p: 0 }}>
          <Stack spacing="14px" sx={{ p: "20px" }}>
            {subject && (
              <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>
                {subject}
              </Typography>
            )}
  
            {/* HTML 콘텐츠 파싱 */}
            <Box
              sx={{
                ...theme.typography.variable.smRegular140,
                color: theme.palette.etc.text5,
                "& p": {
                  margin: 0,
                  marginBottom: "8px"
                },
                "& img": {
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  marginTop: "8px",
                  marginBottom: "8px"
                }
              }}
            >
              {content ? parse(content) : ""}
            </Box>
          </Stack>
        </DialogContent>
      </Dialog>
    );
  }

  // 아래는 신고(REPORT) 타입일 때 기존 로직 유지
  const {
    problemText,
    channelText,
    visibilityText,
    revenueText,
    postPreviewTitle,
    postPreviewTime,
    postPreviewSnippet,
  } = notice?.reportDetail || {};

  const receivedAtText = formatKoreanDate(createAt);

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
          width: "720px",
          overflow: "hidden",
          zIndex: 130,
          ...(isMobile && {
            top: "auto",                 
            bottom: "10px",              
            left: "50%",
            right: "auto",
            transform: "translateX(-50%)", 
            width: "calc(100% - 40px)",    
            maxWidth: "calc(100% - 40px)",
            maxHeight: "640px",
          }),
        }
      }}
    >
      {/* 상단: 게시물 제목 + 접수 날짜 */}
      <DialogTitle
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexContainerBetween,
          p: isMobile ? "30px" : "18px 20px",
          alignItems: "flex-start"
        }}
      >
        <Stack spacing={isMobile ? "10px" : "4px"}>
          <Typography 
            sx={{ ...theme.typography.variable.defaultBold140, fontWeight: isMobile ? 400 : 600 }}
            onClick={() => {
              if (!notice.postId) {
                showSnackbar("게시물 ID가 존재하지 않습니다.", "error");
                return;
              }
              openPostModal(`/post/${notice.postId}`, {});
            }}
          >
            게시물 제목: {subject || '-'}
          </Typography>
          <Typography
            sx={{
              ...theme.typography.variable.smRegular140,
              color: theme.palette.etc.text8
            }}
          >
            접수 날짜 : {receivedAtText}
          </Typography>
        </Stack>

        <Button
          onClick={onClose}
          variant="text"
          sx={{
            width: "24px",
            height: "24px",
            ...theme.layouts.flexContainerCenter,
            "&:hover": { backgroundColor: "#ddd" },
            minWidth: 0
          }}
        >
          <Image src="/icon-close-gray.svg" alt="닫기" width={20} height={20} />
        </Button>
      </DialogTitle>

      {/* 본문: 좌측 문제 설명, 우측 게시물 요약 카드 */}
      <DialogContent sx={{ p: 0 }}>
        <Stack sx={{ p: isMobile ? "30px" : "20px", gap: "20px" }}>
          {/* 게시글 + 발생한 문제를 담는 한 덩어리 박스 */}
          <Box
            sx={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              borderRadius: "12px",
              gap: "20px",
            }}
          > 
            {/* 발생한 문제 */}
            <Stack flex={2} spacing={isMobile ? "10px" : 2}>
              <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>
                발생한 문제
              </Typography>
              {/* HTML 콘텐츠 파싱 */}
              <Box
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text5,
                  lineHeight: 1.6,
                  "& p": {
                    margin: 0,
                    marginBottom: "8px"
                  },
                  "& img": {
                    maxWidth: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    marginTop: "8px",
                    marginBottom: "8px"
                  }
                }}
              >
                {content ? parse(content) : "이 게시물은 게시할 수 없습니다. 게시물에 대한 저작권 침해 신고는 채널에 영향을 미치지 않습니다."}
              </Box>
            </Stack>
            
            {/* 게시물 미리보기 카드 */}
            <Box
              sx={{
                flex: 1.2,
                borderRadius: "12px",
                display: "flex",
                flexDirection: isMobile ? "row" : "column",
                gap: isMobile ? "12px" : "4px",
                ...(isMobile
                  ? {
                      width: "100%",
                      maxWidth: "none",
                      maxHeight: "none",
                    }
                  : {
                      maxWidth: "150px",
                      maxHeight: "131px",
                    }),
              }}
              onClick={() => {
                if (!notice.postId) {
                  showSnackbar("게시물 ID가 존재하지 않습니다.", "error");
                  return;
                }
                openPostModal(`/post/${notice.postId}`, {});
              }}
            >
              {/* 썸네일 */}
              <Box
                sx={{
                  ...(isMobile
                    ? {
                        flex: 1,
                        width: "auto",
                        height: "88px",
                      }
                    : {
                        width: "150px",
                        height: "88px",
                      }),
                  borderRadius: "8px",
                  bgcolor: theme.palette.gray.G5,
                  overflow: "hidden",
                  mb: isMobile ? 0 : 1,
                }}
              >
                {notice?.reportDetail?.thumbnail}
              </Box>
              <Box
                sx={{
                  flex: 1,              
                  minWidth: 0,          
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "4px",
                }}
              >
                {/* 제목 */}
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular140,
                    color: theme.palette.etc.text5
                  }}
                >
                  {postPreviewTitle || subject || '-'}
                </Typography>

                {/* 날짜 */}
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular140,
                    color: theme.palette.etc.text5
                  }}
                >
                  {postPreviewTime ? formatKoreanDate(postPreviewTime) : receivedAtText}
                </Typography>
              </Box>

              {/* 요약 */}
              {postPreviewSnippet && (
                <Typography
                  sx={{
                    ...theme.typography.variable.xsRegular150,
                    color: theme.palette.etc.text5,
                    lineHeight: 1.5,
                    mt: 1
                  }}
                >
                  {postPreviewSnippet}
                </Typography>
              )}
            </Box>
          </Box>

          {/* 아래 3개 : 채널 / 공개상태 / 수익창출 */}
          <Stack spacing={"30px"}>
            {/* 채널 */}
            <Stack spacing={0.5}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Image src="/icon-circleCheck-orange.svg" alt="" width={24} height={24} />
                <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>
                  채널
                </Typography>
              </Stack>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text5,
                  pl: isMobile ? 0 : "20px"
                }}
              >
                {channelText || "게시물에 대한 저작권 침해 신고는 채널에 영향을 미치지 않습니다. 이는 저작권 위반 경고가 아닙니다."}
              </Typography>
            </Stack>

            {/* 공개상태 */}
            <Stack spacing={0.5}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Image src="/icon-circleCheck-orange.svg" alt="" width={24} height={24} />
                <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>
                  공개상태
                </Typography>
              </Stack>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text5,
                  pl: isMobile ? 0 : "20px"
                }}
              >
                {visibilityText || "공개 제한이 없습니다."}
              </Typography>
            </Stack>

            {/* 수익창출 */}
            <Stack spacing={0.5} mb="10px">
              <Stack direction="row" spacing={1} alignItems="center">
                <Image src="/icon-dismiss-red.svg" alt="" width={24} height={24} />
                <Typography sx={{ ...theme.typography.variable.defaultBold140 }}>
                  수익창출
                </Typography>
              </Stack>
              <Typography
                sx={{
                  ...theme.typography.variable.smRegular140,
                  color: theme.palette.etc.text5,
                  pl: isMobile ? 0 : "20px"
                }}
              >
                {revenueText || "데모캐스트 Prime 채널 운영자가 아니므로, 해당사항이 없습니다."}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}