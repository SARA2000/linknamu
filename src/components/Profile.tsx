import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export function Profile({ name, bio, image }: ProfileProps) {
  return (
    <section className="flex flex-col items-center pt-4 text-center">
      <div className="rounded-full p-1.5 ring-1 ring-sky-200 dark:ring-sky-900">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-36 w-36 rounded-full object-cover sm:h-40 sm:w-40"
        />
      </div>

      <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        {name}
      </h1>
      <p className="mt-2 break-keep text-[0.95rem] text-slate-500 dark:text-slate-400">{bio}</p>
    </section>
  );
}
