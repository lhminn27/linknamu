import type { LinkItem } from "@/data/profile";

// next/link 대신 <a>를 씁니다. next/link는 미리 불러오기(prefetch)를 해서
// 실제로 누르지 않아도 /go/[id] 가 호출되어 클릭 수가 늘어날 수 있기 때문입니다.
export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={`/go/${link.id}`}
      className="block w-full rounded-2xl border-2 border-foreground/80 px-5 py-4 text-center font-medium transition hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:translate-y-0"
    >
      {link.title}
    </a>
  );
}
