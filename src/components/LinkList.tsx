"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import { LinkCard } from "./LinkCard";

type LinkListProps = {
  links: LinkItem[];
};

export function LinkList({ links }: LinkListProps) {
  // null이면 클릭 수 집계가 꺼져 있는 상태(MongoDB 미연결)라 숫자를 숨깁니다.
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch("/api/click")
      .then((res) => res.json())
      .then((data: { enabled: boolean; counts: Record<string, number> }) => {
        if (data.enabled) setCounts(data.counts);
      })
      .catch(() => {});
  }, []);

  const handleClick = (id: string) => {
    // 새 탭이 열리면서 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
    const body = JSON.stringify({ id });
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
    }

    setCounts((prev) => (prev ? { ...prev, [id]: (prev[id] ?? 0) + 1 } : prev));
  };

  // 모든 카드가 같은 칸(열)을 나눠 씁니다(subgrid).
  // 가운데 칸은 "가장 긴 카드 내용" 폭으로 정해지고 양옆 칸은 같은 폭이라,
  // 이모지와 링크명이 세로로 한 줄에 맞으면서 정확히 가운데에 옵니다.
  return (
    <ul className="mt-[min(2rem,3dvh)] grid grid-cols-[1.25rem_1fr_minmax(0,max-content)_1fr_1.25rem] gap-x-2 gap-y-[min(0.875rem,1.8dvh)] sm:mt-9 sm:gap-y-[1.125rem]">
      {links.map((link) => (
        <li key={link.id} className="col-span-full grid grid-cols-subgrid">
          <LinkCard
            link={link}
            count={counts ? counts[link.id] ?? 0 : undefined}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
