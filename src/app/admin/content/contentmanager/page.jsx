"use client";

import { useCallback, useEffect, useState } from "react";

import { Checkbox, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import {
  AdminButton,
  AdminContentPostDetailModal,
  AdminDataTable,
  AdminDatePicker,
  AdminSelect,
  AdminTabs,
  AdminTextFiled,
  CardStatusText,
  CustomSelectBox,
  CustomSwitchToggle
} from "@/app/admin/_components";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

import useSnackbarStore from "@/store/snackbarStore";

export default function ContentManagePage() {
  const theme = useTheme();
  dayjs.locale("ko");
  const { showSnackbar } = useSnackbarStore.getState();

  // parameter 관리
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");

  const handleParameterReset = () => {
    const today = dayjs();
    const startOfMonth = today.startOf("month");

    setFrom(startOfMonth);
    setTo(today);
    setUnion("");
    setCheckedRows([]);
  };

  //Tab 관리
  const tabItems = [
    { title: "프라임 채널", value: 0, key: "prime-channel" },
    { title: "일반 채널", value: 1, key: "nomal-channel" }
  ];
  const [selectedTab, setSelectedTab] = useState(0);

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [rowsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [sortString, setSortString] = useState(null); // "createAt,DESC" 형식

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  // category 옵션 관리
  const [categoryOptions, setCategoryOptions] = useState([]);

  const [selectedSort, setSelectedSort] = useState("createAt");
  const [checkedRows, setCheckedRows] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCardType, setIsCardType] = useState(false);

  const usedSortNoMap = rows.reduce((acc, r) => {
    if (r.sortNo && r.sortNo !== 0) {
      acc[r.sortNo] = (acc[r.sortNo] || 0) + 1;
    }
    return acc;
  }, {});

  const fetchCategoryOptions = async () => {
    try {
      const options = await adminApis.getCategoryOptions();
      setCategoryOptions(options);
    } catch (err) {
      console.error("카테고리 불러오기 실패", err);
    }
  };

  const sortOptions = [
    { value: "createAt", label: "최신순" },
    { value: "view", label: "조회순" },
    { value: "like", label: "좋아요순" }
  ];

  const fetchContentData = useCallback(
    async (page, sort, type) => {
      try {
        if (!searchParams) {
          return; // 검색 조건이 없으면 조회하지 않음
        }

        const options = {
          size: rowsPerPage,
          page: page - 1, // AdminDataTable은 1부터, API는 0부터
          ...(sort && { sort }) // 정렬이 있으면 포함
        };

        const response =
          type === "prime-channel"
            ? await adminApis.getContentManagePrime(searchParams, options)
            : await adminApis.getContentManageNomal(searchParams, options);

        if (response?.content && Array.isArray(response.content)) {
          setRows(response.content);
          setTotalCount(response?.totalElements || 0);
          setTotalPages(response?.totalPages || 0);
          setCheckedRows([]);
        }
      } catch (err) {
        console.error("콘텐츠 데이터 불러오기 실패", err);
        setRows([]);
        setTotalCount(0);
      }
    },
    [rowsPerPage, searchParams]
  );

  // 검색 핸들러
  const handleSearch = () => {
    setCurrentPage(1); // 검색 시 첫 페이지로
    setSortString(null); // 정렬 초기화
    setCheckedRows([]);

    // 현재 화면의 입력값으로 검색 조건 업데이트
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union
    };
    setSearchParams(currentSearchParams);
    // useEffect가 자동으로 데이터 조회
  };

  // 페이지 변경 핸들러
  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    setCheckedRows([]);
    // useEffect가 자동으로 데이터 조회
  };

  // 정렬 변경 핸들러
  const handleSortChange = sort => {
    setSelectedSort(sort);
    setSortString(`${sort},DESC`);
    setCheckedRows([]);
    // useEffect가 자동으로 데이터 조회
  };

  // 초기 날짜 설정 및 데이터 로드
  useEffect(() => {
    const nowDate = dayjs().format("YYYY-MM-DD");
    const setDefaultDate = () => {
      setTo(dayjs(nowDate));
      setFrom(dayjs(nowDate).startOf("month"));
    };
    setDefaultDate();

    // 초기 검색 조건 설정
    const initialSearchParams = {
      from: dayjs(nowDate).startOf("month").format("YYYY-MM-DD"),
      to: nowDate,
      union: ""
    };
    setCheckedRows([]);
    setSearchParams(initialSearchParams);
  }, []);

  //탭 변경 시 초기화 후 데이터 로드
  useEffect(() => {
    if (!searchParams) return; // 초기 로드 전에는 실행하지 않음

    handleParameterReset();
    setRows([]);
    setTotalCount(0);
    setTotalPages(0);
    setCurrentPage(1);
    setSortString(null);
    setCheckedRows([]);

    // 탭 변경 시 검색 조건 초기화
    const resetSearchParams = {
      from: dayjs().startOf("month").format("YYYY-MM-DD"),
      to: dayjs().format("YYYY-MM-DD"),
      union: ""
    };
    setSearchParams(resetSearchParams);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab]);

  // searchParams, currentPage, sortString, selectedTab이 변경되면 데이터 조회
  useEffect(() => {
    if (searchParams) {
      fetchContentData(currentPage, sortString, tabItems[selectedTab].key);
      setCheckedRows([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, sortString]);

  const handleWarnPost = async () => {
    if (checkedRows.length === 0) {
      showSnackbar("게시글을 선택해주세요.", "warning");
      return;
    }
    const idList = checkedRows.map(row => row.id);

    // devLog("info", "✔️ 경고할 댓글 ID 리스트", idList);

    try {
      await adminApis.warningPost(idList);
      showSnackbar("게시글이 경고되었습니다.", "success");
    } catch (err) {
      showSnackbar("게시글 경고 실패", "error");
    }
  };

  useEffect(() => {
    fetchCategoryOptions();
  }, []);

  const numberOptions = [
    { value: 0, label: "순번" },
    ...Array.from({ length: 15 }, (_, i) => ({
      value: i + 1, // 숫자!
      label: `${i + 1}`
    }))
  ];

  return (
    <Stack sx={{ height: "100%", overflow: "hidden", flex: 1 }}>
      <AdminTabs
        sx={{ background: theme.palette.background.dashboard, mb: "25px" }}
        tabItems={tabItems}
        selectedTab={selectedTab}
        onChange={(_, newValue) => setSelectedTab(newValue)}
      />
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
          {/* 검색영역 */}
          <Stack spacing={0.5}>
            <Typography sx={{ ...theme.typography.variable.smRegular120, color: theme.palette.etc.text6 }}>기간</Typography>
            <Stack direction={"row"} spacing={"15px"} alignItems={"center"}>
              <Stack direction={"row"} spacing={"24px"} alignItems={"center"}>
                {/* 기간, 승인반려 대기중 정이 드롭다운 */}
                <Stack direction={"row"}>
                  {/* 달력 및 기간 표기 */}
                  <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={"ko"}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        width: "100%",
                        minWidth: "160px",
                        height: "100%",
                        maxHeight: "32px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      <AdminDatePicker value={from} onChange={newValue => setFrom(newValue)} format="YYYY.MM.DD" />
                      <Typography sx={{ fontSize: "0.75rem", fontWeight: 400 }}>~</Typography>
                      <AdminDatePicker value={to} onChange={newValue => setTo(newValue)} format="YYYY.MM.DD" />
                    </Stack>
                  </LocalizationProvider>
                </Stack>

                <AdminTextFiled value={union} onChange={e => setUnion(e.target.value)} />
              </Stack>
              {/* 버튼 영역 */}
              <Stack direction={"row"} spacing={"12px"}>
                <AdminButton width="80px" type="search" onClick={handleSearch} text="검색" />
                <AdminButton
                  type="reset"
                  width="80px"
                  onClick={() => {
                    handleParameterReset();
                  }}
                  text="초기화"
                />
              </Stack>
            </Stack>
          </Stack>

          {/* 중간 버튼 영역 */}
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between">
              <Stack direction="row" spacing={1}>
                <AdminButton width="80px" type="search" onClick={handleWarnPost} text="경고알림" />
              </Stack>
              <AdminSelect value={selectedSort} onChange={e => handleSortChange(e.target.value)} items={sortOptions} />
            </Stack>
          </Stack>

          <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
            <Stack sx={{ flex: 1, overflow: "hidden" }}>
              <AdminDataTable
                serverPagination={true}
                currentPage={currentPage}
                totalCount={totalCount}
                totalPages={totalPages}
                rowsPerPage={rowsPerPage}
                onPageChange={handlePageChange}
                onSortChange={handleSortChange}
                columns={[
                  { key: "checkbox", label: <Checkbox />, flex: 0.3, type: "checkbox" },
                  {
                    key: "sortNo",
                    label: "순번",
                    // sortable: true,
                    flex: 1,
                    renderCell: row => {
                      return (
                        <CustomSelectBox
                          value={String(row.sortNo || 0)}
                          options={numberOptions}
                          onChange={async newValue => {
                            const updatedSortNo = Number(newValue);
                            if (updatedSortNo === row.sortNo) return;

                            try {
                              await adminApis.updateCardSort({ id: row.id, type: row.type, sortNo: updatedSortNo });
                              showSnackbar("순번이 반영되었습니다.", "success");
                              fetchContentData(currentPage, sortString, tabItems[selectedTab].key);
                              setCheckedRows([]);
                            } catch (error) {
                              console.error("순번 반영 실패:", error);
                              showSnackbar("순번 반영 실패", "error");
                            }
                          }}
                        />
                      );
                    }
                  },
                  {
                    key: "title",
                    label: "게시글제목",
                    flex: 3,
                    isLink: true,
                    onClick: row => {
                      setSelectedPostId(row.id);
                      setIsDetailModalOpen(true);
                      setIsCardType(row.type);
                    },
                    renderCell: row => (
                      <Typography
                        onClick={() => {
                          setSelectedPostId(row.id);
                          setIsDetailModalOpen(true);
                          setIsCardType(row.type);
                        }}
                        sx={{
                          ...theme.typography.adminGridRow,
                          color: theme.palette.etc.text5,
                          textDecoration: "underline",
                          cursor: "pointer",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "100%",
                          px: 2,
                          py: 1
                        }}
                      >
                        {row.title}
                      </Typography>
                    )
                  },
                  {
                    key: "channelName",
                    label: "채널명",
                    flex: 1.5,
                    renderCell: row => (
                      <Typography
                        sx={{
                          ...theme.typography.adminGridRow,
                          color: theme.palette.etc.text5,
                          cursor: "pointer",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "100%",
                          px: 2,
                          py: 1
                        }}
                      >
                        {row.channelName}
                      </Typography>
                    )
                  },
                  { key: "createAt", label: "등록일", flex: 1 },
                  {
                    key: "cardPublishYn",
                    label: "카드게시",
                    flex: 0.5,
                    renderCell: row => <CardStatusText active={row.sortNo && row.sortNo !== 0} />
                  },
                  {
                    key: "blockYn",
                    label: "게시차단",
                    flex: 0.5,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row["blockYn"] === "Y"}
                        onChange={async val => {
                          const status = val === "Y" ? "Y" : "N";
                          await adminApis.blockPost(row.id, status);
                          showSnackbar("게시 차단 상태가 변경되었습니다.", "success");
                          fetchContentData(currentPage, sortString, tabItems[selectedTab].key);
                        }}
                      />
                    )
                  },
                  {
                    key: "categoryId",
                    label: "카테고리",
                    flex: 1,
                    renderCell: row => (
                      <CustomSelectBox
                        value={row.categoryId}
                        options={categoryOptions}
                        disabled={row.categoryId === 0} // 🔒 live는 비활성화
                        onChange={async newValue => {
                          const newCategoryId = Number(newValue);
                          if (newCategoryId === row.categoryId) return;

                          try {
                            const res = await adminApis.updateCategory({
                              id: row.id,
                              categoryId: newCategoryId
                            });

                            if (res?.returnCode === 200) {
                              showSnackbar("카테고리가 변경되었습니다.", "success");
                              fetchContentData(currentPage, sortString, tabItems[selectedTab].key);
                            } else {
                              showSnackbar("카테고리 변경 실패", "error");
                            }
                          } catch (err) {
                            console.error("카테고리 변경 실패:", err);
                            showSnackbar("카테고리 변경 중 오류 발생", "error");
                          }
                        }}
                      />
                    )
                  }
                ]}
                rows={rows || []}
                onSelectedRowsChange={setCheckedRows}
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <AdminContentPostDetailModal
        open={isDetailModalOpen}
        handleClose={() => setIsDetailModalOpen(false)}
        id={selectedPostId}
        cardType={isCardType}
      />
    </Stack>
  );
}
