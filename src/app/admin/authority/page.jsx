"use client";

import { useEffect, useState } from "react";

import { Stack, useTheme } from "@mui/material";

import adminApis from "@/api/admin";
import { AdminDataTable, CustomSelectBox, CustomSwitchToggle } from "@/app/admin/_components";

import useSnackbarStore from "@/store/snackbarStore";

import { devLog } from "@/utils/log";

export default function AuthorityPage() {
  const theme = useTheme();
  const { showSnackbar } = useSnackbarStore.getState();

  // data 관리
  const [rows, setRows] = useState([]);
  const [permissionOption, setPermissionOption] = useState([]);

  const fetchAuthorityOption = async () => {
    try {
      const res = await adminApis.getAuthorityOption();
      setPermissionOption(res);
    } catch (error) {
      setPermissionOption([]);
    }
  };

  const fetchAuthorityUserList = async () => {
    try {
      const res = await adminApis.getAuthorityUserList();
      setRows(res);
    } catch (error) {
      setRows([]);
    }
  };

  // 서버 페이지네이션 상태
  useEffect(() => {
    fetchAuthorityOption();
    fetchAuthorityUserList();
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
                    key: "lastLoginAt",
                    label: "마지막로그인",
                    flex: 1
                  },

                  {
                    key: "userId",
                    label: "사용자아이디",
                    flex: 2
                  },
                  {
                    key: "ip",
                    label: "아이피주소",
                    flex: 2
                  },
                  {
                    key: "permName",
                    label: "권한",
                    flex: 1,
                    renderCell: row => (
                      <CustomSelectBox
                        value={row.permName}
                        options={permissionOption}
                        onChange={async newPermName => {
                          const matchedOption = permissionOption.find(opt => opt.value === newPermName);
                          const updatedPermId = matchedOption?.permId;

                          if (!updatedPermId) {
                            showSnackbar("error", "잘못된 권한입니다.", true);
                            return;
                          }

                          try {
                            const res = await adminApis.updateAuthority(row.userId, updatedPermId);
                            if (res) {
                              fetchAuthorityUserList();
                            }
                          } catch (error) {
                            devLog("error", "권한 사용자 목록 수정 실패", error);
                            showSnackbar("error", "권한 사용자 목록 수정 실패", true);
                          }
                        }}
                      />
                    )
                  },
                  {
                    key: "banYn",
                    label: "활성",
                    flex: 2,
                    renderCell: row => (
                      <CustomSwitchToggle
                        checked={row["banYn"] === "Y"}
                        onChange={async val => {
                          const newUseYn = val === "Y" ? "Y" : "N";

                          try {
                            const res = await adminApis.updateAuthorityUserStatus(row.userId, newUseYn);
                            if (res) {
                              fetchAuthorityUserList();
                            }
                          } catch (error) {
                            devLog("error", "권한 사용자 상태 변경 실패", error);
                            showSnackbar("error", "권한 사용자 상태 변경 실패", true);
                          }
                        }}
                      />
                    )
                  }
                ]}
                rows={rows || []}
                pagination={false}
              />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

{
  /* <>
      <Stack spacing={"25px"} sx={{ px: "30px", py: "30px", height: "100%" }}>
        <Stack
          direction={"row"}
          spacing={1.5}
          sx={{
            textAlign: "center",
            height: "100%",
            maxHeight: "34px",
            borderBottom: "1px solid hsla(0, 0%, 20%, 1)"
          }}
        >
          <Typography sx={{ fontSize: "1rem", fontWeight: 700, lineHeight: "140%" }}>관리자 권한 관리</Typography>
          <Typography sx={{ fontSize: "0.875rem", fontWeight: 400, lineHeight: "150%" }}>{today}</Typography>
        </Stack>
        <Stack spacing={"12px"}>
          <Stack
            sx={theme => ({
              bgcolor: theme.palette.background.default,
              width: "100%",
              maxWidth: "1620px",
              height: "100%",
              py: "24px",
              px: "30px"
            })}
          >
            <CustomDataTable
              columns={[
                {
                  key: "lastLoginAt",
                  label: "마지막로그인",
                  flex: 1
                },

                {
                  key: "userId",
                  label: "사용자아이디",
                  flex: 2
                },
                {
                  key: "ip",
                  label: "아이피주소",
                  flex: 2
                },
                {
                  key: "permName",
                  label: "권한",
                  flex: 1,
                  renderCell: row => (
                    <CustomSelectBox
                      value={row.permName}
                      options={permissionOption}
                      // disabled={row.permName === "live"} // 🔥 live면 비활성화
                      onChange={async newPermName => {
                        const matchedOption = permissionOption.find(opt => opt.value === newPermName);
                        const updatedPermId = matchedOption?.permId;

                        if (!updatedPermId) {
                          console.error("잘못된 권한입니다.");
                          return;
                        }

                        try {
                          const res = await adminApi.patch("/admin/auth", {
                            userId: row.userId,
                            permId: updatedPermId
                          });

                          devLog("info", "✅ 권한 변경 응답:", res);

                          if (res.status === 200) {
                            setRows(prev =>
                              prev.map(r =>
                                r.userId === row.userId
                                  ? { ...r, permName: newPermName } // UI 상에서는 permName을 바꿔준다
                                  : r
                              )
                            );
                          }
                        } catch (error) {
                          devLog("error", "❌ 권한 변경 실패:", error);
                        }
                      }}
                    />
                  )
                },
                {
                  key: "banYn",
                  label: "활성",
                  flex: 2,
                  renderCell: row => (
                    <CustomSwitchToggle
                      checked={row["banYn"] === "Y"}
                      onChange={async val => {
                        const newUseYn = val === "Y" ? "Y" : "N";
                        const param = {
                          userId: row.userId,
                          banYn: newUseYn
                        };
                        devLog("info", "요청데이터", param);
                        try {
                          const res = await adminApi.patch("/admin/ban", param);
                          devLog("info", "✅ 사용여부 변경 응답:", res);
                          patchRows(prev =>
                            prev.map(r =>
                              r.userId === row.userId
                                ? { ...r, banYn: newUseYn } // ✅ 실제 바뀐 값으로 반영
                                : r
                            )
                          );
                        } catch (error) {
                          devLog("error", "❌ 활성 변경 실패:", error);
                        }
                      }}
                    />
                  )
                }
              ]}
              rows={rows || []}
            />
          </Stack>
        </Stack> */
}
