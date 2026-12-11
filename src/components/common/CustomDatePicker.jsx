// src/components/common/CustomDatePicker.jsx
import { useRef } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { useTheme } from "@mui/material";
import "react-datepicker/dist/react-datepicker.css";
import ko from "date-fns/locale/ko";
import useIsMobile from "@/hooks/useIsMobile";

registerLocale("ko", ko);

export default function CustomDatePicker({
  selected,
  onChange,
  placeholder = "",
  width = 164,
  height = 32,
  icon,
  dateFormat = "yyyy-MM-dd",
}) {
  const theme = useTheme();
  const isMobile = useIsMobile();
  const dateRef = useRef(null);

  const actualHeight = typeof height === "string" ? parseInt(height, 10) : height;
  const actualWidth = width === "100%" ? "100%" : (typeof width === "string" ? parseInt(width, 10) : width);

  return (
    <div style={{ position: "relative", width: actualWidth, height: actualHeight, maxHeight: actualHeight }}>
      <DatePicker
        ref={dateRef}
        locale="ko"
        selected={selected}
        onChange={onChange}
        dateFormat={dateFormat}
        placeholderText={placeholder}
        calendarStartDay={1}
        showPopperArrow={false}
        autoComplete="off"
        popperPlacement="bottom-start"
        className={isMobile ? "custom-datepicker-input-mobile" : "custom-datepicker-input"}
      />

      {/* 아이콘 */}
      <div
        style={{
          position: "absolute",
          right: isMobile ? 4 : -4,
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        onClick={() => dateRef.current?.setOpen(true)}
      >
        {icon ? (
          <div style={{ width: isMobile ? 18 : 24, height: isMobile ? 18 : 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {icon}
          </div>
        ) : null}
      </div>

      {/* X 버튼 - 날짜 초기화 */}
      {selected && (
        <div
          style={{
            position: "absolute",
            right: isMobile ? "24px" : "30px",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: isMobile ? "10px" : "12px",
            color: "#999",
            cursor: "pointer",
            zIndex: 2,
            padding: "2px",
          }}
          onClick={() => onChange(null)}
        >
          ✕
        </div>
      )}

      <style jsx global>{`
        * {
          font-family: "Noto Sans KR", sans-serif !important;
        }

        .react-datepicker-popper {
          top: -10px !important;
          z-index: 1000 !important;
        }

        /* Desktop Input */
        .custom-datepicker-input {
          width: 85%;
          height: ${actualHeight}px;
          padding: 0 8px;
          border: 1px solid #e5e5e5 !important;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: ${theme.palette.etc.text12};
          background: transparent;
        }
          
        /* Mobile Input */
        .custom-datepicker-input-mobile {
          width: 85%;
          height: ${actualHeight}px;
          padding: 0 6px;
          border: 1px solid #e5e5e5 !important;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          color: ${theme.palette.etc.text12};
          background: transparent;
        }

        .custom-datepicker-input:focus,
        .custom-datepicker-input-mobile:focus {
          outline: none !important;
          border: 1px solid #e5e5e5 !important;
          box-shadow: none !important;
        }

        /* 아이콘 자리 확보 */
        .react-datepicker-wrapper {
          width: 100% !important;
          padding-right: 0 !important;
        }

        .react-datepicker__input-container {
          width: 100% !important;
        }

        /* Calendar Box */
        .react-datepicker {
          width: 220px !important;
          border-radius: 8px !important;
          border: 1px solid hsla(0, 0%, 0%, 0.12) !important;
          overflow: hidden !important;
          font-size: 12px !important;
        }

        /* Header */
        .react-datepicker__header {
          padding: 8px 0 !important;
          border-bottom: 1px solid hsla(0, 0%, 0%, 0.12) !important;
          background-color: #fff !important;
        }

        .react-datepicker__current-month {
          font-size: 13px !important;
          font-weight: 700 !important;
        }

        .react-datepicker__navigation {
          top: 10px !important;
          width: 20px !important;
          height: 20px !important;
        }

        .react-datepicker__navigation-icon::before {
          border-width: 2px 2px 0 0 !important;
          border-color: #000 !important;
        }

        /* Month Layout */
        .react-datepicker__month-container {
          width: 100%;
        }

        .react-datepicker__month,
        .react-datepicker__day-names {
          margin: 0 !important;
          padding: 4px 8px !important;
        }

        /* 요일 */
        .react-datepicker__day-name {
          font-size: 12px !important;
          color: ${theme.palette.brand.primary} !important;
          font-weight: 600 !important;
          width: 28px !important;
          line-height: 28px !important;
          margin: 0 !important;
        }

        /* 날짜 */
        .react-datepicker__day {
          width: 28px !important;
          line-height: 28px !important;
          font-size: 12px !important;
          margin: 0 !important;
          border-radius: 50% !important;
        }

        /* 날짜 hover */
        .react-datepicker__day:hover {
          background-color: rgba(0, 0, 0, 0.08) !important;
          border-radius: 50% !important;
        }

        /* 선택된 날짜 */
        .react-datepicker__day--selected {
          background-color: ${theme.palette.brand.primary} !important;
          color: white !important;
          border-radius: 50% !important;
        }

        .react-datepicker__day--outside-month {
          visibility: hidden !important;
        }

        /* 모바일용 캘린더 조정 */
        @media (max-width: 600px) {
          .react-datepicker {
            width: 200px !important;
          }

          .react-datepicker__day-name,
          .react-datepicker__day {
            width: 24px !important;
            line-height: 24px !important;
            font-size: 11px !important;
          }

          .react-datepicker__current-month {
            font-size: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}