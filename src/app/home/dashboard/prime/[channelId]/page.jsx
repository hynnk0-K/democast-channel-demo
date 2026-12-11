"use client";

import { useCallback, useEffect, useState } from "react";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { CommonTabs } from "@/components/common";
import CommonModal from "@/components/common/CommonModal";
import PostModal from "@/components/common/PostModal";

import {
  ManageComment,
  PostManageTable,
  PrimeAnalysis,
  PrimeChannelDashBoard,
  PrimeManageSubscriber,
  PrimeModal,
  PrimeSales,
  ProductRegisterModal,
  WriteModal
} from "@/app/home/dashboard/_components";
import useIsMobile from "@/hooks/useIsMobile";

import useAdminStore from "@/store/adminStore";
import useAuthStore from "@/store/authStore";
import useClipboardStore from "@/store/clipboardStore";
import useDashboardStore from "@/store/dashboardStore";
import useHomeStore from "@/store/homeStore";
import usePageTitleStore from "@/store/pageTitleStore";
import useSnackbarStore from "@/store/snackbarStore";

import { devLog } from "@/utils/log";

export default function PrimeDashBoardPage() {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const router = useRouter();
  const params = useParams();
  const channelId = Number(params.channelId);

  //  Store 
  const { channelList, userId } = useAuthStore();
  const { today } = useAdminStore();
  const { pathToCopy, clearPathToCopy } = useClipboardStore();
  const setPageTitle = usePageTitleStore(state => state.setPageTitle);

  const {
    // 상태
    profileData,
    channelComments,
    commentPageMeta,
    posts,
    postPageMeta,
    pushHistories,
    pushPageMeta,
    pushRemain,
    recentChannelPost,
    products,
    productPageMeta,
    statistics30Days,
    // 액션
    fetchDashboard,
    fetchPosts,
    deletePosts,
    fetchComments,
    deleteComments,
    fetchSubscribers,
    fetchPushHistories,
    fetchPushStock,
    sendPush,
    fetchProducts,
    registerProduct,
    updateSaleYn,
    fetchStatistics30Days,
    setAlarmList
  } = useDashboardStore();

  const handle = profileData.handle;

  //  Local State 
  const [selectedTab, setSelectedTab] = useState(0);
  const [latestPost, setLatestPost] = useState(null);

  // 게시물 관리 필터
  const [pmPage, setPmPage] = useState(1);
  const [pmSize, setPmSize] = useState(10);
  const [pmType, setPmType] = useState("전체");
  const [pmMembership, setPmMembership] = useState("열람권한");

  // 푸시 관리
  const [pushPage, setPushPage] = useState(1);
  const [pushSize, setPushSize] = useState(10);
  const [pushConfirmOpen, setPushConfirmOpen] = useState(false);
  const [pushSendCount, setPushSendCount] = useState(0);

  // 글쓰기/수정 모달
  const [writeOpen, setWriteOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState(null);

  // 게시물 삭제 확인
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingIds, setPendingIds] = useState([]);

  // 댓글 삭제 확인
  const [confirmCommentOpen, setConfirmCommentOpen] = useState(false);
  const [pendingCommentIds, setPendingCommentIds] = useState([]);

  // 상품 관리
  const [productPage, setProductPage] = useState(1);
  const [productSize, setProductSize] = useState(10);
  const [saleYnFilter, setSaleYnFilter] = useState("Y");
  const [registerOpen, setRegisterOpen] = useState(false);

  // 모달 상태
  const [status, setStatus] = useState("");
  const [statusModalOpen, setStatusModalOpen] = useState(false);

  //  상수 
  const tabItems = [
    { title: "홈" },
    { title: "게시물 관리" },
    { title: "댓글 관리" },
    { title: "구독자 관리" },
    { title: "판매관리" },
    { title: "매출분석" }
  ];

  //  유틸 함수 
  const mapTypeToMediaYn = t => (t === "동영상" ? "Y" : t === "텍스트" ? "N" : "");
  const mapMembershipToParam = m => (m === "무료" ? "FREE_MEMBER" : m === "회원" ? "MEMBER" : m === "비회원" ? "NON_MEMBER" : "");

  //  페이지 타이틀 설정 
  useEffect(() => {
    const currentChannel = channelList.find(channel => channel.channelId === channelId);
    const channelTitle = currentChannel?.name || "채널 이름 없음";
    setPageTitle(channelTitle);
  }, [channelId, channelList, setPageTitle]);

  //  초기 데이터 로드 
  useEffect(() => {
    if (channelId) {
      fetchDashboard(channelId);
    }
  }, [channelId, fetchDashboard]);

  // 최신 게시물 설정
  useEffect(() => {
    if (recentChannelPost) {
      setLatestPost(recentChannelPost);
    }
  }, [recentChannelPost]);

  //  게시물 관리 
  const fetchChannelPosts = useCallback(async () => {
    if (channelId === undefined || channelId === null) return;

    const mediaYn = mapTypeToMediaYn(pmType);
    const membershipType = mapMembershipToParam(pmMembership);

    await fetchPosts({
      channelId,
      page: Math.max(pmPage - 1, 0),
      size: pmSize,
      sort: "createAt,DESC",
      mediaYn: mediaYn || null,
      membershipType: membershipType || null
    });
  }, [channelId, pmPage, pmSize, pmType, pmMembership, fetchPosts]);

  useEffect(() => {
    fetchPushStock(channelId);
    fetchChannelPosts();
    fetchPushHistories({ page: Math.max(pushPage - 1, 0), size: pushSize });
  }, [selectedTab, fetchChannelPosts, fetchPushHistories, fetchPushStock, channelId, pushPage, pushSize]);

  const openDeleteConfirm = ids => {
    if (!ids?.length) return;
    setPendingIds(ids);
    setConfirmOpen(true);
  };

  const handleDeletePosts = async (postIds = []) => {
    if (!postIds.length) return;
    try {
      await deletePosts(postIds);
      await fetchDashboard(channelId);
      useSnackbarStore.getState().showSnackbar("삭제되었습니다.", "success");
    } catch (e) {
      console.error(e);
      useSnackbarStore.getState().showSnackbar("삭제 중 오류가 발생했습니다.", "error");
    }
  };

  const handleOpenEditPost = postId => {
    setEditingPostId(postId);
    setWriteOpen(true);
  };

  //  푸시 알림 
  const handlePushPageSizeChange = size => {
    setPushSize(size);
    setPushPage(1);
  };

  const handleSendPush = async (postIds = []) => {
    if (!postIds.length) {
      useSnackbarStore.getState().showSnackbar("푸시알림을 보낼 게시물을 선택해주세요.", "error");
      return;
    }

    try {
      await sendPush(postIds);
      setPushSendCount(postIds.length);
      setPushConfirmOpen(true);
    } catch (e) {
      devLog("error", "푸시 발송 실패", e);
      
      if (e.code === 902 || e.message?.includes("구매가 필요")) {
        useSnackbarStore.getState().showSnackbar(e.message, "error");
      } else {
        useSnackbarStore.getState().showSnackbar("푸시 발송 중 오류가 발생했습니다.", "error");
      }
    }
  };

  //  댓글 관리 
  useEffect(() => {
    if (selectedTab === 2) {
      fetchComments({ channelId, page: 0, size: 10, sort: "createAt,DESC" });
    }
  }, [selectedTab, channelId, userId, fetchComments]);

  const handleCommentPageChange = (page, pageSize = commentPageMeta.size) => {
    fetchComments({ channelId, page: page - 1, size: pageSize });
  };

  const handleDeleteComments = async (commentIds = []) => {
    if (!commentIds.length) return;

    try {
      await deleteComments({ channelId, commentIds });
      useSnackbarStore.getState().showSnackbar("삭제되었습니다.", "success");
    } catch (e) {
      console.error(e);
      useSnackbarStore.getState().showSnackbar("삭제 중 오류가 발생했습니다.", "error");
    }
  };

  const requestDeleteComments = (ids = []) => {
    if (!ids.length) return;
    setPendingCommentIds(ids);
    setConfirmCommentOpen(true);
  };

  //  구독자 관리 
  useEffect(() => {
    if (selectedTab === 3) {
      fetchSubscribers({ channelId });
    }
  }, [selectedTab, channelId, fetchSubscribers]);

  //  상품 관리 
  const loadProducts = useCallback(async () => {
    if (channelId === undefined || channelId === null) return;

    await fetchProducts({
      channelId,
      saleYn: saleYnFilter,
      page: Math.max(productPage - 1, 0),
      size: productSize
    });
  }, [channelId, saleYnFilter, productPage, productSize, fetchProducts]);

  useEffect(() => {
    if (selectedTab === 4) {
      loadProducts();
    }
  }, [selectedTab, loadProducts]);

  const handleChangeStatus = async (productId, nextSaleYn) => {
    try {
      await updateSaleYn(productId, nextSaleYn);
      useSnackbarStore
        .getState()
        .showSnackbar(nextSaleYn === "Y" ? "판매중으로 변경했습니다." : "판매중지로 변경했습니다.", "success");
      loadProducts();
    } catch (e) {
      devLog("error", "판매여부 변경 실패", e);
      useSnackbarStore.getState().showSnackbar("판매 여부 변경 중 오류가 발생했습니다.", "error");
    }
  };

  const handleRegisterProduct = async form => {
    try {
      await registerProduct({
        channelId,
        productType: form.productType,
        subscriptionType: form.subscriptionType,
        originalPrice: Number(form.originalPrice || 0),
        discountPrice: Number(form.discountPrice || 0),
        saleStartDate: form.saleStartDate,
        saleEndDate: form.saleEndDate,
        saleQuantity: Number(form.saleQuantity || 0),
        saleYn: form.saleYn,
        description: form.description
      });

      useSnackbarStore.getState().showSnackbar("상품이 등록되었습니다.", "success");
      setRegisterOpen(false);
      loadProducts();
    } catch (e) {
      devLog("error", "상품 등록 실패", e);
      useSnackbarStore.getState().showSnackbar("상품 등록 중 오류가 발생했습니다.", "error");
    }
  };

  //  매출 분석 
  useEffect(() => {
    if (selectedTab === 5) {
      fetchStatistics30Days(channelId);
    }
  }, [selectedTab, channelId, fetchStatistics30Days]);

  //  클립보드 복사 
  const copyFromModal = () => {
    if (!pathToCopy || typeof pathToCopy !== "string" || pathToCopy.trim() === "") return;

    const fullUrl = pathToCopy.startsWith("http") ? pathToCopy : `${window.location.origin}${pathToCopy}`;
    performClipboardCopy(fullUrl);
    clearPathToCopy();
  };

  const performClipboardCopy = text => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();

    try {
      document.addEventListener("copy", event => {
        event.preventDefault();
        event.clipboardData.setData("text/plain", text);
      });

      const result = document.execCommand("copy");
      document.body.removeChild(textarea);

      if (result) {
        setTimeout(() => {
          alert(` 링크가 복사되었습니다!\n\n${text}`);
        }, 100);
      } else {
        alert(" 복사에 실패했습니다.");
      }
    } catch (e) {
      document.body.removeChild(textarea);
      console.error("Clipboard Error", e);
      alert(" 복사 중 오류가 발생했습니다.");
    }
  };

  useEffect(() => {
    if (pathToCopy) {
      copyFromModal();
    }
  }, [pathToCopy]);

  //  네비게이션 
  const homeLogoClick = () => {
    router.push("/home");
  };

  const handleOpenPostModal = postId => {
    useHomeStore.getState().openPostModal(`/post/${postId}`, {});
  };

  const handleChange = (_, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <Stack
      sx={{
        width: isMobile ? "auto" : "100%",
        minHeight: "calc(100svh - 72px)",
        alignItems: "center",
        scrollbarGutter: "stable",
        pb: "60px",
        px: isMobile ? "auto" : "auto"
      }}
    >
      <PrimeModal
        open={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        type={status === "승인" ? "complete" : status === "반려" ? "rejected" : status === "정지" ? "paused" : "pending"}
      />

      <Stack sx={{ maxWidth: "900px", width: "100%", flexGrow: 1 }}>
        <Box sx={{ my: isMobile ? 0 : "15px", overflowX: "hidden", borderBottom: theme.presets.createBorder() }}>
          <CommonTabs tabItems={tabItems} selectedTab={selectedTab} onChange={handleChange} height={"3rem"} />
        </Box>

        {selectedTab === 0 && (
          <PrimeChannelDashBoard
            homeLogoClick={homeLogoClick}
            onGoPostManage={() => setSelectedTab(1)}
            latest={latestPost}
            onEditPost={handleOpenEditPost}
            onOpenPost={handleOpenPostModal}
          />
        )}

        {selectedTab === 1 && (
          <PostManageTable
            serverPosts={posts}
            totalPages={postPageMeta.totalPages}
            page={pmPage}
            rowsPerPage={pmSize}
            typeFilter={pmType}
            membershipFilter={pmMembership}
            onPageChange={p => setPmPage(p)}
            onPageSizeChange={size => {
              setPmSize(size);
              setPmPage(1);
            }}
            onTypeFilterChange={t => {
              setPmType(t);
              setPmPage(1);
            }}
            onMembershipFilterChange={m => {
              setPmMembership(m);
              setPmPage(1);
            }}
            onDeleteSelected={openDeleteConfirm}
            pushHistories={pushHistories}
            pushTotalPages={pushPageMeta.totalPages}
            pushTotalEl={pushPageMeta.totalElements}
            pushRemain={pushRemain}
            pushPage={pushPage}
            onPushPageChange={p => setPushPage(p)}
            onSendPushSelected={handleSendPush}
            onEditPost={handleOpenEditPost}
            pushSize={pushSize}
            handlePushPageSizeChange={handlePushPageSizeChange}
          />
        )}

        <CommonModal
          open={confirmOpen}
          onClose={setConfirmOpen}
          title="삭제하기"
          content={`게시물을 삭제하시겠습니까?\n삭제 후에는 복구가 불가능하니,\n신중히 결정해 주세요`}
          type="alert"
          confirmText="삭제하기"
          singleAction
          showCloseIcon
          onConfirm={async () => {
            await handleDeletePosts(pendingIds);
            setPendingIds([]);
            await fetchChannelPosts();
          }}
        />

        <CommonModal
          open={pushConfirmOpen}
          onClose={setPushConfirmOpen}
          title="푸시알림 보내기 확인"
          type="alert"
          singleAction
          confirmText="확인"
          showCloseIcon
          content={`푸시알림 ${pushSendCount}개 발송하였습니다`}
          onConfirm={() => setPushConfirmOpen(false)}
        />

        <WriteModal
          open={writeOpen}
          onClose={() => {
            setWriteOpen(false);
            setEditingPostId(null);
          }}
          postId={editingPostId}
          onSaved={fetchChannelPosts}
        />

        {selectedTab === 2 && (
          <>
            <ManageComment onDeleteSelected={requestDeleteComments} onPageChange={handleCommentPageChange} />
            <CommonModal
              open={confirmCommentOpen}
              onClose={setConfirmCommentOpen}
              title="댓글 삭제하기"
              type="alert"
              content={"댓글은 목록에서만 삭제되며,\n게시물에는 유지됩니다.\n\n목록에서 댓글을 삭제하시곘어요?"}
              confirmText="삭제하기"
              singleAction
              showCloseIcon
              onConfirm={async () => {
                await handleDeleteComments(pendingCommentIds);
                setPendingCommentIds([]);
                setConfirmCommentOpen(false);
              }}
            />
          </>
        )}

        {selectedTab === 3 && <PrimeManageSubscriber />}

        {selectedTab === 4 && (
          <PrimeSales
            items={products}
            pageMeta={{
              page: productPage - 1,
              size: productSize,
              totalPages: productPageMeta.totalPages
            }}
            onPageChange={(p, size) => {
              setProductPage(p);
              if (size) setProductSize(size);
            }}
            onPageSizeChange={size => {
              setProductSize(size);
              setProductPage(1);
            }}
            onChangeStatus={handleChangeStatus}
            onChangeViewFilter={v => {
              setSaleYnFilter(v === "SELLING_ONLY" ? "Y" : "");
              setProductPage(1);
            }}
            onOpenRegister={() => setRegisterOpen(true)}
          />
        )}

        <ProductRegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} onSubmit={handleRegisterProduct} />

        {selectedTab === 5 && <PrimeAnalysis statistics={statistics30Days} />}
      </Stack>

      <PostModal />
    </Stack>
  );
}