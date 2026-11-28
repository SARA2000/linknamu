import { LinkList } from "@/components/LinkList";
import { Profile } from "@/components/Profile";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-10 pt-6 sm:pt-10">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <div className="animate-rise">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <LinkList links={links} />
      </div>

      <footer className="mt-auto pt-10 text-center text-xs text-slate-400 dark:text-slate-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
