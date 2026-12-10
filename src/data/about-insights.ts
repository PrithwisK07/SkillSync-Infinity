/* The three latest journal pieces shown in "Insights" on the About page. */
export interface Insight {
  slug: string;
  title: string;
  cat: string;
  min: number;
  date: string;
  img: string;
  alt: string;
}
export const INSIGHTS: Insight[] = [
  {
    slug: "career-switch-from-it-to-digital-marketing",
    title: "Moving from IT to Digital Marketing in 2026: A Practical Guide",
    cat: "Careers",
    min: 5,
    date: "4 Dec 2026",
    img: "1488590528505-98d2b5aba04b.webp",
    alt: "Lines of code on a laptop screen",
  },
  {
    slug: "digital-marketing-salary-in-india",
    title: "Digital Marketing Salary in India (2026)",
    cat: "Careers",
    min: 7,
    date: "2 Dec 2026",
    img: "photo-1579621970563-ebec7560ff3e.webp",
    alt: "A small plant growing from a pile of coins",
  },
  {
    slug: "how-to-rank-in-google-ai-overviews",
    title: "How to Show Up in Google AI Overviews: A 10-Point Checklist",
    cat: "AI tools",
    min: 5,
    date: "1 Dec 2026",
    img: "1484480974693-6ca0a78fb36b.webp",
    alt: "A hand ticking items on a handwritten checklist",
  },
];
