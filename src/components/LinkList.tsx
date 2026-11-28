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

  return (
    <ul className="mt-[min(2rem,3dvh)] flex flex-col gap-[min(1rem,1.5dvh)] sm:mt-8 sm:gap-4">
      {links.map((link) => (
        <li key={link.id}>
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
