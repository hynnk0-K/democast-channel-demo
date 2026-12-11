"use client";

import { useCallback, useEffect, useState } from "react";

import { Box, Stack, Typography, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { EditableCellText } from "@/app/admin/_components";
import {
  AdminButton,
  AdminDataTable,
  AdminDatePicker,
  AdminSelect,
  AdminTabs,
  AdminTextFiled,
  CardStatusText,
  CustomSwitchToggle
} from "@/app/admin/_components";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import "dayjs/locale/ko";

import useSnackbarStore from "@/store/snackbarStore";

import adminApi from "@/utils/adminApi";
import { formatToKST } from "@/utils/date";

import { AdminCommonModal, AdminContentPostDetailModal } from "../../_components";
import ReportAlarmModal from "./_components/ReportAlarmModal";

export default function ReportPage() {
  const theme = useTheme();
  dayjs.locale("ko");
  const { showSnackbar } = useSnackbarStore.getState();

  // parameter 관리
  const [from, setFrom] = useState(dayjs().startOf("month"));
  const [to, setTo] = useState(dayjs());
  const [union, setUnion] = useState("");
  const [selType, setSelType] = useState("ALL");
  const [forbiddenWord, setForbiddenWord] = useState("");
  const [editableRowId, setEditableRowId] = useState(null);

  const [modalState, setModalState] = useState(false);
  const [modalData, setModalData] = useState({ displayName: "", reportContent: "", createAt: "" });
  const [reportNotificationState, setReportNotificationState] = useState(false);
  const [reportNotificationData, setReportNotificationData] = useState({ title: "", mode: "create", reportId: 0 });

  const [selectedPostId, setSelectedPostId] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const typeOptions = [
    { value: "ALL", label: "전체" },
    { value: "SPAM", label: "스팸홍보/도배 메세지 입니다." },
    { value: "ADULT", label: "음란 메세지입니다." },
    { value: "ILLEGAL", label: "불법정보를 포함하고 있습니다." },
    { value: "PROFANITY", label: "욕설/생명경시/차별적 표현입니다." },
    { value: "PRIVACY", label: "개인정보 노출 메세지입니다." },
    { value: "OFFENSIVE", label: "불쾌한 표현이 있습니다." },
    { value: "COPYRIGHT", label: "명예훼손 또는 저작권 침해되었습니다." },
    { value: "OTHER", label: "기타" }
  ];

  const handleParameterReset = () => {
    setTo(dayjs());
    setFrom(dayjs().startOf("month"));
    setUnion("");
    setForbiddenWord("");
    setSelType("ALL");
  };

  const handleTypeChange = type => {
    setSelType(type);
    setSearchParams({
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      ...(type !== "ALL" && { reportType: type })
    });
  };

  //Tab 관리
  const tabItems = [
    { title: "게시물 신고", value: 0, key: "content-report" },
    { title: "금지어 관리", value: 1, key: "forbidden-word" }
  ];
  const [selectedTab, setSelectedTab] = useState(0);

  // data 관리
  const [rows, setRows] = useState([]);

  // 서버 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [rowsPerPage] = useState(10);
  const [sortString, setSortString] = useState(null); // "createAt,DESC" 형식

  // 실제 검색에 사용되는 파라미터 (검색 버튼을 눌렀을 때만 업데이트)
  const [searchParams, setSearchParams] = useState(null);

  // 페이지 변경 핸들러
  const handlePageChange = (newPage, _size, _sort) => {
    setCurrentPage(newPage);
    // useEffect가 자동으로 데이터 조회
  };

  // 정렬 변경 핸들러
  const handleSortChange = sort => {
    setSortString(`${sort},DESC`);
    // useEffect가 자동으로 데이터 조회
  };

  const fetchReportData = useCallback(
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
          type === "content-report"
            ? await adminApis.getReportList(searchParams, options)
            : await adminApis.getForbiddenWords(searchParams, options);

        if (response?.content && Array.isArray(response.content)) {
          setRows(response.content);
          setTotalCount(response?.totalElements || 0);
          setTotalPages(response?.totalPages || 0);
        }
      } catch (err) {
        console.error("콘텐츠 데이터 불러오기 실패", err);
        setRows([]);
        setTotalCount(0);
      }
    },
    [rowsPerPage, searchParams, reportNotificationState]
  );

  // 검색 핸들러
  const handleSearch = () => {
    setCurrentPage(1); // 검색 시 첫 페이지로

    // 현재 화면의 입력값으로 검색 조건 업데이트
    const currentSearchParams = {
      from: from.format("YYYY-MM-DD"),
      to: to.format("YYYY-MM-DD"),
      union,
      ...(selType !== "ALL" && { reportType: selType })
    };
    setSearchParams(currentSearchParams);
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
    setSelType("ALL");

    // 탭 변경 시 검색 조건 초기화
    const resetSearchParams = {
      from: dayjs().startOf("month").format("YYYY-MM-DD"),
      to: dayjs().format("YYYY-MM-DD"),
      union: ""
    };
    // searchParams를 즉시 초기화된 값으로 설정
    setSearchParams(resetSearchParams);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab]);

  // searchParams, currentPage, sortString이 변경되면 데이터 조회
  // selectedTab은 searchParams useEffect에서 처리하므로 여기서는 제외
  useEffect(() => {
    if (searchParams) {
      fetchReportData(currentPage, sortString, tabItems[selectedTab].key);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, currentPage, sortString]);

  const formatKoreanTime = value => {
    return dayjs(value, "YYYY.MM.DD HH:mm").format("YYYY.MM.DD A h:mm");
  };

  const handleReportDetail = data => {
    setModalData({ displayName: data.userDisplayName, reportContent: data.reportContent, createAt: data.createAt });
    setModalState(true);
  };

  return (
    <>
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
                  {selectedTab === 0 && (
                    <AdminSelect value={selType} onChange={e => handleTypeChange(e.target.value)} items={typeOptions} />
                  )}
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

            {selectedTab === 0 && (
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
                  <Typography sx={{ ...theme.typography.variable.smMedium130, color: theme.palette.etc.text7 }}>
                    총 : {totalCount}건
                  </Typography>
                </Stack>
              </Stack>
            )}

            {/* 중간 버튼 영역 */}
            {selectedTab === 1 && (
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="flex-end">
                  <Stack direction="row" spacing={1}>
                    <AdminTextFiled
                      value={forbiddenWord}
                      onChange={e => setForbiddenWord(e.target.value)}
                      placeholder="금지어 추가하기"
                      hideIcon={true}
                    />
                    <AdminButton
                      type="reset"
                      text="추가하기"
                      width="80px"
                      onClick={async () => {
                        if (!forbiddenWord.trim()) {
                          showSnackbar("추가할 금지어를 입력해 주세요.", "warning", true);
                          return;
                        }

                        try {
                          const res = await adminApis.createForbiddenWords({
                            forbiddenWordId: null,
                            forbiddenWord
                          });

                          if (res?.data.returnCode === 200) {
                            fetchReportData(currentPage, sortString, tabItems[selectedTab].key);
                          }
                        } catch (error) {
                          console.error("금지어 추가 실패", error);
                          showSnackbar("금지어 추가 실패 하였습니다", "warning", true);
                        }
                      }}
                    />
                  </Stack>
                </Stack>
              </Stack>
            )}

            <Stack sx={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%", overflow: "hidden" }}>
              <Stack sx={{ flex: 1, overflow: "hidden" }}>
                {selectedTab === 0 && (
                  <AdminDataTable
                    serverPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handlePageChange}
                    onSortChange={handleSortChange}
                    columns={[
                      { key: "createAt", label: "신고시간", flex: 1.2 },
                      {
                        key: "reporterDisplayName",
                        label: "신고자",
                        flex: 0.8
                      },
                      {
                        key: "channelName",
                        label: "채널명,필명",
                        flex: 1,
                        renderCell: row => (
                          <Typography
                            sx={{
                              ...theme.typography.adminGridRow,
                              color: theme.palette.etc.text5,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              maxWidth: "100%",
                              px: 2,
                              py: 1
                            }}
                          >
                            {`${row.channelName}, ${row.userDisplayName}`}
                          </Typography>
                        )
                      },
                      {
                        key: "postTitle",
                        label: "게시물 제목",
                        flex: 1.7,
                        isLink: true,
                        onClick: row => {
                          setSelectedPostId(row.postId);
                          setIsDetailModalOpen(true);
                        },
                        renderCell: row => (
                          <Typography
                            onClick={() => {
                              setSelectedPostId(row.postId);
                              setIsDetailModalOpen(true);
                            }}
                            sx={{
                              ...theme.typography.adminGridRow,
                              textDecoration: "underline",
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
                            {row.postTitle}
                          </Typography>
                        )
                      },
                      {
                        key: "reportContent",
                        label: "신고내용 조회",
                        flex: 1.7,
                        isLink: true,
                        onClick: row => handleReportDetail(row),
                        renderCell: row => (
                          <Typography
                            onClick={() => handleReportDetail(row)}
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
                            {row.reportContent}
                          </Typography>
                        )
                      },
                      {
                        key: "actionStatus",
                        label: "신고알림 발송 상태",
                        flex: 1,
                        renderCell: row => (
                          <CardStatusText
                            active={row.actionStatus && row.actionStatus !== "REPORTED"}
                            activeText="발송 완료"
                            inactiveText="발송 전"
                          />
                        )
                      },

                      {
                        key: "신고알림 작성",
                        label: "신고알림 작성/수정",
                        flex: 1,
                        renderCell: row => {
                          return (
                            <AdminButton
                              width="1100px"
                              type="reset"
                              onClick={() => {
                                setReportNotificationData({
                                  title: row.postTitle,
                                  mode: row.actionStatus === "NOTICED" ? "view" : "create",
                                  reportId: row.reportId
                                });
                                setReportNotificationState(true);
                              }}
                              text={row.actionStatus === "NOTICED" ? "신고알림 확인하기" : "신고알림 작성하기"}
                            />
                          );
                        }
                      },
                      {
                        key: "actionTime",
                        label: "신고알림 발송시간",
                        flex: 1.2
                      }
                    ]}
                    rows={rows || []}
                  />
                )}

                {selectedTab === 1 && (
                  <AdminDataTable
                    serverPagination={true}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handlePageChange}
                    onSortChange={handleSortChange}
                    columns={[
                      { key: "forbiddenWordId", label: "번호", flex: 1 },
                      {
                        key: "forbiddenWord",
                        label: "내용",
                        flex: 2,
                        renderCell: row => (
                          <Box
                            sx={{
                              width: "100%",
                              overflow: "hidden",
                              px: 2,
                              py: 1,
                              color: theme.palette.etc.text5,
                              "& *": {
                                color: "inherit"
                              }
                            }}
                          >
                            <EditableCellText
                              value={row["forbiddenWord"]}
                              rowId={row["forbiddenWordId"]}
                              editableRowId={editableRowId}
                              setEditableRowId={setEditableRowId}
                              sx={{
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "100%"
                              }}
                              onUpdate={async updatedValue => {
                                try {
                                  const res = await adminApis.createForbiddenWords({
                                    forbiddenWordId: row.forbiddenWordId,
                                    forbiddenWord: updatedValue
                                  });

                                  const updatedRow = {
                                    ...res.data.data,
                                    createAt: formatToKST(res.data.data.createAt),
                                    modifyAt: res.data.data.modifyAt
                                      ? formatToKST(res.data.data.modifyAt)
                                      : formatToKST(res.data.data.createAt)
                                  };

                                  setRows(prev => prev.map(r => (r.forbiddenWordId === row.forbiddenWordId ? updatedRow : r)));
                                } catch (error) {
                                  console.error("❌ 수정 실패", error);
                                  showSnackbar("수정 실패 하였습니다", "warning", true);
                                }
                              }}
                            />
                          </Box>
                        )
                      },
                      { key: "createId", label: "등록자", flex: 2 },
                      {
                        key: "createAt",
                        label: "등록일",
                        flex: 1
                      },
                      {
                        key: "useYn",
                        label: "사용여부",
                        flex: 1,
                        renderCell: row => (
                          <CustomSwitchToggle
                            checked={row["useYn"] === "Y"}
                            onChange={async val => {
                              const newUseYn = val === "Y" ? "Y" : "N";

                              try {
                                const res = await adminApi.patch("/service/content/forbidden-word", {
                                  forbiddenWordId: row.forbiddenWordId,
                                  useYn: newUseYn //  이걸 그대로 사용
                                });

                                if (res.data.returnCode === 200) {
                                  showSnackbar("사용여부가 변경되었습니다", "success", true);
                                  fetchReportData(currentPage, sortString, tabItems[selectedTab].key);
                                }
                              } catch (error) {
                                console.error("❌ 사용여부 변경 실패", error);
                                showSnackbar("사용여부가 변경 실패 하였습니다", "warning", true);
                              }
                            }}
                          />
                        )
                      }
                    ]}
                    rows={rows || []}
                  />
                )}
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <AdminCommonModal
        open={modalState}
        onClose={() => setModalState(false)}
        title="신고내용 조회"
        content={`
        •  신고자 :  ${modalData.displayName}
        •  신고내용 : ${modalData.reportContent}
        •  신고  시간 : ${formatKoreanTime(modalData.createAt)}
          
      `}
        textAlign="left"
      />
      <AdminContentPostDetailModal open={isDetailModalOpen} handleClose={() => setIsDetailModalOpen(false)} id={selectedPostId} />
      <ReportAlarmModal
        open={reportNotificationState}
        onClose={() => setReportNotificationState(false)}
        title={reportNotificationData.title}
        mode={reportNotificationData.mode}
        reportId={reportNotificationData.reportId}
        refetch={() => fetchReportData(currentPage, sortString, tabItems[selectedTab].key)}
      />
    </>
  );
}
