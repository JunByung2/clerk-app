"use client";
import { useUser } from "@clerk/nextjs";
import React from "react";

export default function DashboardCPage() {
  const { isSignedIn, user, isLoaded } = useUser();

  if (!isLoaded) {
    <div>Loading... 페이지 로딩 중...</div>;
  }
  if (!isSignedIn) {
    <div>이 페이지를 보려면 로그인하세요.Sign in to view this page.</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5">Dashboard (Client-side)</h1>
      <div className="mb-5">
        <p>use client 지시자 사용함 </p>
        <p>브라우저에서 useUser() 함수 이용</p>
        <p>Welcome, {user?.username}!</p>
        <p>Email: {user?.primaryEmailAddress?.emailAddress}</p>
      </div>
    </div>
  );
}
