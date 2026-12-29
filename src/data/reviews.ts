/* Learners' Google reviews, word for word, shown with their permission (name and review text only).
   `page` is where a review appears: "/courses", or a course's page such as "/course/digital-marketing-ai".
   To move a review, change its `page`. A page without a review shows no review section. */
export interface LearnerReview {
  page: string;
  name: string;
  text: string;
  stars: number;
  source: string;
}

export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=14536818354826417081";

export const REVIEWS: LearnerReview[] = [
  {
    page: "/course/digital-marketing-ai",
    name: "Kriti Srivastava",
    text: "Completing the Performance Marketing course here was a game-changer. The practical ad campaign training and expert mentorship sharpened my ROI strategies immediately. Highly recommended for anyone looking to master paid media!",
    stars: 5,
    source: "Google review, November 2026",
  },
  {
    page: "/course/ai-digital-marketer",
    name: "Sandesh Lohana",
    text: "Learned a lot from digital marketing course.",
    stars: 5,
    source: "Google review, November 2026",
  },
  {
    page: "/courses",
    name: "Neethushree C R",
    text: "The Mentors are very friendly, supportive, and knowledgeable. The courses are well-structured, and the concepts are explained clearly, making learning easy and effective. Their guidance helped me to improve my knowledge and skills significantly. Thank you...!!!",
    stars: 5,
    source: "Google review, November 2026",
  },
  {
    page: "/courses",
    name: "Shaila Mathapati",
    text: "The teaching quality is excellent, and the mentors create a friendly learning environment. Their guidance has helped me gain confidence and improve my skills.",
    stars: 5,
    source: "Google review, November 2026",
  },
  {
    page: "/courses",
    name: "Harshi Harshitha",
    text: "The courses are informative and well-organized. The mentors explain every concept effectively and provide great guidance throughout the learning process.",
    stars: 5,
    source: "Google review, November 2026",
  },
];
