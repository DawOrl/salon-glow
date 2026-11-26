import type { StaffMember } from "@/lib/types";

/**
 * Zespół Glow Studio (dane demo). Portrety z jednej serii: ta sama ściana,
 * światło okna i ziarno filmu, żeby zespół wyglądał jak z jednej sesji.
 */
export const team: StaffMember[] = [
  {
    id: "maja",
    slug: "maja-kowalczyk",
    name: "Maja Kowalczyk",
    role: "Art Director · Senior Colorist",
    specialties: ["Balayage", "Korekta koloru", "Strzyżenie autorskie"],
    bio: "Założycielka studia. 14 lat przy fotelu, edukatorka koloryzacji. Specjalizuje się w naturalnych, wtopionych przejściach i metamorfozach koloru.",
    photo: "/team/maja.webp",
    instagram: "https://instagram.com/maja.glowstudio",
    categoryIds: ["cat-color", "cat-cut", "cat-style"],
    order: 1,
  },
  {
    id: "kris",
    slug: "krzysztof-nowak",
    name: "Krzysztof Nowak",
    role: "Master Barber & Stylista",
    specialties: ["Strzyżenie męskie", "Strzyżenie damskie", "Brzytwa"],
    bio: "Precyzja i klasyczne rzemiosło barberskie połączone z nowoczesnym strzyżeniem. Wierzy, że dobra fryzura zaczyna się od dobrej konsultacji.",
    photo: "/team/kris.webp",
    instagram: "https://instagram.com/kris.glowstudio",
    categoryIds: ["cat-cut"],
    order: 2,
  },
  {
    id: "natalia",
    slug: "natalia-wisniewska",
    name: "Natalia Wiśniewska",
    role: "Stylistka & Kolorystka",
    specialties: ["Koloryzacja", "Stylizacje okazjonalne", "Fale"],
    bio: "Łączy koloryzację ze stylizacją okazjonalną. Uwielbia projekty ślubne i delikatne rozświetlenia twarzy.",
    photo: "/team/natalia.webp",
    instagram: "https://instagram.com/natalia.glowstudio",
    categoryIds: ["cat-color", "cat-cut", "cat-style"],
    order: 3,
  },
  {
    id: "ola",
    slug: "aleksandra-dabrowska",
    name: "Aleksandra Dąbrowska",
    role: "Specjalistka pielęgnacji",
    specialties: ["Keratyna", "Nanoplastia", "Regeneracja"],
    bio: "Trycholożka z pasją do zdrowego włosa. Dobiera zabiegi regenerujące, które realnie odbudowują strukturę po koloryzacji.",
    photo: "/team/ola.webp",
    instagram: "https://instagram.com/ola.glowstudio",
    categoryIds: ["cat-care"],
    order: 4,
  },
];
