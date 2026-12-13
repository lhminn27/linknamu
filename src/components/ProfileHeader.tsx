import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        priority
        unoptimized={profile.image.startsWith("http") || profile.image.endsWith(".svg")}
        className="size-24 rounded-full object-cover ring-4 ring-white/80 shadow-[0_12px_32px_-12px_rgba(140,80,45,0.45),0_2px_6px_rgba(140,80,45,0.12)] sm:size-28"
      />
      <h1 className="mt-6 text-[22px] font-semibold tracking-tight sm:text-2xl">{profile.name}</h1>
      <p className="mt-2 text-[15px] text-foreground/60">{profile.bio}</p>
    </header>
  );
}
