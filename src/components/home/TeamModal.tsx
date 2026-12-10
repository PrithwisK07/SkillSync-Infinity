export default function TeamModal() {
  return (
    <div className="tp" id="tmModal" hidden>
      <div className="tp-shade" data-close="" />
      <div className="tp-box" role="dialog" aria-modal="true" aria-labelledby="tpName">
        <button type="button" className="tp-x" data-close="">
          Close
        </button>{" "}
        <div className="tp-pic">
          <canvas id="tpPic" role="img" />
        </div>
        <div className="tp-info">
          <p className="tp-role" id="tpRole" />
          <h2 id="tpName" />
          <p className="tp-bio" id="tpBio" />
          <p className="tp-follow" id="tpFollow" />
          <div className="tp-social" id="tpSocial">
            <a
              href="https://www.instagram.com/skillsync_infinity/"
              target="_blank"
              rel="noopener"
              aria-label="SkillSync Infinity on Instagram"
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
              aria-label="SkillSync Infinity on LinkedIn"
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
              aria-label="SkillSync Infinity on YouTube"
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
              aria-label="SkillSync Infinity on Facebook"
              title="Facebook"
            >
              <svg viewBox="0 0 292 512" aria-hidden="true">
                <path d="M66 299.02453987730064V512.0245398773006V299.02453987730064V512.0245398773006H182V299.02453987730064H269L287 201.02453987730064H182V167.02453987730064Q182 129.02453987730064 199 112.02453987730064Q216 95.02453987730064 255 95.02453987730064Q280 95.02453987730064 292 97.02453987730064V8.02453987730064Q280 5.02453987730064 259 2.02453987730064Q238 0.02453987730064 222 0.02453987730064Q64 -1.97546012269936 66 159.02453987730064V202.02453987730064H0V299.02453987730064H66Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
