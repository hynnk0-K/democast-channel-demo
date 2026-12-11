import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { Box, Stack, Typography } from "@mui/material";

import { PostItem } from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";

import useDashboardStore from "@/store/dashboardStore";

export default function PostList({ onViewAll, onEditPost }) {
  const isMobile = useIsMobile();
  const router = useRouter();
  const pathname = usePathname();
  const { channelPost } = useDashboardStore();

  const segments = pathname.split("/").filter(Boolean);
  const channelId = segments[segments.length - 1];
  const isPrime = pathname.includes("/home/dashboard/prime/");
  const basePath = isPrime ? "/home/dashboard/prime" : "/home/dashboard";

  const handleViewAll = () => {
    router.push(`${basePath}/${channelId}?tab=1`);
  };

  // 최신 3개만 가져오기
  const recentPosts = channelPost.slice(0, 3);

  return (
    <Stack spacing={isMobile ? "12px" : "10px"}>
      <Stack direction="row" justifyContent="space-between">
        <Typography
          sx={theme => ({
            fontSize: "1.25rem",
            fontWeight: 700,
            lineHeight: "140%",
            color: theme.palette.etc.textBlack
          })}
        >
          게시물
        </Typography>
        <Stack
          direction="row"
          spacing={0.5}
          alignItems="center"
          sx={{ cursor: "pointer", userSelect: "none" }}
          onClick={() => onViewAll && onViewAll()}
          role="button"
          aria-label="게시물 관리 전체보기"
        >
          <Typography
            sx={theme => ({
              fontSize: isMobile ? "0.8125rem" : "0.875rem",
              ...theme.typography.smRegular140,
              color: theme.palette.etc.text8
            })}
          >
            전체보기
          </Typography>
          <Box sx={{ height: "100%", display: "flex", alignItems: "center" }}>
            <Image src="/RightArrowGrey.png" alt="arrow" width={18} height={18} />
          </Box>
        </Stack>
      </Stack>
      <Stack>
        <Box
          sx={theme => ({
            border: `1px solid ${theme.palette.border.line3}`,
            borderRadius: "10px",
            p: isMobile ? 2 : 3,
            overflowX: isMobile ? "auto" : "visible",
            "&::-webkit-scrollbar": {
              display: "none",
              height: 0
            },
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          })}
        >
          <Box
            sx={{
              minWidth: isMobile ? "600px" : "auto",
              width: "100%"
            }}
          >
            {recentPosts.length > 0 ? (
              recentPosts.map((post, index) => (
                <PostItem
                  key={index}
                  postId={post.postId}
                  title={post.title}
                  content={post.content}
                  type={post.mediaYn === "Y" ? "동영상" : "텍스트"}
                  status={post.openYn === "Y" ? "공개" : "비공개"}
                  date={new Date(post.createAt).toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit"
                  })}
                  view={post.view}
                  comment={post.commentCount}
                  like={post.like}
                  selectable={false}
                  clickable={true}
                  showMembershipType={false}
                  onEditClick={postId => onEditPost?.(postId)}
                  isMobile={isMobile}
                />
              ))
            ) : (
              <Typography sx={{ fontSize: "0.875rem", color: "gray" }}>게시물이 없습니다.</Typography>
            )}
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
}
