/* The text of the Privacy Policy and the Terms of Use.
   Written from what the site actually does today (the enquiry form, the careers form with a resume upload,
   the newsletter box, Google Analytics, and the ad tags in components/shared/Analytics). If the site starts
   doing something new, such as analytics, a payment page or a chat tool, update the matching section here. */

export type LegalBlock = string | { list: string[] };
export interface LegalSection {
  id: string;
  title: string;
  body: LegalBlock[];
}
export interface LegalDoc {
  slug: "privacy" | "terms";
  title: string;
  /** the headline, typed out in the hero */
  line: [string, string];
  eyebrow: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

const EMAIL = "enquiry@skillsyncinfinity.com";
const OWNER = "SkillSync Infinity (OPC) Private Limited";

export const PRIVACY: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  line: ["Your data,", "handled with care"],
  eyebrow: "Privacy Policy",
  intro:
    "This page explains what we collect when you use skillsyncinfinity.com, why we collect it, who sees it, and how you can ask us to change or delete it. We have tried to write it in plain words.",
  updated: "28 December 2026",
  sections: [
    {
      id: "who",
      title: "Who we are",
      body: [
        `${OWNER} (“SkillSync Infinity”, “we”, “us”) runs this website. We are an edtech company and a digital marketing agency based in Bengaluru, India. For the personal data described below, we decide why and how it is used.`,
        "Company identification number (CIN): U62099KA2026OPC232802. Registered office: 38, 1st Floor, Ashwini Layout, 2nd Main, Ejipura, Bengaluru 560047. Corporate office: 3rd Floor, 24, 5th Cross Road, SSI Industrial Area, Rajajinagar, Bengaluru 560010.",
        `You can reach us at ${EMAIL} or on +91 98673 94303.`,
      ],
    },
    {
      id: "collect",
      title: "What we collect",
      body: [
        "Most of what we hold is what you choose to send us, plus a small amount of technical information that every website receives.",
        {
          list: [
            "Enquiry form: your name, phone number, email address and message, the kind of enquiry (course, marketing for your business, or something else), and the extra details you add, such as the programme you are interested in, whether you are a student or a professional, a good time to call, your company name and website, the services you want, or a budget range.",
            "WhatsApp button: on most pages it first asks for your name and phone number. We save them with the page you were on and the course you asked about, and then WhatsApp opens.",
            "Careers form: your name, email, phone number, graduation year, experience, the area or role you are applying for, the tools or skills you pick, a link to your portfolio or profile if you add one, anything you write in your note, and the resume you upload (PDF or Word, up to 5 MB). A resume usually carries more than we ask for, such as your address, education and work history, so please send only what you are comfortable sharing.",
            "Newsletter box: your first name and email address, with the date and the page you signed up from. We use them to send you our newsletter. To unsubscribe at any time, email enquiry@skillsyncinfinity.com.",
            "Where you came from: if you arrive through a campaign link, we note the campaign tags in the link (utm_source, utm_medium and utm_campaign) and the page you sent the form from, so we know which message worked. Your browser also stores how you first found this site (those tags, or the name of the website that sent you) and which of our pages you opened first. We use this for up to 90 days, and it is sent to us with an enquiry, a brochure request or the details you leave at the WhatsApp button.",
            "Technical information: like any website, our hosting provider receives your IP address, browser type and the pages you request, and keeps basic server logs for security and to keep the site running.",
          ],
        },
        "Details we receive from others: some people’s details reach us without their using this website. Education and training organisations, and other sources that have permission to share them, may give us your name, phone number, email address, city, the courses you showed interest in, your education or work background, and notes of earlier calls. If you want to know where we got your details, ask us and we will tell you.",
        "We do not ask for payment details, bank or card numbers, or government ID numbers on this website. Please do not put them in a form or an email to us.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and tracking",
      body: [
        "We use Google Analytics to see which pages are visited and when an enquiry or application is sent.",
        "We also use the Meta Pixel from Meta (Facebook and Instagram), and may add the Google Ads tag from Google. These tools set or read cookies in your browser and tell Google and Meta which pages you visited and whether you sent an enquiry, along with technical details such as your device, browser, IP address and approximate location. We use this to measure our ads and to show our ads again to people who have visited the site.",
        "You can block cookies in your browser, use Google’s opt-out add-on, or change your ad settings at Google’s My Ad Center and in Meta’s Accounts Centre.",
      ],
    },
    {
      id: "advertising",
      title: "Advertising with your contact details",
      body: [
        "We may upload your email address, phone number, name and country to Google and Meta so that our ads reach you, so that they do not reach people who should not see them, or so that the platforms can find other people with similar interests. These details are converted into scrambled codes (hashed) before they are matched with accounts.",
        `You can ask us to stop at any time by emailing ${EMAIL}. We will remove you from our lists and add you to our exclusion list. We do not use the details of anyone we know to be under 18 for advertising.`,
      ],
    },
    {
      id: "why",
      title: "Why we use your data",
      body: [
        "When you send us a form and tick the box that says you agree to this policy, that is your consent. Where we received your details from someone else, we use them only as far as the permission given to them and to us allows.",
        {
          list: [
            "To reply to your enquiry, call or message you about the programme or service you asked about, and book a counselling call.",
            "To consider your job or internship application, and to contact you about it.",
            "To send you updates about our programmes, only if you asked for them. You can stop them at any time.",
            "To tell you about our programmes by call, message or email where you have agreed to hear about them.",
            "To show and measure our advertising.",
            "To keep the website secure, prevent spam and abuse, and fix problems.",
            "To understand, in general terms, which pages and campaigns bring people to us.",
          ],
        },
        "We do not sell your personal data, and we do not use it to make automated decisions about you.",
      ],
    },
    {
      id: "share",
      title: "Who we share it with",
      body: [
        "Your details are seen by the SkillSync Infinity team members who need them to respond: counsellors, the hiring team for applications, and our marketing team for enquiries about the agency.",
        "A few service providers handle data for us, only so that we can run the site:",
        {
          list: [
            "Our hosting and email provider, which stores the website, delivers the emails that carry your form to our inbox, and keeps server logs.",
            "A spreadsheet or similar tool that we may use to keep a list of enquiries and applications (without the resume file), so that nothing gets lost.",
            "WhatsApp and phone, if you message or call us there. Those services have their own privacy terms.",
            "Google and Meta, for analytics and advertising, as described above. They also handle this data under their own terms and may process it outside India.",
          ],
        },
        "We may also share data if the law or a court requires it, or to protect our rights, our users or the public from fraud or harm. If our business is ever merged with or taken over by another, your data may move with it, and we will tell you if that changes how it is handled.",
      ],
    },
    {
      id: "keep",
      title: "How long we keep it",
      body: [
        "We keep enquiries and applications only as long as we need them for the purpose they were sent for, and then delete or anonymise them. If you ask us to delete your data sooner, we will do so unless the law requires us to keep it.",
        "Server logs are kept by our hosting provider for a short period, under its own policy.",
      ],
    },
    {
      id: "safe",
      title: "How we protect it",
      body: [
        "The site is served over HTTPS. Forms are sent to our server rather than directly from your browser, the mail credentials are held on the server and never in the page, and uploaded resumes are checked for type and size before they are accepted. Access to the inbox and the spreadsheet is limited to the team.",
        "No system on the internet is completely secure, so we cannot promise absolute security. If we ever learn of a breach that affects your data, we will tell you and the authorities as the law requires.",
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      body: [
        "Under India’s Digital Personal Data Protection Act, 2023 you can:",
        {
          list: [
            "ask what personal data of yours we hold and how it is used;",
            "ask us to correct data that is wrong or out of date;",
            "ask us to delete your data;",
            "withdraw your consent at any time (this does not undo what we did before you withdrew it);",
            "ask us to stop calling, messaging or emailing you, or using your details for advertising;",
            "nominate another person to exercise these rights for you if you die or cannot act yourself;",
            "complain if you think we have handled your data badly.",
          ],
        },
        `To use any of these, email ${EMAIL} from the address you gave us, and say what you want. We will reply within a reasonable time and, in any case, within the period the law allows.`,
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "Our programmes are meant for people aged 18 and over, and for school and college students whose parent or guardian is involved. We do not knowingly collect personal data from a child under 18 without a parent or guardian’s consent. If you think a child has sent us their data without it, email us and we will delete it.",
      ],
    },
    {
      id: "links",
      title: "Other websites",
      body: [
        "This site links to services we do not run, such as WhatsApp, Instagram, LinkedIn, YouTube, Facebook and Google Maps. Once you leave our pages, those services handle your data under their own policies, and we are not responsible for them.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this page when the site or the law changes. The date at the top shows when it last changed. If a change is significant, we will say so on the site.",
      ],
    },
    {
      id: "contact",
      title: "Questions and complaints",
      body: [
        `For any question about this policy, or to raise a complaint about how your data is handled, write to the Grievance Officer, Arvind Kumar, ${OWNER}, at ${EMAIL} or call +91 98673 94303. Please put “Privacy” in the subject line. If we do not resolve it, you may also approach the Data Protection Board of India once it is in operation.`,
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  line: ["The simple", "rules of the site"],
  eyebrow: "Terms of Use",
  intro:
    "These terms cover your use of skillsyncinfinity.com. They are not the enrolment terms for a programme; those are given to you in writing before you pay for one. By using the site you agree to what is below.",
  updated: "17 December 2026",
  sections: [
    {
      id: "about",
      title: "About these terms",
      body: [
        `This website is run by ${OWNER}, Bengaluru, India. If you do not agree with these terms, please do not use the site. Our Privacy Policy explains how we handle your personal data, and forms part of these terms.`,
      ],
    },
    {
      id: "use",
      title: "Using the site",
      body: [
        "You may browse the site, read the blog, send us an enquiry and apply for a role. In return, please do not:",
        {
          list: [
            "send false, misleading or someone else’s details in a form;",
            "use the forms to send spam, advertising, malware or anything unlawful;",
            "try to break, overload, probe or gain unauthorised access to the site or its servers;",
            "copy the site in bulk with automated tools without our written permission.",
          ],
        },
        "We may block access or remove submissions that break these rules.",
      ],
    },
    {
      id: "programmes",
      title: "Programmes and information on the site",
      body: [
        "The site describes our courses, schedules, fees and outcomes so you can decide whether to talk to us. We try to keep it accurate, but batch dates, fees, seats, syllabus and tools change, so treat it as a guide. What applies to you is what is confirmed in writing when you enrol.",
        "If a programme includes a payment plan, including paying part of the fee after placement, the exact conditions, amounts and dates are set out in the written enrolment terms that you accept before you pay. Please read them before you pay.",
        "A counselling call is free and carries no obligation to enrol.",
      ],
    },
    {
      id: "outcomes",
      title: "Careers and results",
      body: [
        "We train and support our learners with practice, interview preparation and introductions, but we cannot promise a particular job, salary or result. Outcomes depend on your effort, the market and the employer, and any commitment we do make is the one in your written enrolment terms.",
        "Stories and numbers on the site describe what other learners or clients achieved. They show what is possible, not what you will get.",
      ],
    },
    {
      id: "applying",
      title: "Enquiries and job applications",
      body: [
        "Sending an enquiry or an application does not create a contract, an admission, a job offer or an employment relationship. We may decide not to reply to, or not to take forward, any enquiry or application.",
      ],
    },
    {
      id: "ip",
      title: "Our content",
      body: [
        `The text, course material, blog articles, design, logo and code on this site belong to ${OWNER} or its licensors and are protected by copyright and other laws. You may read and share links to the site, and quote short extracts with credit. You may not copy, sell, republish or build on our material without our written permission.`,
        "SkillSync Infinity and its logo are our marks. Other names, logos and tools mentioned on the site belong to their owners.",
      ],
    },
    {
      id: "advice",
      title: "Blog and general information",
      body: [
        "The blog and other guides are for learning and general information. They are not legal, financial, tax or career advice for your situation, and platforms such as Google and Meta change their products and rules often.",
      ],
    },
    {
      id: "third",
      title: "Links and third-party services",
      body: [
        "We link to other websites and services for your convenience. We do not control them and are not responsible for their content, availability or practices.",
      ],
    },
    {
      id: "liability",
      title: "Our responsibility",
      body: [
        "The site is provided as it is. We work to keep it running and correct, but we do not promise it will always be available, error-free or free of harmful code.",
        "To the extent the law allows, we are not liable for any indirect or consequential loss from using the site or relying on its content. Nothing in these terms limits liability that cannot be limited by law, or your rights as a consumer.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws of India. Any dispute that we cannot settle by talking to each other is subject to the courts at Bengaluru, Karnataka.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "We may update these terms from time to time. The date at the top shows the latest version, and using the site after a change means you accept it.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [`Questions about these terms: ${EMAIL} or +91 98673 94303.`],
    },
  ],
};

export const LEGAL = { privacy: PRIVACY, terms: TERMS } as const;
