"use client";

import type { MouseEvent } from "react";
import type { LinkItem } from "@/data/profile";
import { LinkIconView } from "./LinkIcon";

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
      className="group flex items-center gap-4 rounded-2xl border border-white/80 bg-white/70 px-4 py-[min(0.875rem,1.3dvh)] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(14,165,233,0.35)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-slate-700/70 dark:bg-slate-800/60 dark:shadow-none dark:hover:border-sky-800 dark:hover:bg-slate-800 sm:py-3.5"
    >
      <span className="grid h-10 w-10 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-xl bg-sky-50 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white dark:bg-slate-700/60 dark:text-sky-400 dark:group-hover:bg-sky-500 dark:group-hover:text-white">
        <LinkIconView icon={link.icon} />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[0.95rem] font-semibold leading-5 text-slate-900 sm:text-base sm:leading-6 dark:text-white">
          {link.title}
        </span>
        <span className="block truncate text-[0.8rem] leading-4 text-slate-500 sm:text-sm sm:leading-5 dark:text-slate-400">
          {link.description}
        </span>
      </span>

      {count !== undefined && (
        <span
          className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs tabular-nums text-slate-500 dark:bg-slate-700/60 dark:text-slate-400"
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
        className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-sky-500 dark:text-slate-600"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </a>
  );
}
