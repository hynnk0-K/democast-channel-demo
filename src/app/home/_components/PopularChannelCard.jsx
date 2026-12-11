import Image from "next/image";
import { useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";

export default function PopularChannelCard({ channel, onSubscribe }) {
  const theme = useTheme();
  const router = useRouter();
  const isMobile = useIsMobile();

  let finalSrc = "/img-channel-default.png";

  if (channel?.channelImage) {
    if (channel.channelImage.startsWith("http")) {
      finalSrc = channel.channelImage;
    } else {
      finalSrc = `data:image/png;base64,${channel.channelImage}`;
    }
  } else if (channel.channelImage) {
    if (channel.channelImage.startsWith("http")) {
      finalSrc = channel.channelImage;
    } else {
      finalSrc = `data:image/png;base64,${channel.channelImage}`;
    }
  }

  const handleSubscribe = async () => {
    if (onSubscribe) {
      await onSubscribe(channel.channelId, channel.channelName, channel.userGrade);
    }
  };

  return (
    <Stack
      sx={{
        flexShrink: 0,
        borderRadius: "10px",
        width: "100%",
        height: isMobile ? "100%" : "234px",
        padding: isMobile ? "12px 10px" : "16px",
        boxSizing: "border-box",
        ...theme.layouts.flexContainerCenter,
        gap: isMobile ? "15px" : "20px",
        border: theme.presets.createBorder(),
        boxSizing: "border-box"
      }}
    >
      <Box
        sx={{
          width: isMobile ? "70px" : "100px",
          height: isMobile ? "70px" : "100px",
          position: "relative",
          borderRadius: "100%",
          overflow: "hidden",
          cursor: "pointer",
          flexShrink: 0
        }}
        onClick={() => router.push(`/home/channel/${channel.handle}`)}
      >
        <Image src={finalSrc} alt="게시물 썸네일" fill style={{ objectFit: "cover" }} priority />
      </Box>

      <Stack sx={{ gap: isMobile ? "8px" : "10px", width: "100%", alignItems: "center" }}>
        <Stack direction="row" sx={{ ...theme.layouts.flexContainerCenter, ...theme.typography.variable.smBold100 }}>
          <Typography
            variant="inherit"
            className="text-max-1line"
            sx={{
              fontSize: isMobile ? "0.875rem" : "0.875rem",
              textAlign: "center",
              cursor: "pointer"
            }}
            onClick={() => router.push(`/home/channel/${channel.handle}`)}
          >
            {channel.channelName}
          </Typography>
          <Typography variant="inherit" className="text-max-1line">
            {channel.name ? `,${channel.name}` : ""}
          </Typography>
        </Stack>
        <Typography
          sx={{
            ...theme.typography.variable.smRegular100,
            fontSize: isMobile ? "0.75rem" : "0.875rem",
            color: theme.palette.etc.text8,
            textAlign: "center"
          }}
        >
          {channel.handle}
        </Typography>

        <Button
          variant="default"
          onClick={handleSubscribe}
          sx={theme => ({
            ...theme.typography.variable.xsBold100,
            p: isMobile ? "none" : "auto",
            width: "100%",
            backgroundColor: channel.isSubscribe === "Y" ? theme.palette.gray.G22 : theme.palette.brand.primary,
            color: "#fff",
            borderRadius: "10px",
            height: isMobile ? "30px" : "32px",
            transition: "all 0.2s ease",

            ...(channel.isSubscribe === "Y"
              ? {
                  "&:hover": {
                    backgroundColor: theme.palette.gray.G30
                  }
                }
              : {})
          })}
        >
          {channel.isSubscribe === "Y" ? "구독취소" : "구독하기"}
        </Button>
      </Stack>
    </Stack>
  );
}
