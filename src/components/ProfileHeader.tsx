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
        unoptimized={profile.image.endsWith(".svg")}
        className="size-24 rounded-full border-2 border-foreground/10 object-cover sm:size-28"
      />
      <h1 className="mt-5 text-xl font-bold sm:text-2xl">{profile.name}</h1>
      <p className="mt-2 text-sm text-foreground/70 sm:text-base">{profile.bio}</p>
    </header>
  );
}
