"use client";

import type { MouseEvent } from "react";
import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  /** undefined면 클릭 수를 표시하지 않습니다. */
  count?: number;
  onClick: () => void;
};

const reverse = (text: string) => text.split("").reverse().join("");

export function LinkCard({ link, count, onClick }: LinkCardProps) {
  const isEmail = link.icon === "email" && link.emailParts;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick();

    if (isEmail && link.emailParts) {
      event.preventDefault();
      const address =
        reverse(link.emailParts.user) + String.fromCharCode(64) + reverse(link.emailParts.domain);
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`;
      window.open(url, "_blank", "noopener");
    }
  };

  return (
    <a
      href={isEmail ? "#" : link.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="glass glass-hover group col-span-full grid grid-cols-subgrid items-center rounded-[1.375rem] px-4 py-[min(0.75rem,1.2dvh)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay/50 sm:px-5 sm:py-3"
    >
      {/*
        이모지 + 제목·설명 묶음. 목록 전체가 같은 가운데 칸을 쓰므로
        카드가 달라도 이모지와 링크명이 세로로 한 줄에 맞춰집니다.
      */}
      <span className="col-start-3 flex min-w-0 items-center gap-3">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-[1.3rem] leading-none ring-1 ring-white/70 sm:h-11 sm:w-11 sm:text-[1.4rem] dark:ring-white/10 ${link.tint}`}
          aria-hidden="true"
        >
          {link.emoji}
        </span>

        <span className="min-w-0 text-left">
          <span className="block truncate text-[0.95rem] font-semibold leading-5 tracking-[-0.01em] text-ink sm:text-base sm:leading-6 dark:text-ink-dark">
            {link.title}
          </span>
          <span className="block truncate text-[0.8rem] leading-4 text-cocoa/80 sm:text-[0.85rem] sm:leading-5 dark:text-cocoa-dark/80">
            {link.description}
          </span>
        </span>
      </span>

      <span className="col-start-5 flex items-center justify-end gap-1.5">
        {count !== undefined && (
          <span
            className="rounded-full bg-white/50 px-2 py-0.5 text-xs tabular-nums text-cocoa dark:bg-white/[0.07] dark:text-cocoa-dark"
            title="클릭 수"
          >
            {count.toLocaleString("ko-KR")}
          </span>
        )}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-cocoa/40 transition duration-300 group-hover:translate-x-0.5 group-hover:text-cocoa dark:text-cocoa-dark/40 dark:group-hover:text-cocoa-dark"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </span>
    </a>
  );
}
