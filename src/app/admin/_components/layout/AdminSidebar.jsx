"use client";

import { useEffect, useMemo, useState } from "react";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { Box, Collapse, List, ListItem, ListItemButton, ListItemText, Stack, Typography, useTheme } from "@mui/material";

import menuData from "@/data/menuData";

import useAdminAuthStore from "@/store/adminAuthStore";

// API 메뉴 리스트에서 권한이 있는 path와 menuName을 Set으로 추출
const extractAuthorizedMenuKeys = apiMenus => {
  const authorizedSet = new Set();

  const traverse = menus => {
    if (!menus || !Array.isArray(menus)) return;

    menus.forEach(menu => {
      if (menu.path) {
        authorizedSet.add(menu.path);
      }
      if (menu.menuName) {
        authorizedSet.add(menu.menuName);
      }
      if (menu.children && menu.children.length > 0) {
        traverse(menu.children);
      }
    });
  };

  traverse(apiMenus);
  return authorizedSet;
};

// menuData를 기반으로 API 권한에 맞게 필터링하고 계층 구조 재구성
const buildMenuFromMenuData = apiMenus => {
  if (!apiMenus || apiMenus.length === 0) return [];

  const authorizedSet = extractAuthorizedMenuKeys(apiMenus);

  // menuData에서 권한이 있는 메뉴만 필터링
  const filteredMenus = menuData.filter(item => {
    // path가 있으면 path로 확인
    if (item.path) {
      return authorizedSet.has(item.path);
    }
    // path가 없고 name이 있으면 (부모 메뉴) 자식이 하나라도 권한이 있으면 포함
    if (item.name && !item.path) {
      return menuData.some(child => child.parent === item.name && authorizedSet.has(child.path));
    }
    // title로도 확인 (API의 menuName과 매칭)
    return authorizedSet.has(item.title);
  });

  // 계층 구조 재구성
  const buildHierarchy = items => {
    const menuMap = new Map();
    const rootMenus = [];

    // 1단계: 모든 메뉴를 맵에 저장 (name, path, title 모두 키로 사용)
    items.forEach(item => {
      const menuItem = {
        menuName: item.title,
        path: item.path,
        icon: item.icon,
        name: item.name,
        parent: item.parent,
        children: []
      };

      // name이 있으면 name으로 저장 (부모 메뉴 찾기용)
      if (item.name) {
        menuMap.set(item.name, menuItem);
      }
      // path가 있으면 path로도 저장
      if (item.path) {
        menuMap.set(item.path, menuItem);
      }
      // title로도 저장 (혹시 모를 경우 대비)
      menuMap.set(item.title, menuItem);
    });

    // 2단계: parent 관계 설정 (모든 메뉴를 순회하며 부모-자식 관계 형성)
    items.forEach(item => {
      const menuItem = item.name ? menuMap.get(item.name) : item.path ? menuMap.get(item.path) : menuMap.get(item.title);

      if (!menuItem) return;

      if (item.parent) {
        // parent가 name인지 path인지 확인하여 부모 찾기
        const parent = menuMap.get(item.parent);
        if (parent) {
          // 이미 children에 추가되어 있지 않은 경우만 추가
          if (!parent.children.includes(menuItem)) {
            parent.children.push(menuItem);
          }
        }
      } else {
        // parent가 없으면 루트 메뉴
        if (!rootMenus.includes(menuItem)) {
          rootMenus.push(menuItem);
        }
      }
    });

    // 3단계: 빈 children 배열 제거 및 중복 제거
    const cleanMenu = menu => {
      if (menu.children && menu.children.length === 0) {
        delete menu.children;
      } else if (menu.children) {
        // 중복 제거
        const uniqueChildren = Array.from(new Map(menu.children.map(child => [child.menuName || child.path, child])).values());
        menu.children = uniqueChildren.map(cleanMenu).filter(m => m);
      }
      return menu;
    };

    // 중복 제거 후 정리
    const uniqueRootMenus = Array.from(new Map(rootMenus.map(menu => [menu.name || menu.path || menu.menuName, menu])).values());

    return uniqueRootMenus.map(cleanMenu).filter(menu => {
      // 자식이 없고 path도 없으면 제외 (부모 메뉴인데 자식이 권한 없으면)
      if (!menu.path && (!menu.children || menu.children.length === 0)) {
        return false;
      }
      return true;
    });
  };

  return buildHierarchy(filteredMenus);
};

export default function AdminSidebar({ handleLogout }) {
  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();
  const [openMenus, setOpenMenus] = useState({});
  const rawMenuList = useAdminAuthStore(state => state.adminMenuList);

  // menuData를 기본 구조로 사용하고 API 권한으로 필터링
  const menuItems = useMemo(() => {
    if (!rawMenuList || rawMenuList.length === 0) return [];
    return buildMenuFromMenuData(rawMenuList);
  }, [rawMenuList]);

  // 현재 페이지 탭이 포함된 목록은 발견해서 자동으로 열어줌
  useEffect(() => {
    const expandActiveMenus = (items, parents = []) => {
      for (const item of items) {
        if (item.path && pathname.startsWith(item.path)) {
          const updates = {};
          parents.forEach(title => (updates[title] = true));

          // ❗ 오로지 현재 메뉴 구조만 저장 (덮어쓰기)
          setOpenMenus(() => {
            localStorage.setItem("adminOpenMenus", JSON.stringify(updates));
            return updates;
          });

          break;
        } else if (item.children) {
          expandActiveMenus(item.children, [...parents, item.menuName]);
        }
      }
    };

    expandActiveMenus(menuItems);
  }, [pathname, menuItems]);

  const handleToggle = key => {
    setOpenMenus(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      sessionStorage.setItem("adminOpenMenus", JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    const storedMenus = sessionStorage.getItem("adminOpenMenus");
    if (storedMenus) {
      try {
        setOpenMenus(JSON.parse(storedMenus));
      } catch {
        setOpenMenus({});
      }
    }
  }, []);

  const isExactMatch = path => pathname === path;
  const isActivePath = path => pathname?.startsWith(path);

  const renderMenu = (menus, level = 0) =>
    menus.map(item => {
      const key = item.menuName;
      const hasSubMenu = Array.isArray(item.children) && item.children.length > 0;
      const isActive = item.path && isExactMatch(item.path);
      const isParentActive = item.children?.some(sub =>
        sub.path ? isActivePath(sub.path) : sub.children?.some(sub2 => isActivePath(sub2.path))
      );

      return (
        <Box key={key} pb={level === 0 ? "12px" : 0}>
          {/* <ListItem disablePadding sx={level === 0 ? { py: "12px" } : { py: 0 }}> */}
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => (hasSubMenu ? handleToggle(key) : item.path && router.push(item.path))}
              sx={theme => ({
                py: "12px",
                pl: `${20 + level * 30}px`,
                position: "relative",
                bgcolor: isActive || isParentActive ? "rgba(255, 89, 0, 0.05)" : "transparent",
                ...(level !== 0 && {
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    left: `${8 + level * 20}px`,
                    top: 0,
                    bottom: 0,
                    width: "1px",
                    bgcolor: isActive || isParentActive ? theme.palette.brand.primary : "hsla(207, 6%, 32%, 0.2)"
                  }
                })
              })}
            >
              {level === 0 && (
                <>
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      mr: "8px"
                    }}
                  >
                    {item.icon}
                  </Box>
                </>
              )}
              <ListItemText
                primary={key}
                sx={theme => ({
                  ml: 0,
                  whiteSpace: "nowrap",
                  "& .MuiTypography-root": {
                    ...theme.typography.adminSidebar,
                    color: isActive || isParentActive ? theme.palette.brand.primary : "hsla(207, 6%, 32%, 1)"
                  }
                })}
              />
              {hasSubMenu && (
                <Image
                  src="/admin/ArrowDown.png"
                  alt="Arrow"
                  width={24}
                  height={24}
                  style={{
                    transform: openMenus[key] ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s"
                  }}
                />
              )}
            </ListItemButton>
          </ListItem>

          {hasSubMenu && (
            <Collapse in={openMenus[key]} timeout="auto" unmountOnExit>
              <List disablePadding sx={{ mt: "12px" }}>
                {renderMenu(item.children, level + 1)}
              </List>
            </Collapse>
          )}
        </Box>
      );
    });

  return (
    <Stack
      spacing={"27px"}
      sx={{
        width: "240px",
        height: "100%",
        borderRight: `1px solid ${theme.palette.border.line1} `
      }}
    >
      <Stack direction="row" sx={{ p: "22px" }} spacing={1}>
        <Image src="/Logo.png" alt="로고" width={28} height={28} />
        <Typography sx={theme => theme.typography.variable.lgBold150}>데모캐스트</Typography>
      </Stack>

      <List sx={{ flexGrow: 1, p: 0, overflowY: "auto" }}>{renderMenu(menuItems)}</List>

      <Box onClick={() => handleLogout()} sx={{ borderTop: `1px solid ${theme.palette.border.line1}`, cursor: "pointer" }}>
        <Stack direction="row" alignItems="center" spacing={"12px"} sx={{ p: "20px" }}>
          <Image src="/LogoutIcon.png" alt="로그아웃" width={24} height={24} />
          <Typography sx={theme => theme.typography.variable.defaultSemiBold120}>로그아웃</Typography>
        </Stack>
      </Box>
    </Stack>
  );
}
