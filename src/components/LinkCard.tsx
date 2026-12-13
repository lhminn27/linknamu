import type { LinkItem } from "@/data/profile";

// next/link 대신 <a>를 씁니다. next/link는 미리 불러오기(prefetch)를 해서
// 실제로 누르지 않아도 /go/[id] 가 호출되어 클릭 수가 늘어날 수 있기 때문입니다.
export default function LinkCard({ link, clicks }: { link: LinkItem; clicks: number }) {
  return (
    <a
      href={`/go/${link.id}`}
      className="relative block w-full rounded-2xl border border-white/70 bg-white/45 px-6 py-[18px] text-center text-[15px] font-medium shadow-[0_6px_24px_-12px_rgba(140,80,45,0.25)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_10px_28px_-12px_rgba(140,80,45,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40 active:translate-y-0"
    >
      {link.title}
      <span className="absolute top-1/2 right-5 -translate-y-1/2 text-xs font-normal text-foreground/45 tabular-nums">
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
