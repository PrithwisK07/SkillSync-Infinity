"use client";

import { COMPANY, CONTACT, CORPORATE_OFFICE } from "@/lib/site";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, MouseEvent } from "react";
import { initFooterWheel } from "@/lib/footer-wheel";
import { subscribe } from "@/lib/shared/newsletter";
import { go, linkOf, type PageName } from "@/lib/nav";
import "@/styles/site-footer.css";

/* The site footer: the same one as the home page, shared by the About, Courses and Blog pages. */
export default function SiteFooter({ page }: { page: PageName }) {
  const ref = useRef<HTMLElement>(null);
  const [msg, setMsg] = useState("");
  const opened = useRef(0);
  useEffect(() => {
    opened.current = performance.now();
  }, []);

  useEffect(() => (ref.current ? initFooterWheel(ref.current) : undefined), []);

  /* links to the other pages ask the home page to swap layers; links to this page stay here */
  const onClick = (e: MouseEvent<HTMLElement>) => {
    const t = linkOf(e.target as Element);
    if (!t || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    go(t.to, t.hash, page);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (
      (e.key === "Enter" || e.key === " ") &&
      (e.target as Element).matches("[data-courses],[data-blog],[data-about]")
    ) {
      e.preventDefault();
      (e.target as HTMLElement).click();
    }
  };
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void subscribe(e.currentTarget, opened.current, setMsg);
  };

  return (
    <footer className="ft" id="footer" ref={ref} onClick={onClick} onKeyDown={onKeyDown}>
      <div className="ft-sheet">
        <div className="ft-label">
          <span>About SkillSync</span>
          <span>Keep in touch</span>
        </div>
        <h2 className="ft-head">Learn. Build. Grow.</h2>
        <div className="ft-top">
          <form className="ft-news" id="ftNews" method="post" target="_blank" onSubmit={onSubmit}>
            <h3>Subscribe to the SkillSync newsletter</h3>
            <div className="ft-fields">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                aria-label="First name"
                autoComplete="given-name"
                required
              />{" "}
              <input
                type="email"
                name="email"
                placeholder="yourname@email.com"
                aria-label="Email address"
                autoComplete="email"
                required
              />
            </div>
            {/* hidden from people; bots fill it in and are quietly dropped */}
            <input type="text" name="ssi_ref" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
            <div className="ft-agree">
              <label>
                <input type="checkbox" name="agree" required />
                <i aria-hidden="true" />
                <span>
                  {"I agree to the "}
                  <a href="/privacy" target="_top">
                    Privacy Policy
                  </a>
                </span>
              </label>{" "}
              <button type="submit">Get updates</button>
            </div>
            <p className="ft-note">By subscribing, you agree to get emails from SkillSync Infinity. You can unsubscribe at any time.</p>
            <p className="ft-msg" role="status">
              {msg}
            </p>
          </form>
          <div className="ft-cols">
            <nav className="ft-col" aria-label="Programmes">
              <h3>Programmes</h3>
              <ul>
                <li>
                  <a role="button" tabIndex={0} data-courses="digital-marketing-ai">
                    Marketing Residency
                  </a>
                </li>
                <li>
                  <a role="button" tabIndex={0} data-courses="ai-digital-marketer">
                    AI Digital Marketer
                  </a>
                </li>
                <li>
                  <a role="button" tabIndex={0} data-courses="entrepreneurship-ai">
                    Founder Accelerator
                  </a>
                </li>
                <li>
                  <a role="button" tabIndex={0} data-courses="data-science">
                    Data Science
                  </a>
                </li>
                <li>
                  <a role="button" tabIndex={0} data-courses="embedded-systems">
                    Embedded Systems
                  </a>
                </li>
                <li>
                  <a role="button" tabIndex={0} data-courses="sprints">
                    Skill Sprints
                  </a>
                </li>
              </ul>
            </nav>
            <nav className="ft-col" aria-label="Company">
              <h3>Company</h3>
              <ul>
                <li>
                  <a role="button" tabIndex={0} data-about="">
                    About us
                  </a>
                </li>
                <li>
                  <a role="button" tabIndex={0} data-blog="">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/careers" target="_top">
                    Careers
                  </a>
                </li>
              </ul>
            </nav>
            <nav className="ft-col" aria-label="Get in touch">
              <h3>Get in touch</h3>
              <ul>
                <li>
                  <a href="/contact" target="_top">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/919867394303" target="_blank" rel="noopener">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:enquiry@skillsyncinfinity.com">Email us</a>
                </li>
                <li>
                  <a href="tel:+919867394303">+91 98673 94303</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="ft-actions">
          <div className="ft-buttons">
            <a className="ft-dark" role="button" tabIndex={0} data-courses="library">
              All programmes
            </a>
            <a className="ft-hot" href="/contact#enquire" target="_top">
              Free counselling
            </a>
          </div>
          <div className="ft-social">
            <a
              href="https://www.instagram.com/skillsync_infinity/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 448 448" aria-hidden="true">
                <path d="M224 109Q175 110 143 143Q110 175 109 224Q110 273 143 305Q175 338 224 339Q273 338 305 305Q338 273 339 224Q338 175 305 143Q273 110 224 109ZM224 299Q192 298 171 277Q150 256 149 224Q150 192 171 171Q192 150 224 149Q256 150 277 171Q298 192 299 224Q298 256 277 277Q256 298 224 299ZM371 104Q368 129 344 131Q319 129 317 104Q317 93 325 85Q332 78 344 78Q355 78 363 85Q370 93 371 104ZM447 132Q447 77 410 38Q371 1 317 1Q297 0 260 0Q224 0 188 0Q151 0 132 1Q78 1 38 38Q1 77 2 131Q0 151 0 188Q0 224 0 260Q0 296 2 316Q1 371 38 410Q77 447 132 446Q151 447 188 448Q224 448 260 448Q297 447 317 446Q371 447 410 410Q447 371 447 316Q448 296 448 260Q448 224 448 188Q448 151 447 131ZM399 356Q386 386 356 399Q336 406 302 407Q268 408 240 408Q231 408 224 408Q217 408 208 408Q180 408 146 407Q113 406 92 399Q62 386 49 356Q42 335 41 302Q40 268 40 240Q40 231 40 224Q40 217 40 208Q40 180 41 146Q42 112 49 92Q62 62 92 49Q113 42 146 41Q180 39 208 40Q217 40 224 40Q231 40 240 40Q268 40 302 41Q336 42 356 49Q386 62 399 92Q406 112 407 146Q409 180 408 208Q408 217 408 224Q408 231 408 240Q409 268 407 302Q406 336 399 356Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/skillsyncinfinity/"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 448 448" aria-hidden="true">
                <path d="M100 448.0H7H100H7V149.0H100ZM54 108.0Q31 107.0 16 92.0Q1 77.0 0 54.0Q1 23.0 27 7.0Q54 -7.0 81 7.0Q107 23.0 108 54.0Q107 77.0 92 92.0Q77 107.0 54 108.0ZM448 448.0H355H448H355V302.0Q357 275.0 349 250.0Q341 225.0 307 223.0Q272 224.0 261 247.0Q250 270.0 251 300.0V448.0H158V149.0H248V190.0H249Q258 171.0 280 157.0Q303 142.0 337 141.0Q405 143.0 428 182.0Q450 222.0 448 284.0V448.0Z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@skillsyncinfinity"
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
              title="YouTube"
            >
              <svg viewBox="0 0 546 384" aria-hidden="true">
                <path d="M535 60Q523 23 486 11Q462 6 412 3Q362 1 319 0Q276 0 273 0Q270 0 227 0Q184 1 134 3Q84 6 60 11Q23 23 11 60Q6 83 3 113Q1 144 0 168Q0 191 0 192Q0 194 0 217Q1 241 3 271Q6 302 11 325Q23 362 60 373Q84 378 134 381Q184 383 227 384Q270 384 273 384Q273 384 273 384Q276 384 319 384Q362 383 412 381Q462 378 486 373Q523 362 535 325Q540 302 543 271Q545 241 546 217Q546 194 546 192Q546 191 546 168Q545 144 543 113Q540 83 535 60ZM217 274V111V274V111L360 192L217 274Z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/skillsyncinfinity"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg viewBox="0 0 292 512" aria-hidden="true">
                <path d="M66 299.02453987730064V512.0245398773006V299.02453987730064V512.0245398773006H182V299.02453987730064H269L287 201.02453987730064H182V167.02453987730064Q182 129.02453987730064 199 112.02453987730064Q216 95.02453987730064 255 95.02453987730064Q280 95.02453987730064 292 97.02453987730064V8.02453987730064Q280 5.02453987730064 259 2.02453987730064Q238 0.02453987730064 222 0.02453987730064Q64 -1.97546012269936 66 159.02453987730064V202.02453987730064H0V299.02453987730064H66Z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="ft-mark" id="ftMark" role="img" aria-label="SkillSync">
          <svg viewBox="0 -60 11050 1826" aria-hidden="true" data-w="11050" data-h="1728">
            <g className="ft-l" data-c="637.5">
              <path
                transform="translate(-64.0 1728.4) scale(1 -1.16)"
                d="M704 -24C1108 -24 1339 154 1339 466C1339 704 1194 836 852 899L732 921C577 949 510 987 510 1058C510 1133 592 1186 709 1186C833 1186 916 1122 926 1018H1308C1298 1330 1073 1514 701 1514C339 1514 92 1321 92 1038C92 817 248 664 536 609L684 581C852 549 928 507 928 435C928 357 840 304 709 304C558 304 463 375 457 496H64C64 161 291 -24 704 -24Z"
              />
            </g>
            <g className="ft-l" data-c="2034.7">
              <path
                transform="translate(1248.2 1728.4) scale(1 -1.16)"
                d="M80 0H496V346L677 568L1017 0H1493L945 850L1465 1490H984L688 1107C624 1024 560 942 496 859V1490H80Z"
              />
            </g>
            <g className="ft-l" data-c="2986.1">
              <path transform="translate(2698.1 1728.4) scale(1 -1.16)" d="M496 1490H80V0H496Z" />
            </g>
            <g className="ft-l" data-c="3768.2">
              <path transform="translate(3159.2 1728.4) scale(1 -1.16)" d="M80 0H1138V352H496V1490H80Z" />
            </g>
            <g className="ft-l" data-c="4871.2">
              <path transform="translate(4262.2 1728.4) scale(1 -1.16)" d="M80 0H1138V352H496V1490H80Z" />
            </g>
            <g className="ft-l" data-c="6082.8">
              <path
                transform="translate(5381.3 1728.4) scale(1 -1.16)"
                d="M704 -24C1108 -24 1339 154 1339 466C1339 704 1194 836 852 899L732 921C577 949 510 987 510 1058C510 1133 592 1186 709 1186C833 1186 916 1122 926 1018H1308C1298 1330 1073 1514 701 1514C339 1514 92 1321 92 1038C92 817 248 664 536 609L684 581C852 549 928 507 928 435C928 357 840 304 709 304C558 304 463 375 457 496H64C64 161 291 -24 704 -24Z"
              />
            </g>
            <g className="ft-l" data-c="7468.3">
              <path
                transform="translate(6720.3 1728.4) scale(1 -1.16)"
                d="M555 0H957V508L1496 1490H1023L822 1072C800 1025 778 978 758 930C736 978 714 1025 690 1072L476 1490H0L555 508Z"
              />
            </g>
            <g className="ft-l" data-c="8912.8">
              <path
                transform="translate(8156.8 1728.4) scale(1 -1.16)"
                d="M80 0H496V544C496 604 496 721 491 855C561 726 627 611 669 544L1008 0H1432V1490H1016V944C1016 873 1017 752 1021 631C963 738 902 849 867 905L504 1490H80Z"
              />
            </g>
            <g className="ft-l" data-c="10341.8">
              <path
                transform="translate(9593.8 1728.4) scale(1 -1.16)"
                d="M764 -24C1145 -24 1414 208 1456 560H1037C1011 420 915 336 772 336C569 336 460 484 460 744C460 1005 570 1154 772 1154C915 1154 1012 1069 1037 928H1456C1415 1280 1145 1514 764 1514C357 1514 40 1242 40 744C40 250 357 -24 764 -24Z"
              />
            </g>
          </svg>
        </div>
        <div className="ft-bar">
          <div className="ft-tags">
            <a href="/privacy" target="_top">
              Privacy
            </a>
            <a href="/terms" target="_top">
              Terms
            </a>
            <a role="button" tabIndex={0} data-about="">
              About
            </a>
            <a href="/contact" target="_top">
              Contact
            </a>
          </div>
          <p>© 2026 {COMPANY.legalName}</p>
          <p className="ft-where">Edtech + Agency · India</p>
          <p className="ft-reg">
            CIN {COMPANY.cin} · Corporate office: {CORPORATE_OFFICE.street}, {CORPORATE_OFFICE.city} {CORPORATE_OFFICE.postalCode} · Registered office: {COMPANY.street}, {COMPANY.city} {COMPANY.postalCode} · {CONTACT.email} · {CONTACT.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
