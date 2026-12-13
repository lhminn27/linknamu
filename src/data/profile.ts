// 프로필과 링크 목록. 내용을 바꾸려면 이 파일만 수정하면 됩니다.
// 링크의 id는 클릭 수 집계 키로 쓰이므로, 한 번 정한 뒤에는 바꾸지 않는 것이 좋습니다.

export type Profile = {
  name: string;
  bio: string;
  image: string; // public/ 기준 경로 또는 이미지 URL
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "마케터H",
  bio: "마케팅에 AI를 더하다",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "instagram", title: "🧪 Instagram", url: "https://www.instagram.com/haeming.daily" },
  { id: "blog", title: "✍️ 블로그", url: "https://blog.naver.com/hyemni_daily" },
  { id: "youtube", title: "▶️ YouTube", url: "https://www.youtube.com/@haeminglog" },
  { id: "email", title: "💌 이메일", url: "mailto:lhminn27@gmail.com" },
];

export function findLink(id: string): LinkItem | undefined {
  return links.find((link) => link.id === id);
}
