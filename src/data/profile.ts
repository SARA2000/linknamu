// 프로필과 링크 목록은 이 파일만 고치면 됩니다.

export type LinkIcon = "instagram" | "naver" | "email";

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID (바꾸면 기존 클릭 수와 끊어집니다) */
  id: string;
  title: string;
  description: string;
  icon: LinkIcon;
  /** 일반 링크 주소. email 타입은 아래 emailParts로 주소를 만듭니다. */
  href?: string;
  /**
   * 이메일 주소를 소스에 그대로 쓰지 않기 위해 앞/뒷부분을 거꾸로 적어 둡니다.
   * 클릭하는 순간에만 주소를 조립해 Gmail 쓰기 화면을 엽니다.
   */
  emailParts?: { user: string; domain: string };
};

export const profile = {
  name: "SARA",
  bio: "코드와 커피, 책과 산책을 좋아합니다.",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "instagram",
    title: "Instagram",
    description: "@2027dreamofsara",
    icon: "instagram",
    href: "https://www.instagram.com/2027dreamofsara/",
  },
  {
    id: "blog-note-of-sense",
    title: "일상의 감각",
    description: "네이버 블로그",
    icon: "naver",
    href: "https://blog.naver.com/note_of_sense",
  },
  {
    id: "blog-baby-bull",
    title: "BabyBull",
    description: "네이버 블로그",
    icon: "naver",
    href: "https://blog.naver.com/baby_bull",
  },
  {
    id: "blog-review-of-day",
    title: "꿈사라",
    description: "네이버 블로그",
    icon: "naver",
    href: "https://blog.naver.com/review_of_day",
  },
  {
    id: "email",
    title: "Email",
    description: "Gmail로 메일 보내기",
    icon: "email",
    emailParts: { user: "0002krap.aras", domain: "moc.liamg" },
  },
];
