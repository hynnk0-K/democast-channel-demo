"use client";

import { useEffect, useState } from "react";

import { Stack, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminDataTable } from "@/app/admin/_components";
import { CategoryChannelModal, CategoryPostModal } from "@/app/admin/category/_components";

export default function CategoryPage() {
  const theme = useTheme();
  // data 관리
  const [rows, setRows] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  //채널 모달 오픈
  const [isChannelModalOpen, setChannelModalOpen] = useState(false);
  //게시글 모달 오픈
  const [isPostModalOpen, setPostModalOpen] = useState(false);

  const openChannelModal = categoryName => {
    setSelectedCategory(categoryName);
    setChannelModalOpen(true);
  };

  const openPostModal = categoryName => {
    setSelectedCategory(categoryName);
    setPostModalOpen(true);
  };

  //API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await adminApis.getCategory();
        setRows(res.content || []);
      } catch (err) {
        console.error("카테고리 데이터 조회 실패", err);
      }
    };

    fetchData();
  }, []);

  return (
    <Stack sx={{ height: "100%", overflow: "hidden", flex: 1 }}>
      <Stack sx={{ px: "30px", pt: "25px", pb: "20px", height: "100%", overflow: "hidden" }}>
        <Stack
          sx={theme => ({
            bgcolor: theme.palette.background.default,
            width: "100%",
            height: "100%",
            py: "24px",
            px: "30px",
            overflow: "hidden",
            gap: "10px",
            boxShadow: "2px 4px 24px 0px #00000024",
            borderRadius: "8px"
          })}
        >
          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                columns={[
                  {
                    key: "categoryName",
                    label: "카테고리",
                    flex: 1
                  },
                  {
                    key: "channelCount",
                    label: "채널수(프라임채널/일반채널)",
                    flex: 2,
                    isLink: true,
                    onClick: row => openChannelModal(row.categoryName)
                  },
                  {
                    key: "postCount",
                    label: "게시글수(프라임채널/일반채널)",
                    flex: 2,
                    isLink: true,
                    onClick: row => openPostModal(row.categoryName)
                  },
                  {
                    key: "recentAt",
                    label: "최종업데이트",
                    flex: 1
                  }
                ]}
                rows={rows || []}
                rowsPerPage={100}
                currentPage={1}
                totalCount={rows.length}
                totalPages={1}
                pagination={false}
              />
            </Stack>
          </Stack>
          <CategoryChannelModal
            open={isChannelModalOpen}
            onClose={() => setChannelModalOpen(false)}
            categoryName={selectedCategory}
          />
          <CategoryPostModal open={isPostModalOpen} onClose={() => setPostModalOpen(false)} categoryName={selectedCategory} />
        </Stack>
      </Stack>
    </Stack>
  );
}
