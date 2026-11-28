import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export function Profile({ name, bio, image }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center sm:pt-4">
      <div className="glass rounded-full p-1.5">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={160}
          height={160}
          priority
          className="h-[min(9rem,16dvh)] w-[min(9rem,16dvh)] rounded-full object-cover sm:h-40 sm:w-40"
        />
      </div>

      <h1 className="mt-[min(1.25rem,2dvh)] text-[1.45rem] font-semibold tracking-[-0.02em] text-ink sm:mt-5 sm:text-[1.75rem] dark:text-ink-dark">
        {name}
      </h1>
      <p className="mt-1 break-keep text-[0.9rem] text-cocoa/90 sm:mt-1.5 sm:text-[0.95rem] dark:text-cocoa-dark/90">
        {bio}
      </p>
    </section>
  );
}
