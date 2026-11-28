import { LinkList } from "@/components/LinkList";
import { Profile } from "@/components/Profile";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-[100dvh] w-full max-w-md flex-col px-4 pb-3 pt-3 sm:pb-10 sm:pt-10">
      <div className="absolute right-4 top-3 z-10 sm:static sm:flex sm:justify-end">
        <ThemeToggle />
      </div>

      <div className="animate-rise">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <LinkList links={links} />
      </div>

      <footer className="mt-auto pt-3 text-center text-xs sm:pt-10 text-slate-400 dark:text-slate-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
