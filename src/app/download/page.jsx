"use client";

import { useEffect, useState } from "react";

const ANDROID_URL =
    "https://play.google.com/store/apps/details?id=kr.co.demotv.democast&pli=1";
const IOS_URL =
    "https://apps.apple.com/us/app/%EC%99%80%EC%9A%B0%ED%80%B5/id6751481265";

function detectDevice() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/android/i.test(userAgent)) {
        return "android";
    }
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        return "ios";
    }
    return "unknown";
}

export default function DownloadPage() {
    const [showManual, setShowManual] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const device = detectDevice();

            if (device === "android") {
                window.location.href = ANDROID_URL;
            } else if (device === "ios") {
                window.location.href = IOS_URL;
            } else {
                setShowManual(true);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <style jsx global>{`
        html,
        body {
          margin: 0;
          padding: 0;
          height: 100%;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
            <div
                style={{
                    fontFamily:
                        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh",
                    margin: 0,
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                }}
            >
                <div
                    style={{
                        textAlign: "center",
                        background: "white",
                        padding: "3rem",
                        borderRadius: "20px",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                        maxWidth: "400px",
                    }}
                >
                    <div
                        style={{
                            fontSize: "2.5rem",
                            fontWeight: "bold",
                            color: "#667eea",
                            marginBottom: "1rem",
                        }}
                    >
                        데모캐스트
                    </div>

                    {!showManual && (
                        <>
                            <div
                                style={{
                                    display: "inline-block",
                                    width: "40px",
                                    height: "40px",
                                    border: "4px solid #f3f3f3",
                                    borderTop: "4px solid #667eea",
                                    borderRadius: "50%",
                                    animation: "spin 1s linear infinite",
                                    marginBottom: "1rem",
                                }}
                            />
                            <div style={{ fontSize: "1.2rem", color: "#666" }}>
                                기기를 감지하여 자동으로 이동합니다...
                            </div>
                        </>
                    )}

                    {showManual && (
                        <>
                            <div
                                style={{
                                    fontSize: "1.2rem",
                                    color: "#666",
                                    marginBottom: "2rem",
                                }}
                            >
                                기기를 감지할 수 없습니다.
                            </div>
                            <p>자동 이동이 되지 않는 경우 아래 링크를 클릭하세요:</p>
                            <div>
                                <a
                                    href={ANDROID_URL}
                                    style={{
                                        display: "inline-block",
                                        padding: "12px 24px",
                                        margin: "8px",
                                        background: "#34a853",
                                        color: "white",
                                        textDecoration: "none",
                                        borderRadius: "10px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    Android 다운로드
                                </a>
                                <a
                                    href={IOS_URL}
                                    style={{
                                        display: "inline-block",
                                        padding: "12px 24px",
                                        margin: "8px",
                                        background: "#007aff",
                                        color: "white",
                                        textDecoration: "none",
                                        borderRadius: "10px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    iOS 다운로드
                                </a>
                            </div>
                        </>
                    )}
                </div>

            </div>
        </>
    );
}
