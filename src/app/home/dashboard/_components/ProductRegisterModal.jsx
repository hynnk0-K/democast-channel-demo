"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  useTheme,
  TextField,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";

import { CustomSelect } from "@/components/common";

// import { CustomSelect } from "@/app/home/dashboard/_components";

import useSnackbarStore from "@/store/snackbarStore";
import useIsMobile from "@/hooks/useIsMobile";


const PRODUCT_TYPE_OPTIONS = [
  { label: "선택", value: "" },
  { label: "Standard(개인)", value: "INDIVIDUAL" },
  { label: "Standard(법인)", value: "CORPORATION" },
  { label: "Standard(대학생)", value: "UNIVERSITY" },
  // { label: "번들", value: "BUNDLE" },
  { label: "선물하기", value: "PRESENT" },
];

const SUBSCRIPTION_BY_TYPE = {
  INDIVIDUAL: [{ label: "월간 정기", value: "MONTHLY" }],
  CORPORATION: [{ label: "월간 정기", value: "MONTHLY" }],
  UNIVERSITY: [{ label: "월간 정기", value: "MONTHLY" }],
  // BUNDLE: [{ label: "월간 정기", value: "MONTHLY" }],
  PRESENT: [
    { label: "월간 정기(구독자 수)", value: "MONTHLY" },
    { label: "1회", value: "ONE_TIME" },
  ],
};

const SALE_YN_OPTIONS = [
  { label: "선택", value: "" },
  { label: "판매중", value: "Y" },
  { label: "판매중지", value: "N" },
];

const SALE_QUANTITY = [
  { label: "선택", value: "" },
  { label: "20", value: "20" },
  { label: "30", value: "30" },
  { label: "40", value: "40" },
  { label: "50", value: "50" },
  { label: "60", value: "60" },
  { label: "70", value: "70" },
  { label: "80", value: "80" },
  { label: "90", value: "90" },
  { label: "100", value: "100" },
  { label: "150", value: "150" },
  { label: "200", value: "200" },
  { label: "300", value: "300" },
  { label: "350", value: "350" },
  { label: "400", value: "400" }
];

export default function ProductRegisterModal({
  open,
  onClose,
  onSubmit,
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();

  const onlyNumber = (v) => (v ? v.replace(/[^0-9]/g, "") : "");

  const formatNumber = (v) => {
    if (!v) return "";
    return Number(v).toLocaleString();
  };

  
  const snackbar = useSnackbarStore();
  const handleFormError = (errors) => {
    const keys = [
      "productType",
      "subscriptionType",
      "originalPrice",
      "saleQuantity",
      "saleYn",
    ];
    
    for (const key of keys) {
      if (errors[key]?.message) {
        snackbar.showSnackbar(errors[key].message, "error");
        break; 
      }
    }
  };
  
  const { control, handleSubmit, reset, watch, setValue, register, formState: { errors, isSubmitting }, } = useForm({ defaultValues: { productType: "", subscriptionType: "", originalPrice: "", discountPrice: "", saleStartDate: "", saleEndDate: "", saleQuantity: "", saleYn: "", description: "", }, });
  const saleStartDate = watch("saleStartDate");
  const subscriptionType = watch("subscriptionType");

  const productType = watch("productType");

  const subscriptionOptions = useMemo(() => {
    const opts = SUBSCRIPTION_BY_TYPE[productType] ?? [];
    return [{ label: "선택", value: "" }, ...opts];
  }, [productType]);


  useEffect(() => {
    if (open) reset();
  }, [open, reset]);

  useEffect(() => {
    setValue("subscriptionType", "");
  }, [productType, setValue]);

  useEffect(() => {
    if (!saleStartDate) {
      setValue("saleEndDate", "");
      return;
    }

    const start = new Date(saleStartDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 30); 

    const yyyy = end.getFullYear();
    const mm = String(end.getMonth() + 1).padStart(2, "0");
    const dd = String(end.getDate()).padStart(2, "0");
    setValue("saleEndDate", `${yyyy}-${mm}-${dd}`);
}, [saleStartDate, subscriptionType, setValue]);

  const handleLocalSubmit = async (form) => {
    const today = new Date();
    const end = new Date(today);
    end.setDate(end.getDate() + 30);

    const toYMD = (d) => {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    const original = Number(form.originalPrice || 0);
    const discount = Number(form.discountPrice || 0);
    const discountPrice = original - discount;

    const payload = {
      ...form,
      saleStartDate: toYMD(today), 
      saleEndDate: toYMD(end),  
      // saleQuantity: saleQuantity < 0 ? 0 : saleQuantity,    
      saleQuantity: Number(form.saleQuantity || 0),
      originalPrice: Number(form.originalPrice || 0),
      discountPrice,
    };

    await onSubmit?.(payload);
  };


  const tf32Sx = (theme) => ({
    "& .MuiInputBase-root": {
      height: 36,
      minHeight: 36,
      width: isMobile ? 236 : 266,
      minWidth: isMobile ? 236 : 266,
      borderRadius: "8px",
    },
    
    "& .MuiInputBase-input": {
      height: "36px",
      width: "266px",
      padding: "0 12px",
      boxSizing: "border-box",
      fontSize: "0.75rem"
    },

    "&::placeholder": {
      ...theme.typography.variable.xsRegular120,
      opacity: 1,
    },

    "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#e5e5e5 !important",
    },

    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#e5e5e5 !important",
      boxShadow: "none !important",
    },

    "& .MuiInputBase-root.Mui-focused": {
      boxShadow: "none !important",
    },

    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#e5e5e5 !important",
    },
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      fullWidth={false}
      PaperProps={{
        sx: {
          position: "fixed",
          margin: 0,
          borderRadius: "20px",
          overflow: "hidden",
          zIndex: 130,
          
          ...( !isMobile && {
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "400px",
            height: "100%",
            maxHeight: "630px",
          }),
          
          ...( isMobile && {
            top: "auto",          
            left: "auto",
            right: "auto",
            bottom: "10px",       
            transform: "none",    
            width: "auto",
            maxWidth: "370px",
            maxHeight: "640px",
          }),
        }
      }}
    >
      <DialogTitle
        sx={{
          width: "100%",
          py: "0 !important",
          px: "16px !important",
          mb: "24px"
        }}
        >
        <Stack
          sx={theme => ({
            width: "100%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            pt: "16px",
            pb: "10px",
            borderBottom: `1px solid ${theme.palette.etc.text7}`,
          })}
        >
          <Typography 
            sx={theme => ({ 
              ...theme.typography.variable.defaultBold150,
              fontSize: isMobile ? "15px" : "1rem",
            })}
          >
            상품 등록
          </Typography>
          <Button
            onClick={onClose}
            variant="text"
            sx={{
              width: 24,
              height: 24,
              minWidth: 0,
              "&:hover": { backgroundColor: "#eee" },
            }}
            >
            <Image src="/icon-close-gray.svg" alt="닫기" width={20} height={20} />
          </Button>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ py: "0 !important", px: "16px !important", mb: "20px", overflow: "hidden"}}>
        <Stack spacing={ isMobile ? "11px" : "12px"}>
          {/* 상품 구분 */}
          <FieldRow label="상품 구분">
            <Controller
              name="productType"
              control={control}
              rules={{ required: "상품 구분을 선택해주세요." }}
              render={({ field }) => (
                <CustomSelect
                  label=""
                  items={PRODUCT_TYPE_OPTIONS.map((o) => o.label)}
                  value={
                    PRODUCT_TYPE_OPTIONS.find((o) => o.value === field.value)
                      ?.label || "선택"
                  }
                  defaultValue="선택"
                  onChange={(label) => {
                    const v =
                      PRODUCT_TYPE_OPTIONS.find((o) => o.label === label)
                        ?.value || "";
                    field.onChange(v);
                  }}
                  width={isMobile ? 236 : 266}
                  bordered
                />
              )}
            />
          </FieldRow>

          {/* 구독 형태 */}
          <FieldRow label="구독 형태">
            <Controller
              name="subscriptionType"
              control={control}
              rules={{ required: "구독 형태를 선택해주세요." }}
              render={({ field }) => (
                <CustomSelect
                  label=""
                  items={subscriptionOptions.map((o) => o.label)}
                  value={
                    subscriptionOptions.find((o) => o.value === field.value)
                      ?.label || "선택"
                  }
                  defaultValue="선택"
                  onChange={(label) => {
                    const v =
                      subscriptionOptions.find((o) => o.label === label)
                        ?.value || "";
                    field.onChange(v);
                  }}
                  width={isMobile ? 236 : 266}
                  disabled={subscriptionOptions.length === 0}
                  bordered
                />
              )}
            />
          </FieldRow>

          {/* 기본 금액 */}
          <FieldRow label="기본 금액(원)">
            <Controller
              name="originalPrice"
              control={control}
              rules={{ required: "기본 금액을 입력해주세요." }}
              render={({ field }) => (
                <TextField
                  size="small"
                  placeholder="금액을 입력하세요"
                  fullWidth
                  sx={tf32Sx(theme)}
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(field.value)} 
                  onChange={(e) => {
                    const raw = onlyNumber(e.target.value); 
                    field.onChange(raw);
                  }}
                />
              )}
            />
          </FieldRow>


          {/* <FieldRow label="기본 금액(원)">
            <TextField
              size="small"
              placeholder="금액을 입력하세요"
              fullWidth
              sx={tf32Sx(theme)}
              type="text"
              {...register("originalPrice", {
                required: "기본 금액을 입력해주세요.",
              })}
            />
          </FieldRow> */}

          {/* 할인 금액 */}
          <FieldRow label="할인 금액(원)">
            <Controller
              name="discountPrice"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  placeholder="금액을 입력하세요"
                  fullWidth
                  sx={tf32Sx(theme)}
                  type="text"
                  inputMode="numeric"
                  value={formatNumber(field.value)}   
                  onChange={(e) => {
                    const raw = onlyNumber(e.target.value); 
                    field.onChange(raw);
                  }}
                />
              )}
            />
          </FieldRow>


          {/* <FieldRow label="할인 금액(원)">
            <TextField
              size="small"
              placeholder="금액을 입력하세요"
              fullWidth
              sx={tf32Sx(theme)}
              type="text"
              {...register("discountPrice")}
            />
          </FieldRow> */}

          {/* 판매 기간 */}
          {/* <FieldRow label="판매 시작일">
            <TextField
              size="small"
              type="date"
              fullWidth
              sx={tf32Sx(theme)}
              {...register("saleStartDate", {
                required: "판매 시작일을 선택해주세요.",
              })}
            />
          </FieldRow>
          {errors.saleStartDate && <ErrorText>{errors.saleStartDate.message}</ErrorText>}

          <FieldRow label="판매 종료일">
            <TextField
              size="small"
              type="date"
              fullWidth
              sx={tf32Sx(theme)}
              value={watch("saleEndDate") || ""}
              InputProps={{ readOnly: true }}
            />
          </FieldRow> */}

          {/* 판매 수량 */}
          <FieldRow label="판매 수량">
            <Controller
              name="saleQuantity"
              control={control}
              rules={{
                required: "판매 수량을 입력해주세요.",
              }}
              render={({ field }) =>
                productType !== "CORPORATION" ? (
                  <TextField
                    {...field}
                    size="small"
                    placeholder="수량을 입력하세요"
                    fullWidth
                    sx={tf32Sx(theme)}
                    type="text"
                    inputMode="numeric"
                    onChange={(e) => {
                      const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                      field.onChange(onlyNumbers);
                    }}
                  />
                ) : (
                  <CustomSelect
                    label=""
                    items={SALE_QUANTITY.map((o) => o.label)}
                    value={SALE_QUANTITY.find((o) => o.value === field.value)?.label || "선택"}
                    defaultValue="선택"
                    onChange={(label) => {
                      const v = SALE_QUANTITY.find((o) => o.label === label)?.value || "";
                      field.onChange(v);
                    }}
                    width={isMobile ? 236 : 266}
                    bordered
                    menuProps={{
                      PaperProps: {
                        sx: {
                          maxHeight: 220,        
                          overflowY: "auto",
                        }
                      },
                      MenuListProps: {
                        sx: { py: 0 }
                      },
                      disablePortal: isMobile,   
                    }}
                  />
                )
              }
            />
          </FieldRow>

          {/* <FieldRow label="판매 수량">
            <Controller
              name="saleQuantity"
              control={control}
              rules={{ required: "판매 수량을 선택해주세요." }}
              render={({ field }) => (
                <CustomSelect
                  label=""
                  items={SALE_QUANTITY.map((o) => o.label)}
                  value={
                    SALE_QUANTITY.find((o) => o.value === field.value)?.label || "선택"
                  }
                  defaultValue="선택"
                  onChange={(label) => {
                    const v =
                      SALE_QUANTITY.find((o) => o.label === label)?.value || "";
                    field.onChange(v);
                  }}
                  width={isMobile ? 236 : 266}
                  bordered 
              />
              )}
            />
          </FieldRow> */}

          {/* 판매 여부 */}
          <FieldRow label="판매 여부">
            <Controller
              name="saleYn"
              control={control}
              rules={{ required: "판매 여부를 선택해주세요." }}
              render={({ field }) => (
                <CustomSelect
                  label=""
                  items={SALE_YN_OPTIONS.map(o => o.label)}
                  value={SALE_YN_OPTIONS.find(o => o.value === field.value)?.label || "선택"}
                  defaultValue="선택"
                  onChange={(label) => {
                    const v = SALE_YN_OPTIONS.find(o => o.label === label)?.value ?? "";
                    field.onChange(v);
                  }}
                  width={isMobile ? 236 : 266}
                  bordered
                />
              )}
            />
          </FieldRow>

          {/* 상품 설명 */}
          <FieldRow label="상품 설명" alignCenter>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField
                  multiline
                  minRows={6}
                  maxRows={10}
                  placeholder="· 설명을 입력하세요"
                  fullWidth
                  value={field.value}
                  onChange={field.onChange}
                  onFocus={() => {
                    if (!field.value) field.onChange("· ");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();

                      const v = field.value || "";
                      const next = v.endsWith("· ") ? v + "\n" : v + "\n· ";
                      field.onChange(next);
                    }
                  }}
                  sx={(theme) => ({
                    width: isMobile ? 236 : 266,
                    "& .MuiInputBase-root": {
                      width: isMobile ? 236 : 266,
                      minWidth: isMobile ? 236 : 266,
                      height: 198,
                      backgroundColor: theme.palette.etc.textWhite,
                      borderRadius: "8px",
                      alignItems: "flex-start",
                      padding: "0 !important",
                    },
                    "& .MuiInputBase-input": {
                      padding: "12px 10px",
                      boxSizing: "border-box",
                      fontSize: "0.75rem",
                      lineHeight: 1.5,
                      "&::placeholder": {
                        ...theme.typography.variable.xsRegular120,
                        opacity: 1,
                      },
                    },
                    "&::placeholder": {
                      ...theme.typography.variable.xsRegular120,
                      opacity: 1,
                    },

                    "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#e5e5e5 !important",
                    },

                    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#000 !important",
                      boxShadow: "none !important",
                    },

                    "& .MuiInputBase-root.Mui-focused": {
                      boxShadow: "none !important",
                    },

                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#e5e5e5 !important",
                    },
                  })}
                />
              )}
            />
          </FieldRow>


          {/* 하단 버튼 */}
          <Stack direction="row" spacing={1} justifyContent="flex-end" mt={12}>
            <Button
              onClick={onClose}
              variant= {isMobile ? "none" :"outlined"}
              sx={theme => ({ 
                height: isMobile ? 32 : 36, 
                borderRadius: "8px", 
                fontSize: isMobile ? "0.75rem" : "1rem",
                borderColor: theme.palette.etc.text5, 
                bgcolor: isMobile ? theme.palette.etc.text7 : "none", 
                color: isMobile ? "#FFF" : theme.palette.etc.text5, fontWeight: 500 })}
                disabled={isSubmitting}
                >
              취소
            </Button>
            <Button
              onClick={handleSubmit(handleLocalSubmit, handleFormError)}
              disabled={isSubmitting}
              variant="contained"
              sx={theme => ({
                bgcolor: theme.palette.brand.primary,
                borderRadius: "8px",
                fontSize: isMobile ? "0.75rem" : "1rem",
                height: isMobile ? 32 : 36,
                px: 2.5,
                // "&:hover": { bgcolor: theme.palette.brand.secondary },
              })}
            >
              생성
            </Button>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

function FieldRow({ label, children, alignTop = false }) {
  return (
    <Stack
      direction="row"
      spacing={2}
      alignItems={alignTop ? "flex-start" : "center"}
    >
      <Typography sx={theme => ({ ...theme.typography.variable.smMedium100, color: theme.palette.etc.textBlack, width: 94 })}>
        {label}
      </Typography>
      <Box sx={{ flex: 1 }}>{children}</Box>
    </Stack>
  );
}

function ErrorText({ children }) {
  return (
    <Typography sx={theme => ({ ...theme.typography.variable.xsMedium100, color: theme.palette.brand.primary, ml: "110px"  })}>
      {children}
    </Typography>
  );
}
