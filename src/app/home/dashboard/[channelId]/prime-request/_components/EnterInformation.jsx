"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useParams } from "next/navigation";

import {
  Box,
  Button,
  Divider,
  Drawer,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from "@mui/material";

import { CommonButton } from "@/components/common";

import { BankSelectModal, PostCodeModal } from "@/app/home/dashboard/[channelId]/prime-request/_components";
import useIsMobile from "@/hooks/useIsMobile";
import { ChevronDown } from "lucide-react";
import { useSession } from "next-auth/react";

import useBizNoStore from "@/store/bizNoStore";
import useSnackbarStore from "@/store/snackbarStore";

import api from "@/utils/api";

import theme from "../../../../../../theme/theme";

// ============================================
// 공통 스타일 정의
// ============================================
const getTextFieldStyles =
  (isMobile, additionalSx = {}) =>
  themeObj => ({
    width: "100%",
    "& .MuiInputBase-root": {
      height: "100%",
      maxHeight: isMobile ? "40px" : "50px",
      py: 2,
      border: `1px solid ${themeObj.palette.border.line3}`,
      borderRadius: "8px"
    },
    "& .MuiInputBase-input": {
      ...themeObj.typography.variable.defaultMedium100,
      fontSize: isMobile ? "0.875rem" : "1rem",
      color: themeObj.palette.etc.text5
    },
    ...additionalSx
  });

const getReadOnlyFieldStyles = isMobile => themeObj => ({
  width: "100%",
  height: "100%",
  maxHeight: isMobile ? "40px" : "50px",
  "& .MuiInputBase-input": { py: "12px", fontSize: isMobile ? "0.875rem" : "1rem" },
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    bgcolor: themeObj.palette.gray.G12,
    border: `1px solid ${themeObj.palette.border.line3}`,
    height: isMobile ? "40px" : "50px",
    ...themeObj.typography.variable.defaultMedium100,
    fieldset: { border: "none !important" },
    "& .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${themeObj.palette.border.line3}`,
      borderRadius: "8px"
    }
  }
});

const getLabelStyles = isMobile => themeObj => ({
  ...themeObj.typography.variable.defaultMedium100,
  color: isMobile ? themeObj.palette.etc.text12 : themeObj.palette.etc.text8,
  fontSize: isMobile ? "0.875rem" : "1rem"
});

// ============================================
// 모바일 바텀시트 Select 컴포넌트
// ============================================
const MobileBottomSheetSelect = ({ open, onClose, title, options, value, onChange }) => {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          top: "auto",
          bottom: 10,
          left: 10,
          right: 10,
          transform: "translateX(-50%)",
          width: "calc(100% - 20px)",
          maxWidth: "calc(100% - 20px)",
          maxHeight: "70vh",
          borderRadius: "20px"
        }
      }}
    >
      {/* 핸들 바 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          pt: 1.5,
          pb: 1
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 4,
            bgcolor: "grey.300",
            borderRadius: 2
          }}
        />
      </Box>

      {/* 제목 */}
      <Box sx={{ px: 3, py: 2 }}>
        <Typography
          sx={themeObj => ({
            fontSize: "0.875rem",
            fontWeight: 500,
            color: themeObj.palette.etc.text5
          })}
        >
          {title}
        </Typography>
      </Box>

      <Divider />

      {/* 옵션 리스트 */}
      <List sx={{ pb: 4 }}>
        {options.map(option => {
          const isSelected = value === option.value;
          return (
            <ListItem key={option.value} disablePadding>
              <ListItemButton
                onClick={() => {
                  onChange(option.value);
                  onClose();
                }}
                sx={{
                  py: 2,
                  px: 3
                }}
              >
                <ListItemText
                  primary={option.label}
                  primaryTypographyProps={{
                    sx: themeObj => ({
                      fontSize: "0.875rem",
                      fontWeight: isSelected ? 600 : 400,
                      color: isSelected ? themeObj.palette.brand.primary : themeObj.palette.etc.text5
                    })
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
};

// 모바일용 Select 트리거 버튼
const MobileSelectTrigger = ({ value, placeholder, onClick, isMobile }) => (
  <Button
    onClick={onClick}
    sx={themeObj => ({
      width: "138px",
      height: isMobile ? "40px" : "42px",
      borderRadius: "8px",
      border: `1px solid ${themeObj.palette.border.line3}`,
      "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      bgcolor: "transparent",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      px: 1.5,
      textTransform: "none",
      "&:hover": {
        bgcolor: "transparent",
        border: `1px solid ${themeObj.palette.border.line3}`
      }
    })}
  >
    <Typography
      sx={themeObj => ({
        fontSize: "14px",
        fontWeight: 400,
        color: value ? themeObj.palette.etc.text5 : themeObj.palette.etc.text8,
        textAlign: "left"
      })}
    >
      {value || placeholder}
    </Typography>
    <ChevronDown strokeWidth={1.5} size={20} stroke="var(--text-G7)" />
  </Button>
);

// ============================================
// 공통 컴포넌트 정의
// ============================================

// 폼 라벨 컴포넌트
const FormLabel = ({ label, required = false, isMobile, multiLine = false, forceStart = false, pt: ptProp }) => (
  <Box
    sx={{
      width: "100%",
      maxWidth: isMobile && multiLine ? "100%" : "110px",
      minHeight: isMobile ? "40px" : "50px",
      display: "flex",
      alignItems: (forceStart || ptProp) && !isMobile ? "flex-start" : "center",
      pt: !isMobile ? (ptProp ?? (forceStart ? "15px" : 0)) : 0
    }}
  >
    <Typography
      sx={themeObj => ({
        ...getLabelStyles(isMobile)(themeObj),
        whiteSpace: multiLine ? "pre-line" : "nowrap",
        display: isMobile && multiLine ? "flex" : "inline-block",
        gap: isMobile && multiLine ? "4px" : 0,
        lineHeight: "120%"
      })}
    >
      {label}{" "}
      {required && (
        <Box component="span" sx={themeObj => ({ color: themeObj.palette.brand.primary })}>
          *
        </Box>
      )}
    </Typography>
  </Box>
);

// 폼 행 컴포넌트 (라벨 + 입력 필드)
const FormRow = ({ label, required, isMobile, children, multiLine = false, spacing, forceRow = false }) => (
  <Stack
    direction={forceRow ? "row" : isMobile ? "column" : "row"}
    spacing={spacing ?? (isMobile ? (forceRow ? "10px" : "0") : "30px")}
    alignItems={forceRow && isMobile ? "center" : "flex-start"}
  >
    <FormLabel label={label} required={required} isMobile={isMobile} multiLine={multiLine} />
    <Stack direction="row" spacing={isMobile ? "4px" : "10px"} sx={{ width: "100%", flex: 1 }}>
      {children}
    </Stack>
  </Stack>
);

// 읽기 전용 값 표시 행
const ReadOnlyRow = ({ label, value, isMobile }) => (
  <Stack direction="row" spacing={isMobile ? "10px" : "30px"}>
    <FormLabel label={label} isMobile={isMobile} />
    <Box
      sx={{
        width: "100%",
        maxWidth: "110px",
        height: "100%",
        minHeight: isMobile ? "40px" : "50px",
        display: "flex",
        alignItems: "center"
      }}
    >
      <Typography
        sx={themeObj => ({
          ...themeObj.typography.variable.defaultMedium100,
          fontSize: isMobile ? "0.875rem" : "1rem",
          color: themeObj.palette.etc.text5
        })}
      >
        {value || "-"}
      </Typography>
    </Box>
  </Stack>
);

// 텍스트 입력 필드 컴포넌트
const FormTextField = ({
  value,
  onChange,
  placeholder,
  isMobile,
  readOnly = false,
  type = "text",
  maxWidth,
  additionalSx = {}
}) => (
  <TextField
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    type={type}
    InputProps={{ readOnly }}
    inputProps={type === "tel" ? { inputMode: "numeric", pattern: "[0-9]*" } : undefined}
    sx={themeObj => ({
      "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      ...getTextFieldStyles(isMobile, additionalSx)(themeObj),
      ...(maxWidth && { maxWidth })
    })}
  />
);

// 파일 업로드 행 컴포넌트
const FileUploadRow = ({
  label,
  required = false,
  file,
  onUpload,
  onRemove,
  helperText,
  isMobile,
  fileInputKey,
  accept = ".pdf,.pptx,.doc,.docx,.jpg,.jpeg,.png",
  pt
}) => (
  <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "0" : "30px"} alignItems="flex-start">
    <FormLabel label={label} required={required} isMobile={isMobile} multiLine={!isMobile} forceStart={!isMobile} pt={pt} />
    <Stack direction="row" spacing={isMobile ? "4px" : "10px"} sx={{ width: "100%" }}>
      <Stack gap={0.5} width="100%">
        <TextField
          value={file?.name || ""}
          InputProps={{
            readOnly: true,
            startAdornment: (
              <InputAdornment position="start">
                <Image src="/dashboard/Attachment.png" alt="Attachment" width={24} height={24} />
              </InputAdornment>
            )
          }}
          sx={themeObj => ({
            ...getReadOnlyFieldStyles(isMobile)(themeObj)
          })}
        />
        {helperText && (
          <Typography
            sx={themeObj => ({
              ...themeObj.typography.variable.xsRegular120,
              color: themeObj.palette.etc.text8,
              minHeight: "18px"
            })}
          >
            {helperText}
          </Typography>
        )}
      </Stack>
      <CommonButton
        component="label"
        text="파일 첨부"
        maxHeight={isMobile ? "40px" : "50px"}
        textSx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
        sx={themeObj => ({
          height: "50px",
          bgcolor: themeObj.palette.gray.G12,
          borderRadius: "8px",
          maxWidth: "100px",
          border: `1px solid ${themeObj.palette.border.line1}`,
          ...themeObj.typography.variable.defaultMedium100,
          color: themeObj.palette.etc.text8
        })}
      >
        <input key={fileInputKey} type="file" hidden accept={accept} onChange={onUpload} />
      </CommonButton>
      {file && (
        <CommonButton
          onClick={onRemove}
          text="삭제"
          maxHeight={isMobile ? "40px" : "50px"}
          textSx={{ fontSize: isMobile ? "0.875rem" : "1rem", color: "#fff" }}
          sx={{
            bgcolor: theme.palette.brand.secondary,
            borderRadius: "8px",
            maxWidth: "60px",
            minWidth: "60px",
            height: "50px"
          }}
        />
      )}
    </Stack>
  </Stack>
);

// 섹션 헤더 컴포넌트
const SectionHeader = ({ title, description, isMobile }) => (
  <Stack
    direction={isMobile ? "column" : "row"}
    spacing={isMobile ? 1 : 4}
    sx={{ alignItems: isMobile ? "flex-start" : "flex-end" }}
  >
    <Typography
      sx={themeObj => ({
        ...themeObj.typography.dashboard[3],
        fontSize: isMobile ? "1.125rem" : "1.25rem",
        lineHeight: "120%",
        color: themeObj.palette.etc.textBlack
      })}
    >
      {title}
    </Typography>
    {description && (
      <Typography
        sx={themeObj => ({
          fontSize: isMobile ? "0.875rem" : "1rem",
          fontWeight: 400,
          lineHeight: "100%",
          color: themeObj.palette.etc.text8
        })}
      >
        {description}
      </Typography>
    )}
  </Stack>
);

// 요일 선택 버튼 컴포넌트
const DaySelector = ({ publishCount, selectedDays, isEverydayActive, toggleEveryday, toggleDay, allDays, isMobile }) => (
  <Stack direction="row" sx={{ flexWrap: "wrap" }}>
    <Button
      onClick={toggleEveryday}
      disabled={!publishCount}
      sx={{
        minWidth: isMobile ? 42 : 48,
        height: 36,
        fontSize: "0.875rem",
        bgcolor: isEverydayActive ? theme.palette.etc.textWhite : theme.palette.gray.G12,
        border: `0.5px solid ${isEverydayActive ? theme.palette.brand.primary : theme.palette.border.line3}`,
        color: isEverydayActive ? theme.palette.brand.primary : theme.palette.etc.text8,
        borderRadius: "8px 0 0 8px"
      }}
    >
      매일
    </Button>
    {allDays.map(day => {
      const isSelected = selectedDays.includes(day);
      return (
        <Button
          key={day}
          onClick={() => toggleDay(day)}
          disabled={!publishCount || isEverydayActive}
          sx={{
            minWidth: isMobile ? 42 : 48,
            height: 36,
            fontSize: "0.875rem",
            bgcolor: isSelected ? theme.palette.etc.textWhite : theme.palette.gray.G12,
            border: `0.5px solid ${isSelected ? theme.palette.brand.primary : theme.palette.border.line3}`,
            color: isSelected ? theme.palette.brand.primary : theme.palette.etc.text8,
            borderRadius: 0,
            "&:last-child": { borderRadius: "0 8px 8px 0 !important" }
          }}
        >
          {day}
        </Button>
      );
    })}
  </Stack>
);

// Select 아이콘 컴포넌트
const SelectIcon = ({ ...props }) => <ChevronDown {...props} strokeWidth={1.5} size={20} stroke="var(--text-G7)" />;

// ============================================
// 상수 정의
// ============================================
const subscription = {
  label:
    "판매자 정보는 데모캐스트 Prime 채널 홈 하단 영역에 한해 노출됩니다. 이는 전자상거래 플랫폼 사업자의 의무사항으로, 판매자의 신원 정보를 이용자에게 공개하도록 규정한 법 조항(전자상거래 등에서의 소비자보호에 관한 법류 제10조)에 의거하고 있습니다.",
  mobileLabel:
    "판매자 정보는 데모캐스트 Prime 채널 홈 하단 영역에 한해 노출됩니다.\n\n이는 전자상거래 플랫폼 사업자의 의무사항으로, 판매자의 신원 정보를 이용자에게 공개하도록\n\n규정한 법 조항(전자상거래 등에서의 소비자보호에 관한 법류 제10조)에 의거하고 있습니다."
};

const SELLER_TYPE_LABEL = {
  SOLE: "개인 사업자",
  CORPORATION: "법인 사업자"
};

const TYPE_MAP = {
  business: "BUSINESS",
  seal: "SEAL_CERTIFICATE",
  account: "BANK_ACCOUNT",
  invest: "INVEST",
  etc: "ETC"
};

const PUBLISH_OPTIONS = [
  { label: "주 1회", value: "주 1회" },
  { label: "주 2회", value: "주 2회" },
  { label: "주 3회", value: "주 3회" },
  { label: "주 4회", value: "주 4회" },
  { label: "주 5회", value: "주 5회" },
  { label: "주 6회", value: "주 6회" },
  { label: "주 7회", value: "주 7회" }
];

const ALL_DAYS = ["월", "화", "수", "목", "금", "토", "일"];
const SALE_TYPE_OPTIONS = ["월 정기 구독"];

// ============================================
// 유틸리티 함수
// ============================================
const formatBizNo = num => {
  if (!num) return "";
  const onlyNum = num.replace(/\D/g, "");
  if (onlyNum.length !== 10) return num;
  return `${onlyNum.slice(0, 3)}-${onlyNum.slice(3, 5)}-${onlyNum.slice(5, 10)}`;
};

// ============================================
// 메인 컴포넌트
// ============================================
export default function EnterInformation({ onPrev, onNext }) {
  const isMobile = useIsMobile();
  const showSnackbar = useSnackbarStore(state => state.showSnackbar);
  const bizNo = useBizNoStore(state => state.bizNo);
  const sellerType = useBizNoStore(state => state.sellerType);
  const { data: session } = useSession();
  const params = useParams();
  const channelId = params?.channelId;

  // 기본 정보 상태
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [representative, setRepresentative] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // 주소 상태
  const [zipcode, setZipcode] = useState("");
  const [roadAddress, setRoadAddress] = useState("");
  const [detailAddress, setDetailAddress] = useState("");
  const [postCodeModalOpen, setPostCodeModalOpen] = useState(false);

  // 은행 정보 상태
  const [bankCode, setBankCode] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [bankOwnerName, setBankOwnerName] = useState("");
  const [bankList, setBankList] = useState([]);
  const [bankNameDisplay, setBankNameDisplay] = useState("");
  const [bankModalOpen, setBankModalOpen] = useState(false);

  // 서비스 정보 상태
  const [serviceUrlInput, setServiceUrlInput] = useState("");
  const [validatedServiceUrl, setValidatedServiceUrl] = useState("");
  const [value, setValue] = useState("");
  const [selected, setSelected] = useState("");

  // 발행 정보 상태
  const [publishCount, setPublishCount] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [isEverydayActive, setIsEverydayActive] = useState(false);

  // 모바일 바텀시트 상태
  const [publishCountSheetOpen, setPublishCountSheetOpen] = useState(false);

  // 레퍼런스 상태
  const [referenceInput, setReferenceInput] = useState("");
  const [referenceList, setReferenceList] = useState([]);
  const [reference, setReference] = useState("");

  // 파일 상태
  const [fileInputKey, setFileInputKey] = useState(Date.now());
  const [uploadedFiles, setUploadedFiles] = useState({
    business: null,
    seal: null,
    account: null,
    invest: null,
    etc: null
  });

  // ============================================
  // 핸들러 함수
  // ============================================
  const handleSelectBank = bank => {
    setBankCode(bank.code);
    setBankNameDisplay(bank.bankName);
    setBankModalOpen(false);
  };

  const handleFileUpload = (event, type) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (type === "etc") {
      const allowedExtensions = ["pdf", "pptx", "docx"];
      const fileExtension = file.name.split(".").pop().toLowerCase();

      if (!allowedExtensions.includes(fileExtension)) {
        alert("PDF, PPTX, DOCX 파일만 업로드할 수 있습니다.");
        return;
      }

      const maxSize = 10 * 1024 * 1024;
      if (file.size > maxSize) {
        alert("파일 용량은 10MB 이하만 업로드할 수 있습니다.");
        return;
      }
    }

    setUploadedFiles(prev => ({ ...prev, [type]: file }));
  };

  const handleFileRemove = type => {
    setUploadedFiles(prev => ({ ...prev, [type]: null }));
  };

  const getMaxSelectable = () => {
    if (!publishCount) return 7;
    return Number(publishCount.replace("주 ", "").replace("회", ""));
  };

  const handlePublishCountChange = value => {
    setPublishCount(value);
    setSelectedDays([]);
    setIsEverydayActive(value === "주 7회");
  };

  const toggleEveryday = () => {
    if (publishCount !== "주 7회") return;
    setIsEverydayActive(prev => {
      const newState = !prev;
      if (newState) setSelectedDays([]);
      return newState;
    });
  };

  const toggleDay = day => {
    const maxSelectable = getMaxSelectable();
    if (isEverydayActive) setIsEverydayActive(false);

    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
      return;
    }

    if (selectedDays.length >= maxSelectable) return;
    setSelectedDays([...selectedDays, day]);
  };

  const handlePostcode = () => {
    if (!window.daum || !window.daum.Postcode) {
      alert("주소 검색 기능을 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.");
      return;
    }
    setPostCodeModalOpen(true);
  };

  const handlePostcodeComplete = data => {
    setZipcode(data.zonecode);
    setRoadAddress(data.roadAddress);
  };

  // ============================================
  // 유효성 검사
  // ============================================
  const validateFields = () => {
    const requiredFields = [
      { key: businessName, label: "상호명" },
      { key: representative, label: "대표자" },
      { key: zipcode, label: "우편번호" },
      { key: roadAddress, label: "사업장 주소" },
      { key: detailAddress, label: "상세 주소" },
      { key: email, label: "이메일" },
      { key: phoneNumber, label: "전화번호" },
      { key: bankNameDisplay, label: "은행명" },
      { key: bankAccount, label: "계좌번호" }
    ];

    const requiredFiles = [
      { key: uploadedFiles.business, label: "사업자등록증" },
      { key: uploadedFiles.seal, label: "인감증명서" },
      { key: uploadedFiles.account, label: "통장사본" }
    ];

    for (const field of requiredFields) {
      if (!field.key || field.key.trim() === "") {
        showSnackbar(`${field.label}을(를) 입력해주세요.`, "error");
        return false;
      }
    }

    for (const file of requiredFiles) {
      if (!file.key) {
        showSnackbar(`${file.label} 파일을 첨부해주세요.`, "error");
        return false;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showSnackbar("올바른 이메일 주소를 입력해주세요.", "error");
      return false;
    }

    if (!value.trim()) {
      showSnackbar("콘텐츠 소개를 입력해주세요.", "error");
      return false;
    }

    if (!selected) {
      showSnackbar("판매유형을 선택해주세요.", "error");
      return false;
    }

    if (!publishCount) {
      showSnackbar("발행횟수를 선택해주세요.", "error");
      return false;
    }

    if (!referenceInput.trim() && referenceList.length === 0 && !uploadedFiles.etc) {
      showSnackbar("레퍼런스 정보를 입력하거나 파일을 첨부해주세요.", "error");
      return false;
    }

    return true;
  };

  // ============================================
  // API 호출
  // ============================================
  const fetchSellerInfoGet = async () => {
    try {
      const formData = new FormData();

      const uploadDay = isEverydayActive ? "매일" : selectedDays.map(d => `${d}요일`).join(",");

      const primeRequest = {
        sellerType,
        businessName,
        representative,
        businessRegistrationNumber: bizNo,
        businessAddress: `${roadAddress} ${detailAddress}`.trim(),
        email,
        phoneNumber,
        bankCode,
        bankAccount,
        bankOwnerName,
        handleAddress: validatedServiceUrl,
        contentIntro: value,
        sellType: "MONTHLY",
        upload: "1회 이상",
        uploadDay,
        reference,
        channelId,
        typeList: []
      };

      const order = ["business", "seal", "account", "invest", "etc"];
      order.forEach(typeKey => {
        const file = uploadedFiles[typeKey];
        if (file) {
          formData.append("files", file);
          primeRequest.typeList.push(TYPE_MAP[typeKey]);
        }
      });

      formData.append("primeRequest", new Blob([JSON.stringify(primeRequest)], { type: "application/json" }));

      const response = await api.post("/prime", formData);
      return response.data.returnMessage === "success";
    } catch (error) {
      // console.error("프라임 신청 실패", error);
      return false;
    }
  };

  // ============================================
  // Effects
  // ============================================
  useEffect(() => {
    const channelList = session?.user?.channelList;
    if (!channelList) return;

    const currentChannel = channelList.find(ch => Number(ch.channelId) === Number(channelId));

    if (currentChannel?.handle) {
      setServiceUrlInput(`https://www.example.com/home/channel/${currentChannel.handle}`);
    }
  }, [session, channelId]);

  useEffect(() => {
    if (publishCount !== "주 7회") {
      setIsEverydayActive(false);
    }
  }, [publishCount]);

  useEffect(() => {
    const fetchBankList = async () => {
      try {
        const res = await api.get("/bank-code");
        if (res.data.returnCode === 200) {
          setBankList(res.data.data);
        }
      } catch (err) {
        // console.error("은행 목록 조회 실패:", err);
      }
    };
    fetchBankList();
  }, []);

  useEffect(() => {
    if (document.querySelector('script[src*="postcode"]')) return;

    const script = document.createElement("script");
    script.src = "https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.async = true;
    script.onload = () => {
      // console.log("Daum Postcode 스크립트 로드 완료");
    };
    document.body.appendChild(script);

    const fetchSellerInfo = async () => {
      try {
        const response = await api.get("/prime");
        const { data } = response.data;
        if (data) {
          setName(data.name || "");
          setDisplayName(data.displayName || "");
        }
      } catch (error) {
        // console.error("판매자 정보 불러오기 실패", error);
      }
    };
    fetchSellerInfo();
  }, []);

  // ============================================
  // 렌더링
  // ============================================
  return (
    <Stack spacing={isMobile ? "20px" : "30px"}>
      {/* 모바일 바텀시트 */}
      <MobileBottomSheetSelect
        open={publishCountSheetOpen}
        onClose={() => setPublishCountSheetOpen(false)}
        title="발행횟수"
        options={PUBLISH_OPTIONS}
        value={publishCount}
        onChange={handlePublishCountChange}
      />

      {/* 판매자 정보 예시 박스 */}
      <Box sx={themeObj => ({ py: "14px", px: "18px", bgcolor: themeObj.palette.gray.G12, borderRadius: "12px" })}>
        <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "10px" : "21px"}>
          <Stack
            spacing={1}
            p={1}
            sx={themeObj => ({
              width: "100%",
              maxWidth: isMobile ? "100%" : "183.3333282470703px",
              height: "100%",
              maxHeight: "140px",
              bgcolor: themeObj.palette.etc.textWhite,
              borderRadius: "12px",
              border: `0.5px solid ${themeObj.palette.border.line3}`
            })}
          >
            <Box
              sx={themeObj => ({
                height: "100%",
                maxHeight: "17px",
                borderBottom: `1px solid ${themeObj.palette.border.line3}`,
                pb: 1
              })}
            >
              <Typography
                sx={themeObj => ({
                  fontSize: "0.625rem",
                  fontWeight: 600,
                  lineHeight: "0.625rem",
                  color: themeObj.palette.text.primary
                })}
              >
                판매자 정보 확인
              </Typography>
            </Box>
            <Stack p={1} spacing={0.5} sx={themeObj => ({ bgcolor: themeObj.palette.gray.G12 })}>
              {[
                { label: "상호명", value: "다락주식" },
                { label: "대표자", value: "이민재" },
                { label: "사업자등록번호", value: "000-00-00000" },
                { label: "사업장 주소", value: "(우:012345) 서울특별시 강남구 역삼동 홍길동 빌딩 0층 000호" },
                { label: "이메일", value: "DKSLKLDRI@gmail.com" },
                { label: "전화번호", value: "0101231234" }
              ].map((item, idx) => (
                <Stack key={idx} direction="row" spacing={1.3}>
                  <Typography
                    sx={{ fontSize: "0.375rem", fontWeight: 400, width: "42px", color: theme.palette.etc.text9, flexShrink: 0 }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{ fontSize: "0.375rem", fontWeight: 400, color: theme.palette.etc.textBlack, lineHeight: "1.5" }}
                  >
                    {item.value}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
          <Stack sx={{ pt: isMobile ? "0" : "45px" }} spacing="10px">
            <Typography
              sx={themeObj => ({
                ...themeObj.typography.variable.smMedium130,
                fontSize: isMobile ? "0.75rem" : "0.875rem",
                color: themeObj.palette.etc.textBlack,
                fontWeight: 600,
                lineHeight: "120%"
              })}
            >
              판매자 정보 노출 예시
            </Typography>
            <Typography
              sx={themeObj => ({
                ...themeObj.typography.variable.xsRegular140,
                fontSize: isMobile ? "11px" : "0.75rem",
                lineHeight: isMobile ? "120%" : "140%",
                color: themeObj.palette.etc.text8
              })}
            >
              {isMobile
                ? subscription.mobileLabel.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))
                : subscription.label}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      {/* 판매자 정보 섹션 */}
      <Stack spacing={isMobile ? "30px" : "40px"}>
        <SectionHeader
          title="판매자정보 *"
          description="입력한 정보는 내 채널 판매자 정보 영역에 노출됩니다."
          isMobile={isMobile}
        />

        <Stack spacing={isMobile ? "12px" : "30px"}>
          {/* 회원유형 */}
          <ReadOnlyRow label="회원유형" value={SELLER_TYPE_LABEL[sellerType]} isMobile={isMobile} />

          {/* 필명 */}
          <ReadOnlyRow label="필명" value={displayName} isMobile={isMobile} />

          {/* 상호명 */}
          <FormRow label="상호명" required isMobile={isMobile} forceRow>
            <FormTextField
              value={businessName}
              onChange={e => setBusinessName(e.target.value)}
              placeholder="상호명을 입력해주세요"
              isMobile={isMobile}
            />
          </FormRow>

          {/* 대표자 */}
          <FormRow label="대표자" required isMobile={isMobile} forceRow>
            <FormTextField
              value={representative}
              onChange={e => setRepresentative(e.target.value)}
              placeholder="대표자명을 입력해주세요"
              isMobile={isMobile}
            />
          </FormRow>

          {/* 사업자등록번호 */}
          <ReadOnlyRow label="사업자등록번호" value={formatBizNo(bizNo)} isMobile={isMobile} />

          {/* 사업장 주소 */}
          <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "none" : "30px"}>
            <FormLabel label="사업장 주소" required isMobile={isMobile} forceStart />
            <Stack spacing={isMobile ? "6px" : "12px"} sx={{ width: "100%" }}>
              <Stack direction="row" spacing="10px">
                <TextField value={zipcode} InputProps={{ readOnly: true }} sx={getReadOnlyFieldStyles(isMobile)} />
                <CommonButton
                  text="주소 검색"
                  maxWidth="100px"
                  maxHeight={isMobile ? "40px" : "50px"}
                  textSx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
                  sx={themeObj => ({
                    bgcolor: themeObj.palette.gray.G12,
                    borderRadius: "8px",
                    maxWidth: "100px",
                    border: `1px solid ${themeObj.palette.border.line1}`,
                    ...themeObj.typography.variable.defaultMedium100,
                    color: themeObj.palette.etc.text8
                  })}
                  onClick={handlePostcode}
                />
              </Stack>
              <TextField value={roadAddress} InputProps={{ readOnly: true }} sx={getReadOnlyFieldStyles(isMobile)} />
              <FormTextField
                value={detailAddress}
                onChange={e => setDetailAddress(e.target.value)}
                placeholder="상세 주소 입력"
                isMobile={isMobile}
              />
            </Stack>
          </Stack>

          {/* 주소 검색 모달 */}
          <PostCodeModal
            open={postCodeModalOpen}
            onClose={() => setPostCodeModalOpen(false)}
            onComplete={handlePostcodeComplete}
          />

          {/* 이메일 */}
          <FormRow label="이메일" required isMobile={isMobile} forceRow>
            <FormTextField
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="abcdefg1234@gmail.com"
              isMobile={isMobile}
            />
          </FormRow>

          {/* 전화번호 */}
          <FormRow label="전화번호" required isMobile={isMobile} forceRow>
            <FormTextField
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder="전화번호를 입력하여 주세요."
              isMobile={isMobile}
              type="tel"
            />
          </FormRow>

          {/* 파일 업로드 섹션 */}
          <FileUploadRow
            label={isMobile ? "사업자등록증 첨부" : "사업자등록증\n첨부"}
            required
            file={uploadedFiles.business}
            onUpload={e => handleFileUpload(e, "business")}
            onRemove={() => handleFileRemove("business")}
            isMobile={isMobile}
            fileInputKey={fileInputKey}
            pt="5px"
          />

          <FileUploadRow
            label="인감증명서"
            required
            file={uploadedFiles.seal}
            onUpload={e => handleFileUpload(e, "seal")}
            onRemove={() => handleFileRemove("seal")}
            helperText="대표자 인감증명서를 첨부해주세요."
            isMobile={isMobile}
            fileInputKey={fileInputKey}
            pt="5px"
          />

          {/* 은행 정보 섹션 */}
          <Stack gap={2}>
            <Typography
              sx={themeObj => ({
                ...themeObj.typography.variable.lgBold150,
                fontSize: isMobile ? "1rem" : "1.125rem",
                color: themeObj.palette.etc.text5
              })}
            >
              {isMobile ? "정산 계좌" : "정산 지급 받을 계좌(통장사본 첨부): 명칭 임의임."}
            </Typography>
            <Divider sx={themeObj => ({ bgcolor: themeObj.palette.border.line3 })} />

            <Stack direction={isMobile ? "column" : "row"} spacing="20px" width={"100%"}>
              {/* 은행 선택 */}
              <Stack direction="row" spacing="4px" alignItems="center" maxHeight={isMobile ? 40 : "auto"}>
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: isMobile ? "72px" : "60px",
                    maxHeight: isMobile ? "40px" : "50px",
                    display: "flex",
                    alignItems: "center"
                  }}
                >
                  <Typography sx={getLabelStyles(isMobile)}>
                    은행명{" "}
                    <Box component="span" sx={themeObj => ({ color: themeObj.palette.brand.primary })}>
                      *
                    </Box>
                  </Typography>
                </Box>
                <Button
                  onClick={() => setBankModalOpen(true)}
                  sx={themeObj => ({
                    minWidth: 70,
                    width: 70,
                    height: isMobile ? 40 : 50,
                    minHeight: isMobile ? 40 : 50,
                    bgcolor: themeObj.palette.brand.secondary,
                    borderRadius: "8px",
                    "&:hover": { bgcolor: themeObj.palette.brand.secondary }
                  })}
                >
                  <Typography
                    sx={themeObj => ({
                      ...themeObj.typography.variable.smMedium100,
                      fontSize: isMobile ? "0.875rem" : "1rem",
                      color: "#FFF"
                    })}
                  >
                    전체
                  </Typography>
                </Button>
                <TextField
                  value={bankNameDisplay}
                  InputProps={{ readOnly: true }}
                  sx={themeObj => ({
                    width: "100%",
                    maxWidth: "208px",
                    height: isMobile ? "40px" : "50px",
                    "& .MuiOutlinedInput-root": {
                      fieldset: { border: "none !important" },
                      borderRadius: "8px",
                      bgcolor: themeObj.palette.gray.G12,
                      border: `1px solid ${themeObj.palette.border.line3}`,
                      height: isMobile ? "40px" : "50px"
                    },
                    "& .MuiInputBase-input": {
                      fontSize: isMobile ? "0.875rem" : "1rem"
                    }
                  })}
                />
              </Stack>

              <BankSelectModal
                open={bankModalOpen}
                onClose={() => setBankModalOpen(false)}
                bankList={bankList}
                onSelect={handleSelectBank}
              />

              {/* 계좌번호 */}
              <Stack direction="row" spacing={isMobile ? "4px" : "10px"} alignItems="center" width={isMobile ? "100%" : "50%"}>
                <Box sx={{ width: "100%", maxWidth: "72px" }}>
                  <Typography sx={getLabelStyles(isMobile)}>
                    계좌번호{" "}
                    <Box component="span" sx={themeObj => ({ color: themeObj.palette.brand.primary })}>
                      *
                    </Box>
                  </Typography>
                </Box>
                <TextField
                  value={bankAccount}
                  placeholder="숫자만 입력"
                  onChange={e => setBankAccount(e.target.value.replace(/[^0-9]/g, ""))}
                  inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
                  sx={themeObj => ({
                    width: "100%",
                    "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                    "& .MuiInputBase-root": {
                      "&:after": {
                        content: '"* 숫자만 입력하세요"',
                        position: "absolute",
                        left: "0px",
                        bottom: isMobile ? "-28px" : "-22px",
                        fontSize: "12px",
                        color: themeObj.palette.brand.primary
                      },
                      height: "100%",
                      maxHeight: isMobile ? "40px" : "50px",
                      py: 2,
                      border: `1px solid ${themeObj.palette.border.line3}`,
                      borderRadius: "8px"
                    },
                    "& .MuiInputBase-input": {
                      ...themeObj.typography.variable.defaultMedium100,
                      fontSize: isMobile ? "0.875rem" : "1rem",
                      color: themeObj.palette.etc.text5
                    }
                  })}
                />
              </Stack>
            </Stack>

            {/* 예금주 */}
            <Stack direction="row" spacing="4px" maxHeight={isMobile ? 40 : "auto"} mt={isMobile ? "16px" : "0"}>
              <Box
                sx={{
                  width: "100%",
                  maxWidth: isMobile ? "72px" : "60px",
                  minHeight: isMobile ? "40px" : "50px",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                <Typography sx={getLabelStyles(isMobile)}>
                  예금주{" "}
                  <Box component="span" sx={themeObj => ({ color: themeObj.palette.brand.primary })}>
                    *
                  </Box>
                </Typography>
              </Box>
              <TextField
                value={bankOwnerName}
                onChange={e => setBankOwnerName(e.target.value)}
                sx={themeObj => ({
                  width: isMobile ? "100%" : "160px",
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                  "& .MuiInputBase-root": {
                    height: "100%",
                    maxHeight: isMobile ? "40px" : "50px",
                    py: 2,
                    border: `1px solid ${themeObj.palette.border.line3}`,
                    borderRadius: "8px"
                  },
                  "& .MuiInputBase-input": {
                    ...themeObj.typography.variable.defaultMedium100,
                    fontSize: isMobile ? "0.875rem" : "1rem",
                    color: themeObj.palette.etc.text5
                  },
                  ...(isMobile && {
                    "&:after": {
                      content: '"※ 대표자 또는 법인 명의 통장"',
                      position: "absolute",
                      left: "0px",
                      bottom: "-22px",
                      fontSize: "12px",
                      color: themeObj.palette.etc.text8
                    }
                  })
                })}
              />
              {!isMobile && (
                <Box component="span" sx={{ display: "flex", alignItems: "center" }}>
                  <Typography
                    sx={themeObj => ({ ...themeObj.typography.variable.defaultMedium100, color: themeObj.palette.etc.text8 })}
                  >
                    ※ 대표자 또는 법인 명의 통장
                  </Typography>
                </Box>
              )}
            </Stack>

            {!isMobile && <Divider />}

            {/* 통장사본 */}
            <FileUploadRow
              label="통장사본"
              required
              file={uploadedFiles.account}
              onUpload={e => handleFileUpload(e, "account")}
              onRemove={() => handleFileRemove("account")}
              helperText="대표자 통장사본을 첨부해주세요."
              isMobile={isMobile}
              fileInputKey={fileInputKey}
              pt="5px"
            />

            {/* 유사투자자문업 신고 */}
            <FileUploadRow
              label={isMobile ? "유사투자자문업 신고" : "유사투자자문업\n신고"}
              file={uploadedFiles.invest}
              onUpload={e => handleFileUpload(e, "invest")}
              onRemove={() => handleFileRemove("invest")}
              isMobile={isMobile}
              fileInputKey={fileInputKey}
              pt="5px"
            />
          </Stack>

          {isMobile && (
            <>
              <Typography></Typography>
              <Divider />
              <Typography></Typography>
            </>
          )}

          {/* 유사투자자문업 안내 박스 */}
          <Stack sx={{ p: isMobile ? "20px" : "30px", bgcolor: theme.palette.gray.G12, borderRadius: "8px" }} spacing="10px">
            <Typography
              sx={themeObj => ({
                ...themeObj.typography.adminSidebar,
                color: themeObj.palette.etc.text5,
                fontSize: isMobile ? "0.875rem" : "1rem"
              })}
            >
              유사투자자문업 신고 의무의 안내
            </Typography>
            <Typography
              sx={themeObj => ({
                ...themeObj.typography.variable.xsRegular140,
                whiteSpace: "pre-line",
                fontSize: isMobile ? "11px" : "0.75rem",
                color: themeObj.palette.etc.text8
              })}
            >
              {
                "투자자문업자 이외의 자가 불특정다수인을 대상으로 일정한 대가를 받고 '금융투자상품에 대한 투자조언'을 행할 경우 이는 유자투자자문업에 해당합니다. 자본시장과 금융투자업에 관한 법률 제101조에 의거, 유사투자자문업자는 해당 사실을 금융감독원에 신고하여야 하며, 신고하지 않을 경우 관련법에 의해 처벌 받을 수 있습니다.\n\n본채널의 판매 행위가 유사투자자문업에 해당한다면 유사투자자문업 신고를 이행하시도록 권고드립니다. 미 신고로 인한 적발 시, 판매회원이 받을 수 있는 불 이익에 대해 당사는 책임지지 않습니다.\n\n관련하여 보다 자세한 정책 및 신고 방법은 금융감독원 가이드를 확인해 주세요. "
              }
              <Typography
                component="a"
                href="https://fine.fss.or.kr/fine/fncco/invsmCnsut/list.do?menuNo=900046"
                target="_blank"
                rel="noopener noreferrer"
                sx={themeObj => ({
                  ...themeObj.typography.variable.xsRegular140,
                  textDecoration: "underline",
                  cursor: "pointer",
                  color: themeObj.palette.etc.text5,
                  display: "inline"
                })}
              >
                (참고 : 금융소비자 정보포털 파인 내 유사투자자문업 신고현황)
              </Typography>
              {
                "\n\n설정의 변경은 사업자(개인/법인) 회원만 가능합니다. 개인 회원이라면 우측 상단 프로필 영역의 판매자 정보 관리에서 변경을 진행해 주세요."
              }
            </Typography>
          </Stack>
        </Stack>

        <Divider sx={{ bgcolor: theme.palette.border.line3 }} />

        {/* 서비스 정보 섹션 */}
        <SectionHeader
          title="서비스 정보 *"
          description="데모캐스트 Prime 서비스는 URL로 사용하는 고유 주소입니다."
          isMobile={isMobile}
        />

        <FormRow label="서비스 URL" isMobile={isMobile}>
          <TextField
            value={serviceUrlInput}
            InputProps={{ inputProps: { readOnly: true } }}
            placeholder="https://www.example.com/핸들주소"
            sx={themeObj => ({
              width: "100%",
              height: "100%",
              maxHeight: "50px",
              "& .MuiInputBase-input": {
                py: "12px",
                borderRadius: "8px",
                ...themeObj.typography.variable.defaultMedium100,
                fontSize: isMobile ? "0.875rem" : "1rem"
              },
              "& .MuiOutlinedInput-root": {
                fieldset: { border: "none !important" },
                borderRadius: "8px",
                bgcolor: themeObj.palette.gray.G12,
                border: `1px solid ${themeObj.palette.border.line3}`
              }
            })}
          />
        </FormRow>

        {!isMobile && <Divider />}
      </Stack>

      {/* 콘텐츠 소개 */}
      <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "0" : "30px"} sx={{ pt: isMobile ? "0" : "10px" }}>
        <FormLabel label="콘텐츠 소개" required isMobile={isMobile} forceStart />
        <Stack spacing="6px" sx={{ flex: 1 }}>
          <TextField
            multiline
            fullWidth
            minRows={3}
            maxRows={5}
            placeholder="콘텐츠의 주제, 특징, 강점을 최대한 상세하게 입력해 주세요. 콘텐츠의 판매를 위한 실행 계획과 나만의 전략도 함께 입력해 주세요."
            value={value}
            onChange={e => setValue(e.target.value)}
            inputProps={{ maxLength: 300 }}
            sx={themeObj => ({
              width: "100%",
              maxWidth: "595px",
              "& .MuiOutlinedInput-root": {
                fieldset: { border: "none !important" },
                fontSize: isMobile ? "0.875rem" : "1rem",
                borderRadius: "8px",
                maxHeight: "104px",
                overflow: "hidden",
                border: `1px solid ${themeObj.palette.border.line3}`
              },
              "& .MuiOutlinedInput-input": {
                width: "100%",
                maxHeight: "104px",
                overflowY: "auto",
                ...themeObj.typography.variable.smRegular150,
                color: themeObj.palette.etc.text5,
                fontSize: isMobile ? "0.875rem" : "1rem",
                boxSizing: "border-box",
                borderRadius: "8px",
                border: "none"
              }
            })}
          />
          <Box sx={{ textAlign: "right" }}>
            <Typography sx={themeObj => ({ fontSize: "0.75rem", fontWeight: 400, color: themeObj.palette.etc.text8 })}>
              {value.length}/300
            </Typography>
          </Box>
        </Stack>
      </Stack>

      {/* 판매유형 */}
      <Stack spacing="10px">
        <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "0" : "30px"} alignItems="flex-start">
          <FormLabel label="판매유형" required isMobile={isMobile} />
          <Stack
            direction="row"
            divider={<Box sx={{ width: "1px" }} />}
            sx={themeObj => ({
              border: `1px solid ${themeObj.palette.border.line3}`,
              borderRadius: "12px",
              overflow: "hidden"
            })}
          >
            {SALE_TYPE_OPTIONS.map((option, index) => (
              <Button
                key={index}
                onClick={() => setSelected(option)}
                sx={themeObj => ({
                  minWidth: "138px",
                  py: "12px",
                  bgcolor: selected === option ? themeObj.palette.brand.primary : "transparent",
                  color: selected === option ? "#FFF" : themeObj.palette.etc.text8,
                  borderRadius: "8px",
                  ...themeObj.typography.variable.defaultMedium100
                })}
              >
                {option}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Stack pl={isMobile ? "10px" : "140px"} spacing="4px">
          <Typography
            sx={themeObj => ({
              ...themeObj.typography.variable.smMedium130,
              fontSize: isMobile ? "13px" : "0.875rem",
              color: themeObj.palette.etc.text8
            })}
          >
            • 월 구독형 상품을 판매하며 정기적으로 콘텐츠를 연재하는 경우 구독형을 선택해주세요.
          </Typography>
          <Typography sx={themeObj => ({ ...themeObj.typography.variable.smMedium130, color: themeObj.palette.etc.text8 })}>
            • 개별 콘텐츠 단위로 발행 및 판매를 진행하는 경우 단건형을 선택해주세요.
          </Typography>
        </Stack>
      </Stack>

      {/* 발행횟수  */}
      <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "0" : "30px"}>
        <Box sx={{ height: "50px", width: "110px", display: "flex", alignItems: "center" }}>
          <Typography sx={getLabelStyles(isMobile)}>
            발행횟수{" "}
            <Box component="span" sx={themeObj => ({ color: themeObj.palette.brand.primary })}>
              *
            </Box>
          </Typography>
        </Box>
        <Stack spacing="10px" sx={{ flex: 1 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            {/* 모바일: 바텀시트 트리거 / 데스크톱: 일반 Select */}
            {isMobile ? (
              <MobileSelectTrigger
                value={publishCount}
                placeholder="선택해주세요"
                onClick={() => setPublishCountSheetOpen(true)}
                isMobile={isMobile}
              />
            ) : (
              <Select
                displayEmpty
                value={publishCount}
                onChange={e => handlePublishCountChange(e.target.value)}
                renderValue={selected => (selected === "" ? "선택해주세요" : selected)}
                IconComponent={SelectIcon}
                sx={themeObj => ({
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                  width: "138px",
                  height: "42px",
                  borderRadius: "8px",
                  border: theme.presets.createBorder(),
                  "& .MuiSelect-select": {
                    height: "42px !important",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 32px 0 14px !important",
                    fontSize: "14px",
                    fontWeight: 400,
                    color: theme.palette.etc.text8
                  }
                })}
                MenuProps={{
                  PaperProps: { className: "select-menu-paper", elevation: 0, sx: { boxShadow: "none" } },
                  MenuListProps: { className: "select-menu-list" }
                }}
              >
                {PUBLISH_OPTIONS.map(opt => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            )}
            <Typography sx={getLabelStyles(isMobile)}>이상</Typography>
          </Stack>

          <DaySelector
            publishCount={publishCount}
            selectedDays={selectedDays}
            isEverydayActive={isEverydayActive}
            toggleEveryday={toggleEveryday}
            toggleDay={toggleDay}
            allDays={ALL_DAYS}
            isMobile={isMobile}
          />
        </Stack>
      </Stack>

      {/* 레퍼런스 */}
      <Stack direction={isMobile ? "column" : "row"} spacing={isMobile ? "8px" : "30px"} sx={{ mt: 3 }}>
        <Box sx={{ width: "110px", display: "flex", alignItems: "flex-start" }}>
          <Typography sx={getLabelStyles(isMobile)}>
            레퍼런스{" "}
            <Box component="span" sx={themeObj => ({ color: themeObj.palette.brand.primary })}>
              *
            </Box>
          </Typography>
        </Box>
        <Stack spacing={2} sx={{ flex: 1 }}>
          <TextField
            multiline
            fullWidth
            rows={4}
            value={referenceInput}
            onChange={e => setReferenceInput(e.target.value)}
            placeholder="현재 콘텐츠를 판매 혹은 연재하고 있는 경우 서비스명(인스타그램, 유튜브, 네이버 블로그, 트위터, 페이스북, 자체 사이트 등), URL 및 레퍼런스에 대한 자세한 설명을 입력하여주세요."
            sx={themeObj => ({
              width: "100%",
              maxWidth: "595px",
              "& .MuiOutlinedInput-root": {
                fieldset: { border: "none !important" },
                borderRadius: "8px",
                maxHeight: "104px",
                overflow: "hidden",
                border: `1px solid ${themeObj.palette.border.line3}`
              },
              "& .MuiOutlinedInput-input": {
                width: "100%",
                maxHeight: "104px",
                overflowY: "auto",
                ...themeObj.typography.variable.smRegular150,
                fontSize: isMobile ? "0.75rem" : "0.875rem",
                color: themeObj.palette.etc.text5,
                boxSizing: "border-box",
                borderRadius: "8px",
                border: "none"
              }
            })}
          />

          <Stack direction="row" spacing={1}>
            <TextField
              value={uploadedFiles.etc?.name || ""}
              InputProps={{
                readOnly: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <Image src="/dashboard/Attachment.png" alt="첨부" width={20} height={20} />
                  </InputAdornment>
                )
              }}
              sx={themeObj => ({
                height: "50px",
                width: "100%",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  bgcolor: themeObj.palette.gray.G12,
                  height: isMobile ? "40px" : "50px",
                  border: `1px solid ${themeObj.palette.border.line3}`,
                  fieldset: { border: "none !important" }
                }
              })}
            />
            <CommonButton
              component="label"
              text="파일 첨부"
              maxWidth="100px"
              maxHeight={isMobile ? "40px" : "50px"}
              textSx={{ fontSize: isMobile ? "0.875rem" : "1rem" }}
              sx={themeObj => ({
                bgcolor: themeObj.palette.gray.G12,
                borderRadius: "8px",
                maxWidth: "100px",
                border: `1px solid ${themeObj.palette.border.line1}`,
                ...themeObj.typography.variable.defaultMedium100,
                color: themeObj.palette.etc.text8
              })}
            >
              <input
                type="file"
                hidden
                accept=".pdf,.pptx,.doc,.docx,.jpg,.jpeg,.png"
                onChange={e => handleFileUpload(e, "etc")}
              />
            </CommonButton>
            {uploadedFiles.etc && (
              <CommonButton
                onClick={() => handleFileRemove("etc")}
                text="삭제"
                maxHeight={isMobile ? "40px" : "50px"}
                textSx={{ fontSize: isMobile ? "0.875rem" : "1rem", color: "#FFF" }}
                sx={{
                  bgcolor: theme.palette.brand.secondary,
                  borderRadius: "8px",
                  maxWidth: "60px",
                  minWidth: "60px",
                  height: "50px"
                }}
              />
            )}
          </Stack>

          <Typography
            sx={themeObj => ({
              ...themeObj.typography.adminGridRow,
              lineHeight: "150%",
              whiteSpace: "pre-line",
              color: themeObj.palette.etc.text8,
              fontSize: isMobile ? "0.75rem" : "0.875rem"
            })}
          >
            {
              "(선택) 입력사항 외 파일 첨부가 필요한 경우에만 등록해주세요.\n파일 확장자: PDF, PPTX, DOCS / 첨부용량: 최대 10MB 이하"
            }
          </Typography>
        </Stack>
      </Stack>

      {/* 하단 버튼 */}
      <Stack justifyContent="center" direction="row" spacing="12px">
        <CommonButton
          onClick={onPrev}
          text="이전"
          textSx={themeObj => ({ ...themeObj.typography.buttonLabel, color: "#FFF", fontSize: isMobile ? "0.75rem" : "1rem" })}
          maxWidth={isMobile ? "70px" : "90px"}
          maxHeight={isMobile ? "40px" : "50px"}
          sx={themeObj => ({ bgcolor: themeObj.palette.gray.G22, py: "18px" })}
        />
        <CommonButton
          onClick={async () => {
            if (!validateFields()) return;
            const success = await fetchSellerInfoGet();
            if (success) {
              onNext();
            }
          }}
          text="가입신청 완료"
          textSx={themeObj => ({
            ...themeObj.typography.variable.defaultMedium100,
            color: themeObj.palette.white.main,
            fontSize: isMobile ? "0.75rem" : "1rem"
          })}
          maxWidth={isMobile ? "100px" : "153px"}
          maxHeight={isMobile ? "40px" : "50px"}
          sx={themeObj => ({ bgcolor: themeObj.palette.brand.primary, py: "18px" })}
        />
      </Stack>
    </Stack>
  );
}
