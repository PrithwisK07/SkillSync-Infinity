import type { CSSProperties } from "react";

export default function Menu() {
  return (
    <div className="tn-menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" inert>
      <i className="tn-sheet tn-lilac" /> <i className="tn-sheet tn-lime" />{" "}
      <div className="tn-sheet tn-purple">
        <ul className="tn-side">
          <li>
            <a className="tn-u" href="https://www.instagram.com/skillsync_infinity/" target="_blank" rel="noopener">
              Instagram
            </a>
          </li>
          <li>
            <a
              className="tn-u"
              href="https://www.linkedin.com/company/skillsyncinfinity/"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://www.youtube.com/@skillsyncinfinity" target="_blank" rel="noopener">
              YouTube
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://www.facebook.com/skillsyncinfinity" target="_blank" rel="noopener">
              Facebook
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://skillsyncinfinity.com/webinars" target="_blank" rel="noopener">
              Webinars
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://skillsyncinfinity.com/careers" target="_blank" rel="noopener">
              Careers
            </a>
          </li>
        </ul>
        <ul className="tn-legal">
          <li>
            <a className="tn-u" href="https://skillsyncinfinity.com/privacy" target="_blank" rel="noopener">
              Privacy Policy
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://skillsyncinfinity.com/terms" target="_blank" rel="noopener">
              Terms of Use
            </a>
          </li>
          <li>
            <a className="tn-u" role="button" tabIndex={0} data-about="">
              About
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://skillsyncinfinity.com/contact" target="_blank" rel="noopener">
              Contact
            </a>
          </li>
          <li>
            <a className="tn-u" href="https://skillsyncinfinity.com/certificates" target="_blank" rel="noopener">
              Certified Students
            </a>
          </li>
        </ul>
        <nav aria-label="Main">
          <ul className="tn-main">
            <li style={{ "--n": "0" } as CSSProperties}>
              <a className="tn-u" role="button" tabIndex={0} data-courses="">
                Courses
              </a>
            </li>
            <li style={{ "--n": "1" } as CSSProperties}>
              <a className="tn-u" href="#" data-go="services">
                Services
              </a>
            </li>
            <li style={{ "--n": "2" } as CSSProperties}>
              <a className="tn-u" href="#" data-go="sprints">
                Weekend Sprints
              </a>
            </li>
            <li style={{ "--n": "3" } as CSSProperties}>
              <a className="tn-u" href="#" data-go="agency">
                Agency
              </a>
            </li>
            <li style={{ "--n": "4" } as CSSProperties}>
              <a className="tn-u" href="#" data-go="community">
                Community
              </a>
            </li>
            <li style={{ "--n": "5" } as CSSProperties}>
              <a className="tn-u" href="#" data-go="why">
                Why SkillSync
              </a>
            </li>
            <li style={{ "--n": "6" } as CSSProperties}>
              <a className="tn-u" href="#" data-go="team">
                Team
              </a>
            </li>
            <li style={{ "--n": "7" } as CSSProperties}>
              <a className="tn-u" role="button" tabIndex={0} data-blog="">
                Blog
              </a>
            </li>
            <li style={{ "--n": "8" } as CSSProperties}>
              <a className="tn-u" role="button" tabIndex={0} data-about="">
                About us
              </a>
            </li>
          </ul>
        </nav>
      </div>{" "}
      <i className="tn-sheet tn-drop" />
    </div>
  );
}
