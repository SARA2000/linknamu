import { LinkList } from "@/components/LinkList";
import { Profile } from "@/components/Profile";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-[26rem] flex-col px-6 pb-3 pt-3 sm:px-6 sm:pb-10 sm:pt-10">
      <div className="absolute right-5 top-3 z-10 sm:static sm:flex sm:justify-end">
        <ThemeToggle />
      </div>

      <div className="animate-rise my-auto">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <LinkList links={links} />
      </div>

      <footer className="pt-3 text-center text-[0.7rem] tracking-[0.08em] text-cocoa/50 sm:pt-10 dark:text-cocoa-dark/50">
        🌳 링크나무
      </footer>
    </main>
  );
}
