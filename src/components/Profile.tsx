import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export function Profile({ name, bio, image }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center sm:pt-4">
      <div className="rounded-full p-1.5 ring-1 ring-sky-200 dark:ring-sky-900">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-[min(9rem,17dvh)] w-[min(9rem,17dvh)] rounded-full object-cover sm:h-40 sm:w-40"
        />
      </div>

      <h1 className="mt-[min(1.25rem,2dvh)] text-[1.4rem] font-bold tracking-tight text-slate-900 sm:mt-5 sm:text-3xl dark:text-white">
        {name}
      </h1>
      <p className="mt-1 break-keep text-[0.9rem] text-slate-500 sm:mt-2 sm:text-[0.95rem] dark:text-slate-400">{bio}</p>
    </section>
  );
}
