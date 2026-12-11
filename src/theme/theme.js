"use client";

import { Inter, Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";

import { createTheme } from "@mui/material/styles";

// ===== Fonts =====
export const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  display: "swap"
});

export const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap"
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap"
});

export const caros = localFont({
  src: "../fonts/CarosSoftHeavy.woff2",
  display: "swap"
});

// ===== Palette =====
const palette = {
  brand: {
    primary: "var(--primary)", // #FF5500
    secondary: "var(--secondary)" // #EB5757
  },
  status: {
    success: "var(--success)", //#3c3c3c
    info: "var(--info)", //#666666
    error: "var(--error)", //#b42200
    warning: "var(--warning)" //#d5a100
  },
  gray: {
    G80: "var(--gray-G80)", // #3c3c3c
    G70: "var(--gray-G70)", // #7d7d7d
    G65: "var(--gray-G65)", // #939494
    G60: "var(--gray-G60)", // #9ea1a4
    G55: "var(--gray-G55)", // #a9afb3
    G50: "var(--gray-G50)", // #b3b3b3
    G45: "var(--gray-G45)", // #c7c7c7
    G40: "var(--gray-G40)", // #c5c5c5
    G35: "var(--gray-G35)", // #d9d9d9
    G33: "var(--gray-G33)", // #dddddd
    G30: "var(--gray-G30)", // #e0e0e0
    G25: "var(--gray-G25)", // #dcdff6
    G22: "var(--gray-G22)", // #e4e4e4
    G20: "var(--gray-G20)", // #ededed
    G18: "var(--gray-G18)", // #ececec
    G15: "var(--gray-G15)", // #fcfcfc
    G12: "var(--gray-G12)", // #f7f7f7
    G10: "var(--gray-G10)", // #fafafa
    G8: "var(--gray-G8)", // #eeeeee
    G5: "var(--gray-G5)" // #0000000d
  },
  etc: {
    textBlack: "var(--text-black)", // #000000
    textWhite: "var(--text-white)", // #ffffff
    text1: "var(--text-G1)", // #161718
    text2: "var(--text-G2)", // #212121
    text3: "var(--text-G3)", // #2c2c2c
    text4: "var(--text-G4)", // #353636
    text5: "var(--text-G5)", // #363737
    text6: "var(--text-G6)", // #333333
    text7: "var(--text-G7)", // #666666
    text8: "var(--text-G8)", // #858585
    text9: "var(--text-G9)", // #777777
    text10: "var(--text-G10)", // #878d91
    text11: "var(--text-G11)", // #868787
    text12: "var(--text-G12)" // #606266
  },

  border: {
    line1: "var(--line1)", // #b5b5b5
    line2: "var(--line2)", // #cfcfcf
    line3: "var(--line3)", // #0000001a
    line4: "var(--line4)", // #363737
    line5: "var(--line5)" // #333333
  },

  accent: {
    color1: "var(--color-accent1)", // #b42200
    color2: "var(--color-accent2)", // #d5a100
    color3: "var(--color-accent3)", // #37405a
    color4: "var(--color-accent4)", // #d5f5ff
    color5: "var(--color-accent5)", // #fedfff
    color6: "var(--color-accent6)", // #e9ffc9
    color7: "var(--color-accent7)", // #fffde1
    color8: "var(--color-accent8)" // #f6f6f4
  },
  primary: {
    main: "#FF5500",
    dark: "#EB5757"
  },
  text: {
    primary: "var(--text-G5)",
    secondary: "var(--text-G5)",
    primaryChannel: undefined,
    secondaryChannel: undefined
  },
  background: {
    default: "var(--background-main)",
    paper: "var(--background)",
    dashboard: "var(--background-dashboard)",
    primaryChannel: undefined,
    secondaryChannel: undefined,
    admin: "var(--background-admin)"
  }
};

// ===== Typography =====
const fontSize = {
  base: 16, // 1rem
  xxs: "0.625rem", // 10px
  xs: "0.75rem", // 12px
  fix13: "0.8125rem", // 13px
  sm: "0.875rem", // 14px
  fix15: "0.9375rem", // 15px
  default: "1rem", // 16px
  lg: "1.125rem", // 18px
  xl: "1.25rem", // 20px
  xl2: "1.375rem", // 22px
  xxl: "1.5rem", // 24px
  xxxl: "1.625rem", // 26px
  xl5: "1.75rem", // 28px
  xxxxl: "1.875rem", // 30px
  xxxxxl: "2.125rem" // 34px,
};

const fontWeight = {
  thin: 350,
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800
};

const lineHeight = {
  fixed14: "14px",
  fixed16: "16px",
  fixed22: "22px",
  fixed24: "24px",
  fixed30: "30px",
  100: "100%",
  108: "108%",
  110: "110%",
  120: "120%",
  121: "121%",
  130: "130%",
  140: "140%",
  150: "150%",
  161: "161%",
  160: "160%",
  170: "170%",
  180: "180%"
};

const createTypographyType = (size, weight, height) => {
  return {
    fontSize: fontSize[size] || size,
    fontWeight: fontWeight[weight] || weight,
    lineHeight: lineHeight[height] || height
  };
};

const typography = {
  // 신규 폰트 스타일
  fontFamily: `${notoSansKR.style.fontFamily}, ${inter.style.fontFamily},${pretendard.style.fontFamily},${caros.style.fontFamily}, sans-serif`,
  fontSize: fontSize.base, // 기본 1rem = 16px
  variable: {
    // xxxl (34px)
    xxxxxlBold150: createTypographyType("xxxxxl", "bold", "150"),
    // xxxl (30px)
    xxxxlBold140: createTypographyType("xxxxl", "bold", "140"),
    xxxxlBold150: createTypographyType("xxxxl", "bold", "150"),

    //  xl5 (28px)
    xl5Bold100: createTypographyType("xl5", "bold", "100"),
    xl5Bold140: createTypographyType("xl5", "bold", "140"),
    xl5SemiBold100: createTypographyType("xl5", "semiBold", "100"),
    xl5Regular120: createTypographyType("xl5", "regular", "120"),

    // xxxl (26px)
    xxxlBold100: createTypographyType("xxxl", "bold", "100"),

    // xxl (24px)
    xxlExtraBold100: createTypographyType("xxl", "extraBold", "100"),
    xxlBold100: createTypographyType("xxl", "bold", "100"),
    xxlBold140: createTypographyType("xxl", "bold", "140"),
    xxlMedium100: createTypographyType("xxl", "medium", "100"),
    xxlRegular140: createTypographyType("xxl", "regular", "140"),
    xxlExtraBold100Caros: {
      ...createTypographyType("xxl", "extraBold", "100"), // fontSize, fontWeight, lineHeight 가져오기
      fontFamily: caros.style.fontFamily // fontFamily 덮어쓰기
    },

    //  xl2 (22px)
    xl2Bold100: createTypographyType("xl2", "bold", "100"),
    xl2Bold120: createTypographyType("xl2", "bold", "120"),
    xl2SemiBold100: createTypographyType("xl2", "semiBold", "100"),
    xl2Medium120: createTypographyType("xl2", "medium", "120"),
    xl2Regular120: createTypographyType("xl2", "regular", "120"),

    // xl (20px)
    xlBold100: createTypographyType("xl", "bold", "100"),
    xlBold120: createTypographyType("xl", "bold", "120"),
    xlBold140: createTypographyType("xl", "bold", "140"),
    xlBold150: createTypographyType("xl", "bold", "150"),
    xlSemiBold100: createTypographyType("xl", "semiBold", "100"),
    xlSemiBold150: createTypographyType("xl", "semiBold", "150"),
    xlMedium150: createTypographyType("xl", "medium", "150"),
    xlMedium180: createTypographyType("xl", "medium", "180"),
    xlRegular100: createTypographyType("xl", "regular", "100"),
    xlRegular120: createTypographyType("xl", "regular", "120"),

    // lg (18px)
    lgBold100: createTypographyType("lg", "bold", "100"),
    lgBold120: createTypographyType("lg", "bold", "120"),
    lgBold150: createTypographyType("lg", "bold", "150"),
    lgMedium100: createTypographyType("lg", "medium", "100"),
    lgMedium150: createTypographyType("lg", "medium", "150"),
    lgMedium180: createTypographyType("lg", "medium", "180"),
    lgRegular140: createTypographyType("lg", "regular", "140"),
    lgRegularFixed22: createTypographyType("lg", "regular", "fixed22"),

    // default (16px)
    defaultBold121: createTypographyType("default", "bold", "121"),
    defaultBoldFixed30: createTypographyType("default", "bold", "fixed30"),
    defaultBold100: createTypographyType("default", "bold", "100"),
    defaultBold120: createTypographyType("default", "bold", "120"),
    defaultBold121: createTypographyType("default", "bold", "121"),
    defaultBold130: createTypographyType("default", "bold", "130"),
    defaultBold140: createTypographyType("default", "bold", "140"),
    defaultBold150: createTypographyType("default", "bold", "150"),
    defaultBold160: createTypographyType("default", "bold", "160"),
    defaultBold161: createTypographyType("default", "bold", "161"),
    defaultBold180: createTypographyType("default", "bold", "180"),
    defaultSemiBold100: createTypographyType("default", "semiBold", "100"),
    defaultSemiBold120: createTypographyType("default", "semiBold", "120"),
    defaultMediumFixed30: createTypographyType("default", "medium", "fixed30"),
    defaultMedium100: createTypographyType("default", "medium", "100"),
    defaultMedium120: createTypographyType("default", "medium", "120"),
    defaultMedium140: createTypographyType("default", "medium", "140"),
    defaultMedium150: createTypographyType("default", "medium", "150"),
    defaultRegularFixed22: createTypographyType("default", "regular", "fixed22"),
    defaultRegularFixed30: createTypographyType("default", "regular", "fixed30"),
    defaultRegular100: createTypographyType("default", "regular", "100"),
    defaultRegular130: createTypographyType("default", "regular", "130"),
    defaultRegular140: createTypographyType("default", "regular", "140"),
    defaultRegular150: createTypographyType("default", "regular", "150"),
    defaultRegular160: createTypographyType("default", "regular", "160"),
    defaultRegular180: createTypographyType("default", "regular", "180"),

    // fix15 (15px)
    fix15ExtraBold150: createTypographyType("fix15", "extraBold", "150"),
    fix15Bold100: createTypographyType("fix15", "bold", "100"),
    fix15Bold120: createTypographyType("fix15", "bold", "120"),
    fix15Bold140: createTypographyType("fix15", "bold", "140"),
    fix15Bold150: createTypographyType("fix15", "bold", "150"),
    fix15Medium100: createTypographyType("fix15", "medium", "100"),
    fix15Medium120: createTypographyType("fix15", "medium", "120"),
    fix15Medium130: createTypographyType("fix15", "medium", "130"),
    fix15Medium140: createTypographyType("fix15", "medium", "140"),
    fix15Medium150: createTypographyType("fix15", "medium", "150"),
    fix15MediumFixed14: createTypographyType("fix15", "medium", "fixed14"),
    fix15MediumFixed24: createTypographyType("fix15", "medium", "fixed24"),
    fix15MediumFixed30: createTypographyType("fix15", "medium", "fixed30"),
    fix15Regular100: createTypographyType("fix15", "regular", "100"),
    fix15Regular108: createTypographyType("fix15", "regular", "108"),
    fix15Regular110: createTypographyType("fix15", "regular", "110"),
    fix15Regular120: createTypographyType("fix15", "regular", "120"),
    fix15Regular140: createTypographyType("fix15", "regular", "140"),
    fix15Regular150: createTypographyType("fix15", "regular", "150"),
    fix15Regular160: createTypographyType("fix15", "regular", "160"),
    fix15RegularFixed22: createTypographyType("fix15", "regular", "fixed22"),
    fix15ThinFixed30: createTypographyType("fix15", "thin", "fixed30"),

    // sm (14px)
    smExtraBold150: createTypographyType("sm", "extraBold", "150"),
    smBold100: createTypographyType("sm", "bold", "100"),
    smBold120: createTypographyType("sm", "bold", "120"),
    smBold140: createTypographyType("sm", "bold", "140"),
    smBold150: createTypographyType("sm", "bold", "150"),
    smMedium100: createTypographyType("sm", "medium", "100"),
    smMedium120: createTypographyType("sm", "medium", "120"),
    smMedium130: createTypographyType("sm", "medium", "130"),
    smMedium140: createTypographyType("sm", "medium", "140"),
    smMedium150: createTypographyType("sm", "medium", "150"),
    smMedium170: createTypographyType("sm", "medium", "170"),
    smMediumFixed14: createTypographyType("sm", "medium", "fixed14"),
    smMediumFixed24: createTypographyType("sm", "medium", "fixed24"),
    smMediumFixed30: createTypographyType("sm", "medium", "fixed30"),
    smRegular100: createTypographyType("sm", "regular", "100"),
    smRegular108: createTypographyType("sm", "regular", "108"),
    smRegular110: createTypographyType("sm", "regular", "110"),
    smRegular120: createTypographyType("sm", "regular", "120"),
    smRegular140: createTypographyType("sm", "regular", "140"),
    smRegular150: createTypographyType("sm", "regular", "150"),
    smRegularFixed22: createTypographyType("sm", "regular", "fixed22"),
    smThinFixed30: createTypographyType("sm", "thin", "fixed30"),

    // fix13 (13px)
    fix13Bold100: createTypographyType("fix13", "bold", "100"),
    fix13Medium100: createTypographyType("fix13", "medium", "100"),
    fix13Medium150: createTypographyType("fix13", "medium", "150"),
    fix13Regular100: createTypographyType("fix13", "regular", "100"),
    fix13Regular120: createTypographyType("fix13", "regular", "120"),
    fix13Regular150: createTypographyType("fix13", "regular", "150"),
    fix13Regular160: createTypographyType("fix13", "regular", "160"),

    // xs (12px)
    xsBold108: createTypographyType("xs", "bold", "108"),
    xsBold100: createTypographyType("xs", "bold", "100"),
    xsBold150: createTypographyType("xs", "bold", "150"),
    xsMedium108: createTypographyType("xs", "medium", "108"),
    xsMediumFixed16: createTypographyType("xs", "medium", "fixed16"),
    xsMedium100: createTypographyType("xs", "medium", "100"),
    xsMedium120: createTypographyType("xs", "medium", "120"),
    xsMedium150: createTypographyType("xs", "medium", "150"),
    xsRegularFixed14: createTypographyType("xs", "regular", "fixed14"),
    xsRegular100: createTypographyType("xs", "regular", "100"),
    xsRegular108: createTypographyType("xs", "regular", "108"),
    xsRegular120: createTypographyType("xs", "regular", "120"),
    xsRegular130: createTypographyType("xs", "regular", "130"),
    xsRegular140: createTypographyType("xs", "regular", "140"),
    xsRegular150: createTypographyType("xs", "regular", "150"),
    xsRegular160: createTypographyType("xs", "regular", "160"),
    xsRegular180: createTypographyType("xs", "regular", "180"),
    xsMedium180Caros: {
      ...createTypographyType("xs", "medium", "180"),
      fontFamily: caros.style.fontFamily
    },

    // xxs (10px)
    xxsRegular100: createTypographyType("xxs", "regular", "100"),
    xxsRegular140: createTypographyType("xxs", "regular", "140"),
    xxsRegular108: createTypographyType("xxs", "regular", "108"),
    xxsBold100: createTypographyType("xxs", "bold", "100")
  },

  // 기존 폰트 스타일
  adminGridHeader: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    lineHeight: "120%"
  },
  adminGridRow: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.regular,
    lineHeight: "120%"
  },
  adminSidebar: {
    fontSize: fontSize.default,
    fontWeight: fontWeight.semiBold,
    lineHeight: "120%"
  },
  buttonLabel: {
    fontSize: fontSize.default,
    fontWeight: fontWeight.medium,
    lineHeight: "100%"
  },
  dashboard: {
    1: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.medium,
      lineHeight: "100%"
    },
    // 조회수
    2: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.regular,
      lineHeight: "100%"
    },
    3: {
      fontSize: fontSize.xl,
      fontWeight: fontWeight.bold,
      lineHeight: "100%"
    },
    // 판매자 유형 선택 ( Prime 신청)
    4: {
      fontSize: fontSize.xl,
      fontWeight: fontWeight.bold,
      lineHeight: "120%"
    },
    //휴대전화 본인인증을 통해 기존 가입이력을 확인합니다.부분
    5: {
      fontSize: fontSize.xl,
      fontWeight: fontWeight.regular,
      lineHeight: "120%",
      color: "hsla(0, 0%, 52%, 1)"
    },
    agreeSectionTitle: {
      fontSize: fontSize.default,
      fontWeight: fontWeight.medium,
      lineHeight: "150%",
      color: "hsla(180, 1%, 21%, 1)"
    },
    content: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.regular,
      lineHeight: "150%"
    },
    footer: {
      default: {
        fontSize: fontSize.xs, //12px
        fontWeight: fontWeight.regular,
        lineHeight: "108%"
      },
      bold: {
        fontSize: fontSize.xs, //12px
        fontWeight: fontWeight.bold,
        lineHeight: "108%"
      }
    }
  }
};

// ===== Layouts (공통 레이아웃 스타일) =====
const layouts = {
  // Container 관련 CSS
  flexContainerCenter: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  flexContainerBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  flexContainerStart: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center"
  },
  flexContainerEnd: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center"
  },

  flexAlignCenter: {
    display: "flex",
    alignItems: "center"
  },
  flexColumn: {
    display: "flex",
    flexDirection: "column"
  },
  flexColumnCenter: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  flexColumnStart: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start"
  },
  flexColumnEnd: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end"
  }
};

const components = {
  MuiButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        boxSizing: "border-box",
        borderRadius: "6px",
        textTransform: "none",
        boxShadow: "none",
        padding: "10px 20px",
        transition: "all 0.2s ease",
        ...theme.typography.variable.defaultMedium120
      })
    },
    variants: [
      {
        props: { variant: "default" },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.brand.primary,
          color: "#fff",
          "&:hover": {
            backgroundColor: `#E64D00`
          }
        })
      },
      {
        props: { variant: "default-dark" },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.brand.secondary,
          color: "#fff",
          "&:hover": {
            backgroundColor: `#D94545`
          }
        })
      },
      {
        props: { variant: "secondary" },
        style: ({ theme }) => ({
          backgroundColor: "var(--btn-secondary)",
          color: theme.palette.etc.textBlack,
          "&:hover": {
            backgroundColor: theme.palette.gray.G30
          }
        })
      },
      {
        props: { variant: "dark" },
        style: ({ theme }) => ({
          backgroundColor: "var(--btn-dark)",
          color: theme.palette.etc.textWhite,
          "&:hover": {
            backgroundColor: theme.palette.etc.text9
          }
        })
      },
      {
        props: { variant: "text" },
        style: ({ theme }) => ({
          backgroundColor: "transparent",
          color: theme.palette.etc.text5,
          boxShadow: "none",
          padding: 0,
          minWidth: "auto",
          "&:hover": {
            backgroundColor: "none"
          }
        })
      },
      {
        props: { variant: "outlined" },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.background.default,
          border: theme.presets.createBorder(),
          color: theme.palette.etc.text5,
          "&:hover": {
            backgroundColor: theme.palette.gray.G12
          }
        })
      },
      {
        props: { variant: "disabled" },
        style: ({ theme }) => ({
          backgroundColor: "var(--btn-disabled)",
          color: theme.palette.gray.G22.text8,
          pointerEvents: "none",
          cursor: "not-allowed",
          "&:hover": {
            backgroundColor: "none"
          }
        })
      }
    ]
  }
};

// 기본 스타일 값을 기준으로, 필요 시 인자를 통해 커스터마이징 가능한 프리셋
const presets = {
  // border 기본 (black, 10%),1px,solid
  createBorder: (color = theme.palette.border.line3, thickness = "1px", style = "solid") => `${thickness} ${style} ${color}`
};

// ===== Create Theme =====
const theme = createTheme({
  cssVariables: true,
  palette,
  typography,
  layouts,
  components,
  presets,
  breakpoints: {
    values: {
      xs: 360,
      sm: 768,
      md: 1024,
      lg: 1280,
      xl: 1920
    }
  }
});

export default theme;
