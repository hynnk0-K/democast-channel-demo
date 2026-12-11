"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

import { Stack, Typography, useTheme } from "@mui/material";

import menuItems from "@/data/menuData";

// pathname에 해당하는 메뉴를 찾는 함수
const findMenuByPath = (pathname, menus) => {
  for (const item of menus) {
    if (item.path && pathname.startsWith(item.path)) {
      return item;
    }
  }
  return null;
};

// parent 관계를 따라 올라가며 전체 경로를 구성하는 함수
const buildBreadcrumbPath = (menu, menus) => {
  if (!menu) return [];

  const path = [{ title: menu.title, path: menu.path }];

  // parent가 있으면 재귀적으로 부모 경로 추가
  if (menu.parent) {
    const parentMenu = menus.find(m => m.name === menu.parent || m.path === menu.parent);
    if (parentMenu) {
      return [...buildBreadcrumbPath(parentMenu, menus), ...path];
    }
  }

  return path;
};

// 현재 pathname에 해당하는 메뉴 트리에서 title 경로를 찾아주는 함수
const findTitlePath = (pathname, menus) => {
  // 1. pathname에 해당하는 메뉴 찾기
  const currentMenu = findMenuByPath(pathname, menus);

  if (!currentMenu) {
    return [];
  }

  // 2. parent 관계를 따라 올라가며 전체 경로 구성
  return buildBreadcrumbPath(currentMenu, menus);
};

export default function Breadcrumb() {
  const theme = useTheme();
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const links = segments.map((_, i) => "/" + segments.slice(0, i + 1).join("/"));

  const titlePath = findTitlePath(pathname, menuItems);

  return (
    <Stack
      direction="row"
      spacing={0}
      sx={{
        px: "30px",
        pt: "38px",
        pb: "30px",
        bgcolor:  theme.palette.background.admin
      }}
    >
      {titlePath.map((item, index) => {
        const isLast = index === titlePath.length - 1;
        const href = item.path || links[index];

        return (
          <Stack key={href || index} direction="row" spacing={0} alignItems="center">
            {!isLast ? (
              // <Link href={href} style={{ textDecoration: "none" }}>
              <Typography
                sx={{
                  fontSize: "1.25rem",
                  fontWeight: 500,
                  lineHeight: "2rem",
                  color: "#888d91ff"
                }}
              >
                {item.title}
              </Typography>
            ) : (
              // </Link>
              <Typography
                sx={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  lineHeight: "2rem",
                  color: theme.palette.etc.text3
                }}
              >
                {item.title}
              </Typography>
            )}
            {!isLast && (
              <Image
                src={"/admin/AdminRightArrow.png"}
                alt="AdminRightArrow"
                width={24}
                height={24}
                style={{ margin: `0px 8px` }}
              />
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}
