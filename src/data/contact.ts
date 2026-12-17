import { COURSES, COURSES_SOON } from "@/data/courses";

/* Words and facts for the contact page. Edit here; the components only draw them. */

export const OFFICE = {
  lines: ["24, 5th Cross Road", "SSI Industrial Area, Rajajinagar", "Bengaluru, Karnataka 560010"],
  map: "https://www.google.com/maps/search/?api=1&query=24+5th+Cross+Road+SSI+Industrial+Area+Rajajinagar+Bengaluru+560010",
  directions: "https://www.google.com/maps/dir/?api=1&destination=24+5th+Cross+Road+SSI+Industrial+Area+Rajajinagar+Bengaluru+560010",
  /** Keyless embed of the same search, shown as the map preview. */
  embed: "https://www.google.com/maps?q=24+5th+Cross+Road+SSI+Industrial+Area+Rajajinagar+Bengaluru+560010&z=16&output=embed",
};

export const HOURS: [string, string][] = [
  ["Mon to Fri", "9:00 AM to 6:00 PM"],
  ["Saturday", "10:00 AM to 4:00 PM"],
  ["Sunday", "Closed"],
];

export const FAQ: [string, string][] = [
  [
    "How quickly will someone get back to me?",
    "We reply to WhatsApp and phone enquiries within about 2 hours during business hours, and to form and email enquiries within one working day.",
  ],
  [
    "What happens on the counselling call?",
    "A short, no-pressure conversation about your background and goals. We walk you through the right programme, batch dates and fees, or point you elsewhere if we aren't the right fit.",
  ],
  [
    "What is the refund policy?",
    "Course fees are non-refundable, so please speak with our admissions team before enrolling to make sure you choose the right programme.",
  ],
  [
    "Can I buy a course as a gift or for my team?",
    "Yes. We offer gift enrolments and corporate training for teams. Email enquiry@skillsyncinfinity.com with the details."
  ]
];

export interface ProgramGroup {
  label: string;
  items: string[];
}

/** The programme list for the course enquiry, built from the live course data so it never drifts from /courses. */
export const PROGRAM_GROUPS: ProgramGroup[] = [
  { label: "Flagship programmes", items: COURSES.filter(c => c.kind === "program").map(c => c.title) },
  { label: "3-month courses", items: COURSES.filter(c => c.kind === "long").map(c => c.title) },
  { label: "Weekend skill sprints", items: COURSES.filter(c => c.kind === "sprint").map(c => c.title) },
  { label: "Coming soon (join the waitlist)", items: COURSES_SOON.map(c => c.title) },
  { label: "Not sure", items: ["Not sure yet, help me choose"] },
].filter(g => g.items.length);
