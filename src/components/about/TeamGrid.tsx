export default function TeamGrid() {
  return (
    <>
      <div className="team" id="team" role="list">
        <figure className="tm on" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-rashmi-raj.webp"
            alt="Rashmi Raj, Founder of SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Rashmi Raj</b>
            <span>Founder</span>
          </figcaption>
        </figure>
        <figure className="tm" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-abhishek-prakash.webp"
            alt="Abhishek Prakash, Chief Executive Officer of SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Abhishek Prakash</b>
            <span>Chief Executive Officer</span>
          </figcaption>
        </figure>
        <figure className="tm" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-abhay-prakash.webp"
            alt="Abhay Prakash, Chief Operating Officer of SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Abhay Prakash</b>
            <span>Chief Operating Officer</span>
          </figcaption>
        </figure>
        <figure className="tm" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-ananya-mayekar.webp"
            alt="Ananya Mayekar, Chief Marketing Officer of SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Ananya Mayekar</b>
            <span>Chief Marketing Officer</span>
          </figcaption>
        </figure>
        <figure className="tm" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-arvind-kumar.webp"
            alt="Arvind Kumar, Chief Human Resources Officer of SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Arvind Kumar</b>
            <span>Chief Human Resources Officer</span>
          </figcaption>
        </figure>
        <figure className="tm" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-alok-prakash.webp"
            alt="Alok Prakash, Sales Head at SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Alok Prakash</b>
            <span>Sales Head</span>
          </figcaption>
        </figure>
        <figure className="tm" role="listitem" tabIndex={0}>
          <img
            src="/about-images/team-prithwis-karmakar.webp"
            alt="Prithwis Karmakar, Tech Lead at SkillSync Infinity"
            width="520"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <b>Prithwis Karmakar</b>
            <span>Tech Lead</span>
          </figcaption>
        </figure>
      </div>
      <p className="join rv">
        {"Want to join us? "}
        <a href="https://skillsyncinfinity.com/careers" target="_blank" rel="noopener">
          See open internships
        </a>
      </p>
    </>
  );
}
