import { useState } from "react";

import Image from "next/image";

import { Box, Button, Dialog, DialogContent, DialogTitle, Stack, Typography, useTheme } from "@mui/material";

import dayjs from "dayjs";
import parse from "html-react-parser";

import useHomeStore from "@/store/homeStore";

export default function WritePreview({ previewContent }) {
  const theme = useTheme();
  const closePreview = useHomeStore(state => state.closePreview);
  const isPreviewState = useHomeStore(state => state.isPreviewState);
  const [mode, setMode] = useState("pc");
  if (!previewContent) return null;

  const { title, content } = previewContent;
  return (
    <Dialog
      open={isPreviewState}
      onClose={closePreview}
      maxWidth
      fullWidth
      PaperProps={{
        sx: {
          position: "fixed",
          inset: 20,
          margin: 0,
          width: "calc(100svw - 40px)",
          maxHeight: "calc(100vh - 40px)",
          ...theme.layouts.flexColumn,
          overflow: "hidden",
          zIndex: 60,
          borderRadius: "20px"
        }
      }}
    >
      <DialogTitle
        sx={{
          borderBottom: theme.presets.createBorder(),
          ...theme.layouts.flexContainerBetween,
          gap: "10px",
          minHeight: "80px",
          maxHeight: "80px",
          boxSizing: "border-box"
        }}
      >
        <Box
          sx={{
            ...theme.layouts.flexContainerCenter,
            boxSizing: "border-box",
            borderRadius: "8px",
            overflow: "hidden"
          }}
        >
          <Button
            variant="text"
            onClick={() => setMode("mobile")}
            sx={{
              backgroundColor: mode === "mobile" ? theme.palette.brand.primary : "#E0E0E0",
              color: mode === "mobile" ? "#fff" : theme.palette.etc.text7,
              padding: "6px",
              width: "100px",
              height: "40px",
              borderRadius: 0,
              transition: "all 0.2s ease",
              "&:hover": {
                color: "#fff",
                backgroundColor: theme.palette.brand.primary
              }
            }}
          >
            모바일
          </Button>

          <Button
            variant="text"
            onClick={() => setMode("pc")}
            sx={{
              backgroundColor: mode === "pc" ? theme.palette.brand.primary : "#E0E0E0",
              color: mode === "pc" ? "#fff" : theme.palette.etc.text7,
              padding: "6px",
              width: "100px",
              height: "40px",
              borderRadius: 0,
              transition: "all 0.2s ease",
              "&:hover": {
                color: "#fff",
                backgroundColor: theme.palette.brand.primary
              }
            }}
          >
            PC
          </Button>
        </Box>

        <Button
          variant="default"
          onClick={() => closePreview()}
          sx={{ height: "34px", ...theme.typography.variable.smMedium100 }}
        >
          확인
        </Button>
      </DialogTitle>

      <DialogContent
        sx={{
          position: "relative",
          ...theme.layouts.flexContainerCenter,
          backgroundColor: theme.palette.background.paper
        }}
      >
        <Stack
          sx={{
            width: mode === "mobile" ? "330px" : "1040px",
            height: mode === "mobile" ? "720px" : "650px",
            borderRadius: "12px",
            padding: mode === "mobile" ? "120px 20px 0" : "90px 40px",
            transition: "all 0.3s ease, opacity 0.6s ease-in-out",
            backgroundImage: `url(${mode === "mobile" ? "/img-mobile.png" : "/img-pc.png"})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            opacity: 1,
            animation: "fadeIn 0.6s ease-in-out",
            boxShadow: "0px 10px 20px 0px #00000026",
            borderRadius: mode === "mobile" ? "50px" : "10px",
            boxSizing: "border-box",
            overflow: "hidden",
            ...(mode === "pc" && {
              display: "flex"
            }),
            "@keyframes fadeIn": {
              from: { opacity: 0 },
              to: { opacity: 1 }
            }
          }}
        >
          <Box
            sx={{
              ...theme.layouts.flexColumnStart,
              gap: "16px",
              maxHeight: mode === "mobile" ? "580px" : "470px",
              boxSizing: "border-box",
              overflow: "hidden",
              ...(mode === "pc" && {
                width: "630px",
                margin: "0 auto",
                paddingBottom: "20px",
                borderBottom: theme.presets.createBorder(),
                boxSizing: "border-box"
              }),
              ...(mode === "mobile" && {
                borderBottomLeftRadius: "30px",
                borderBottomRightRadius: "30px"
              }),
              "& img": {
                maxWidth: "100%",
                height: "auto",
                display: "block",
                borderRadius: "10px",
                margin: "12px 0"
              },
              "& iframe": {
                maxWidth: "100%",
                width: "100%",
                height: mode === "mobile" ? "200px" : "630px",
                border: "none",
                display: "block",
                margin: "12px 0"
              }
            }}
          >
            <Typography
              sx={{
                ...theme.typography.variable.xxxxlBold150,
                marginBottom: "4px"
              }}
            >
              {title}
            </Typography>

            <Stack
              direction="row"
              sx={{ gap: "8px", paddingBottom: "20px", borderBottom: theme.presets.createBorder(), width: "100%" }}
            >
              <Box sx={{ width: 32, height: 32, borderRadius: "100%", backgroundColor: "#D9D9D9" }} />
              <Stack sx={{ ...theme.layouts.flexColumn, gap: "6px" }}>
                <Box sx={{ ...theme.layouts.flexAlignCenter, gap: "8px" }}>
                  <Typography sx={{ ...theme.typography.variable.xsMedium120 }}>채널명, 필명</Typography>
                  <Image src="/icon-premium-badge.svg" alt="유료회원 아이콘" width={14} height={14} />
                </Box>
                <Typography sx={{ ...theme.typography.variable.xsRegular100, color: theme.palette.etc.text7 }}>
                  {dayjs(new Date()).add(9, "hour").format("YYYY. MM. DD. A h:mm")}
                </Typography>
              </Stack>
            </Stack>

            <Box
              sx={{
                lineHeight: 1.8,
                fontSize: mode === "mobile" ? "14px" : "16px"
              }}
            >
              {parse(content || "")}
            </Box>
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
