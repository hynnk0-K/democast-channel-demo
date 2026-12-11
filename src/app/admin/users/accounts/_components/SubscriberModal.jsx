"use client";

import { useCallback, useEffect, useState } from "react";

import { Box, Modal, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminDataTable } from "@/app/admin/_components";
import { X } from "lucide-react";

import { formatToKST } from "@/utils/date";
import { devLog } from "@/utils/log";

import UserInfoModal from "./UserInfoModal";

export default function SubscriberModal({ open, onClose, channelId }) {
  const theme = useTheme();
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedUserInfo, setSelectedUserInfo] = useState(null);
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);

  const [subscribers, setSubscribers] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState(null);

  const fetchSubscribers = useCallback(
    async (page, sort) => {
      try {
        const options = {
          size: rowsPerPage,
          page: page - 1,
          ...(sort && { sort })
        };
        const response = await adminApis.getChannelSubscribers(channelId, options);
        if (response?.content && Array.isArray(response.content)) {
          setSubscribers(response.content);
          setTotalCount(response?.totalElements || 0);
          setTotalPages(response?.totalPages || 0);
        }
      } catch (error) {
        devLog("error", "❌ 구독자 조회 실패", error);
        setSubscribers([]);
        setTotalCount(0);
        setTotalPages(0);
      }
    },
    [channelId, rowsPerPage]
  );

  // 모달 열릴 때 fetch
  useEffect(() => {
    if (open && channelId) {
      setCurrentPage(1);
      setSortString(null);
      fetchSubscribers(1, null);
    }
  }, [open, channelId]);

  // currentPage, sortString 변경 시 데이터 조회
  useEffect(() => {
    if (open && channelId) {
      fetchSubscribers(currentPage, sortString);
    }
  }, [currentPage, sortString]);

  // 페이지 변경 핸들러
  const handlePageChange = newPage => {
    setCurrentPage(newPage);
  };

  // 정렬 변경 핸들러
  const handleSortChange = sort => {
    setSortString(sort);
  };

  const getUserInfo = async userId => {
    const response = await adminApis.getUserInfo(userId);
    // console.log("response getUserInfo", response);
    setSelectedUserInfo(response);
  };

  const handleOpenSeller = row => {
    setSelectedUserId(row.userId);
    setIsSellerModalOpen(true);
  };

  return (
    <>
      <Modal open={open} onClose={onClose}>
        <Box
          sx={theme => ({
            width: "90%",
            height: "90%",
            bgcolor: theme.palette.background.default,
            mx: "auto",
            my: "5vh",
            p: 4,
            overflow: "auto",
            borderRadius: 2
          })}
        >
          <Stack spacing={"25px"}>
            <Stack direction={"row"} justifyContent={"space-between"} alignItems="center">
              <Typography fontSize="1rem" fontWeight={700}>
                채널 구독자 수 관리
              </Typography>
              <Box
                onClick={onClose}
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  "&:hover": {
                    bgcolor: theme.palette.gray?.G12 || "#f7f7f7"
                  }
                }}
              >
                <X size={20} stroke={theme.palette.etc?.text7 || "#666"} />
              </Box>
            </Stack>

            <Stack spacing={"12px"}>
              <Typography fontSize="0.75rem" fontWeight={500}>
                총 구독자 수: {totalCount || "0"}
              </Typography>
              <AdminDataTable
                currentPage={currentPage}
                totalCount={totalCount}
                totalPages={totalPages}
                rowsPerPage={rowsPerPage}
                onPageChange={handlePageChange}
                onSortChange={handleSortChange}
                columns={[
                  {
                    key: "id",
                    label: "No",
                    flex: 0.3
                  },
                  {
                    key: "userId",
                    label: "아이디/필명",
                    flex: 0.5,
                    renderCell: row => (
                      <Box
                        onClick={() => handleOpenSeller(row)}
                        sx={theme => ({
                          display: "flex",
                          width: "100%",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          minHeight: "47px",
                          px: 1
                        })}
                      >
                        <Typography
                          sx={theme => ({
                            ...theme.typography.adminGridRow,
                            color: theme.palette.etc.text5,
                            textDecoration: "underline"
                          })}
                        >
                          {row.userName}/{row.displayName}
                        </Typography>
                      </Box>
                    )
                  },
                  {
                    key: "subscribeAt",
                    label: "채널 구독일자",
                    flex: 0.5,
                    sortable: true,
                    renderCell: row => (
                      <Typography
                        sx={theme => ({
                          ...theme.typography.adminGridRow,
                          color: theme.palette.etc.text5
                        })}
                      >
                        {formatToKST(row.subscribeAt)}
                      </Typography>
                    )
                  }
                ]}
                rows={subscribers || []}
              />
            </Stack>
          </Stack>
        </Box>
      </Modal>
      <UserInfoModal
        open={isSellerModalOpen}
        onClose={() => setIsSellerModalOpen(false)}
        selectedUserId={selectedUserId}
        recentUpdate={selectedUserInfo?.modifyAt}
      />
    </>
  );
}
