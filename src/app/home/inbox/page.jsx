"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Box } from "@mui/material";

import useIsMobile from "@/hooks/useIsMobile";
import { useSession } from "next-auth/react";

import api from "@/utils/api";

import { InboxPagination, InboxPostList, InboxTabs } from "./_components";

const tabList = [
  { label: "받은 게시물", url: "mypost" },
  { label: "미디어 게시물", url: "mypost-media" },
  { label: "보관 게시물", url: "mypost-storage" }
];

export default function Inbox() {
  const { data: session, status } = useSession();
  const [selTabIndex, setSelTabIndex] = useState(0);
  const [paramsSort, setParamsSort] = useState("DESC");
  const [paramsSize, setParamsSize] = useState("");
  const [page, setPage] = useState(0);

  const [data, setData] = useState([]);
  const [channelAuthorList, setChannelAuthorList] = useState([]);
  const [selChannelAuthor, setSelChannelAuthor] = useState({});
  const [pageInfo, setPageInfo] = useState({ size: 10, number: 0, totalElements: 0, totalPages: 0 });
  const router = useRouter();

  const isMobile = useIsMobile();

  const fetchData = async () => {
    try {
      const url = `/${tabList[selTabIndex].url}`;

      const params = {
        page,
        size: paramsSize,
        sort: `${url},${paramsSort}`,
        ...(selChannelAuthor?.channelId ? { channelId: selChannelAuthor.channelId } : {})
      };

      const res = await api.get(url, {
        headers: { Authorization: `Bearer ${session.user.accessToken}` },
        params
      });

      const { returnCode, data } = res.data;
      if (returnCode === 200) {
        setData(data.content || []);
        setPageInfo({
          size: data.page.size,
          number: data.page.number,
          totalElements: data.page.totalElements,
          totalPages: data.page.totalPages
        });

        const channelRes = await api.get(`/${tabList[selTabIndex].url}/channel`, {
          headers: { Authorization: `Bearer ${session.user.accessToken}` }
        });

        if (channelRes.data.returnCode === 200) {
          setChannelAuthorList(channelRes.data.data || []);
        }
      }
    } catch (err) {
      console.error("게시물 조회 실패", err);
      setData([]);
    }
  };

  useEffect(() => {
    if (!session?.user.accessToken) return;
    fetchData();
  }, [session?.user.accessToken, selTabIndex, paramsSort, paramsSize, selChannelAuthor, page]);

  useEffect(() => {
    setSelChannelAuthor({});
    setPage(0);
  }, [selTabIndex]);

  // 비로그인시 라우트로 강제 이동했을 경우 막기
  if (status === "loading") return null;

  if (status === "unauthenticated" || !session?.user) {
    if (typeof window !== "undefined") {
      alert("접근 권한이 없습니다.");
      router.back();
    }
    return null;
  }

  return (
    <Box
      sx={{
        display: "flex",
        ...(isMobile && {
          height: "100%",
          width: "calc(100% + 44px)",
          marginLeft: isMobile ? "-22px" : 0,
          marginRight: isMobile ? "-22px" : 0
        })
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "720px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          ...(isMobile && { maxWidth: "auto" })
        }}
      >
        <InboxTabs
          selTabIndex={selTabIndex}
          setSelTabIndex={setSelTabIndex}
          selChannelAuthor={selChannelAuthor}
          setSelChannelAuthor={setSelChannelAuthor}
          paramsSort={paramsSort}
          setParamsSort={setParamsSort}
          paramsSize={paramsSize}
          setParamsSize={setParamsSize}
          channelAuthorList={channelAuthorList}
          setPage={setPage}
        />
        <Box
          id="inbox-scroll-body"
          sx={{
            flex: 1,
            minHeight: 0,
            ...(isMobile && {
              overflowY: "auto"
            })
          }}
        >
          <InboxPostList filteredData={data} selTabIndex={selTabIndex} refetch={fetchData} />
          <InboxPagination pageInfo={pageInfo} onChange={setPage} />
        </Box>
      </Box>
    </Box>
  );
}
