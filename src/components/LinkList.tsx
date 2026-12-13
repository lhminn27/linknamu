"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Stat = { id: string; clicks: number };

// 링크 카드 목록. 처음엔 모든 클릭 수를 0회로 보여 주고,
// /api/stats 에서 한 번에 받아 오면 실제 값으로 바꿉니다.
export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const res = await fetch("/api/stats", { cache: "no-store" });
        if (!res.ok) return;
        const stats: Stat[] = await res.json();
        if (!ignore) {
          setCounts(Object.fromEntries(stats.map((s) => [s.id, s.clicks])));
        }
      } catch {
        // 불러오기에 실패하면 0회 표시를 그대로 둡니다.
      }
    }

    load();

    // 링크로 나갔다가 '뒤로 가기'로 돌아오면 브라우저가 이전 화면을 그대로 보여 줄 수 있어
    // 그때도 최신 값으로 다시 불러옵니다.
    function onPageShow(e: PageTransitionEvent) {
      if (e.persisted) load();
    }
    window.addEventListener("pageshow", onPageShow);

    return () => {
      ignore = true;
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return (
    <ul className="mt-12 flex flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} clicks={counts[link.id] ?? 0} />
        </li>
      ))}
    </ul>
  );
}
