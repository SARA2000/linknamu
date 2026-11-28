"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import { LinkCard } from "./LinkCard";

type LinkListProps = {
  links: LinkItem[];
};

export function LinkList({ links }: LinkListProps) {
  // 데이터를 받기 전에는 빈 객체라 모든 카드가 "0회"로 보입니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    fetch("/api/click", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { enabled: boolean; counts: Record<string, number> }) => {
        // 받는 사이에 사용자가 이미 누른 클릭은 잃지 않도록 더 큰 값을 남깁니다.
        setCounts((prev) => {
          const next = { ...data.counts };
          for (const [id, n] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, n);
          return next;
        });
      })
      .catch(() => {});
  }, []);

  // 클릭 기록은 window의 "캡처 단계"에서 가장 먼저 처리합니다.
  // 브라우저 확장 프로그램이나 앱 연결 기능이 특정 링크(예: instagram.com) 클릭을
  // 중간에서 가로채더라도, 그보다 먼저 기록이 끝나도록 하기 위해서입니다.
  useEffect(() => {
    const record = (event: MouseEvent) => {
      // 왼쪽 클릭(0)과 가운데 버튼 클릭(1, 새 탭 열기)만 셉니다.
      if (event.button !== 0 && event.button !== 1) return;
      const anchor = (event.target as Element | null)?.closest?.("a[data-link-id]");
      const id = anchor?.getAttribute("data-link-id");
      if (!id) return;

      // 새 탭이 열리면서 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
      const body = JSON.stringify({ id });
      const sent =
        typeof navigator.sendBeacon === "function" &&
        navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
      if (!sent) {
        fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
      }

      // 서버 응답을 기다리지 않고 화면의 숫자를 바로 1 올립니다.
      setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    };

    window.addEventListener("click", record, true);
    window.addEventListener("auxclick", record, true);
    return () => {
      window.removeEventListener("click", record, true);
      window.removeEventListener("auxclick", record, true);
    };
  }, []);

  // 모든 카드가 같은 칸(열)을 나눠 씁니다(subgrid).
  // 가운데 칸은 "가장 긴 카드 내용" 폭으로 정해지고 양옆 칸은 같은 폭이라,
  // 이모지와 링크명이 세로로 한 줄에 맞으면서 정확히 가운데에 옵니다.
  return (
    <ul className="mt-[min(2rem,3dvh)] grid grid-cols-[3.5rem_1fr_minmax(0,max-content)_1fr_3.5rem] gap-x-1 sm:grid-cols-[4rem_1fr_minmax(0,max-content)_1fr_4rem] gap-y-[min(0.875rem,1.8dvh)] sm:mt-9 sm:gap-y-[1.125rem]">
      {links.map((link) => (
        <li key={link.id} className="col-span-full grid grid-cols-subgrid">
          <LinkCard link={link} count={counts[link.id] ?? 0} />
        </li>
      ))}
    </ul>
  );
}
