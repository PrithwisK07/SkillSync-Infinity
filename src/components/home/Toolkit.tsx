import type { CSSProperties } from "react";

export default function Toolkit() {
  return (
    <section className="toolkit">
      <h2>
        {"Edtech Platform "}
        <svg viewBox="0 0 32 24" aria-hidden="true">
          <path
            d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </svg>
        {" Built to Grow"}
      </h2>
      <p className="lead">
        {"Learning platform packed with "}
        <b className="pill">courses</b>
        {" & "}
        <b>live classes</b>
        {", "}
        <b>projects</b>
        {", "}
        <b className="pill">mentoring</b>
        {" and a digital marketing "}
        <b>agency</b>
      </p>
      <div className="arc" aria-hidden="true">
        <svg viewBox="-1050 -1050 2100 800">
          <path
            d="M-958.2 -256.7L-973.7 -260.9M-953.6 -273.4L-969.0 -277.8M-948.7 -290.0L-964.0 -294.7M-943.4 -306.5L-958.7 -311.5M-938.0 -323.0L-953.1 -328.2M-932.2 -339.3L-947.2 -344.8M-926.1 -355.5L-941.0 -361.2M-919.8 -371.6L-934.6 -377.6M-913.1 -387.6L-927.9 -393.9M-906.2 -403.5L-920.9 -410.0M-899.1 -419.2L-913.6 -426.0M-891.6 -434.9L-906.0 -441.9M-883.9 -450.4L-898.1 -457.6M-875.9 -465.7L-890.0 -473.2M-867.6 -480.9L-881.6 -488.7M-859.1 -496.0L-873.0 -504.0M-850.3 -510.9L-864.0 -519.2M-841.3 -525.7L-854.8 -534.2M-832.0 -540.3L-845.4 -549.0M-822.4 -554.7L-835.7 -563.7M-812.6 -569.0L-825.7 -578.2M-802.5 -583.1L-815.5 -592.5M-792.2 -597.0L-805.0 -606.6M-781.7 -610.7L-794.3 -620.6M-770.9 -624.3L-783.4 -634.4M-759.9 -637.6L-772.2 -647.9M-748.7 -650.8L-760.7 -661.3M-737.2 -663.8L-749.1 -674.5M-725.5 -676.5L-737.2 -687.5M-713.6 -689.1L-725.1 -700.2M-701.4 -701.4L-712.8 -712.8M-689.1 -713.6L-700.2 -725.1M-676.5 -725.5L-687.5 -737.2M-663.8 -737.2L-674.5 -749.1M-650.8 -748.7L-661.3 -760.7M-637.6 -759.9L-647.9 -772.2M-624.3 -770.9L-634.4 -783.4M-610.7 -781.7L-620.6 -794.3M-597.0 -792.2L-606.6 -805.0M-583.1 -802.5L-592.5 -815.5M-569.0 -812.6L-578.2 -825.7M-554.7 -822.4L-563.7 -835.7M-540.3 -832.0L-549.0 -845.4M-525.7 -841.3L-534.2 -854.8M-510.9 -850.3L-519.2 -864.0M-496.0 -859.1L-504.0 -873.0M-480.9 -867.6L-488.7 -881.6M-465.7 -875.9L-473.2 -890.0M-450.4 -883.9L-457.6 -898.1M-434.9 -891.6L-441.9 -906.0M-419.2 -899.1L-426.0 -913.6M-403.5 -906.2L-410.0 -920.9M-387.6 -913.1L-393.9 -927.9M-371.6 -919.8L-377.6 -934.6M-355.5 -926.1L-361.2 -941.0M-339.3 -932.2L-344.8 -947.2M-323.0 -938.0L-328.2 -953.1M-306.5 -943.4L-311.5 -958.7M-290.0 -948.7L-294.7 -964.0M-273.4 -953.6L-277.8 -969.0M-256.7 -958.2L-260.9 -973.7M-240.0 -962.5L-243.9 -978.1M-223.2 -966.6L-226.8 -982.2M-206.2 -970.3L-209.6 -986.0M-189.3 -973.8L-192.3 -989.5M-172.3 -976.9L-175.0 -992.7M-155.2 -979.8L-157.7 -995.6M-138.1 -982.3L-140.3 -998.2M-120.9 -984.6L-122.8 -1000.5M-103.7 -986.6L-105.4 -1002.5M-86.5 -988.2L-87.9 -1004.2M-69.2 -989.6L-70.3 -1005.5M-51.9 -990.6L-52.8 -1006.6M-34.6 -991.4L-35.2 -1007.4M-17.3 -991.8L-17.6 -1007.8M0.0 -992.0L0.0 -1008.0M17.3 -991.8L17.6 -1007.8M34.6 -991.4L35.2 -1007.4M51.9 -990.6L52.8 -1006.6M69.2 -989.6L70.3 -1005.5M86.5 -988.2L87.9 -1004.2M103.7 -986.6L105.4 -1002.5M120.9 -984.6L122.8 -1000.5M138.1 -982.3L140.3 -998.2M155.2 -979.8L157.7 -995.6M172.3 -976.9L175.0 -992.7M189.3 -973.8L192.3 -989.5M206.2 -970.3L209.6 -986.0M223.2 -966.6L226.8 -982.2M240.0 -962.5L243.9 -978.1M256.7 -958.2L260.9 -973.7M273.4 -953.6L277.8 -969.0M290.0 -948.7L294.7 -964.0M306.5 -943.4L311.5 -958.7M323.0 -938.0L328.2 -953.1M339.3 -932.2L344.8 -947.2M355.5 -926.1L361.2 -941.0M371.6 -919.8L377.6 -934.6M387.6 -913.1L393.9 -927.9M403.5 -906.2L410.0 -920.9M419.2 -899.1L426.0 -913.6M434.9 -891.6L441.9 -906.0M450.4 -883.9L457.6 -898.1M465.7 -875.9L473.2 -890.0M480.9 -867.6L488.7 -881.6M496.0 -859.1L504.0 -873.0M510.9 -850.3L519.2 -864.0M525.7 -841.3L534.2 -854.8M540.3 -832.0L549.0 -845.4M554.7 -822.4L563.7 -835.7M569.0 -812.6L578.2 -825.7M583.1 -802.5L592.5 -815.5M597.0 -792.2L606.6 -805.0M610.7 -781.7L620.6 -794.3M624.3 -770.9L634.4 -783.4M637.6 -759.9L647.9 -772.2M650.8 -748.7L661.3 -760.7M663.8 -737.2L674.5 -749.1M676.5 -725.5L687.5 -737.2M689.1 -713.6L700.2 -725.1M701.4 -701.4L712.8 -712.8M713.6 -689.1L725.1 -700.2M725.5 -676.5L737.2 -687.5M737.2 -663.8L749.1 -674.5M748.7 -650.8L760.7 -661.3M759.9 -637.6L772.2 -647.9M770.9 -624.3L783.4 -634.4M781.7 -610.7L794.3 -620.6M792.2 -597.0L805.0 -606.6M802.5 -583.1L815.5 -592.5M812.6 -569.0L825.7 -578.2M822.4 -554.7L835.7 -563.7M832.0 -540.3L845.4 -549.0M841.3 -525.7L854.8 -534.2M850.3 -510.9L864.0 -519.2M859.1 -496.0L873.0 -504.0M867.6 -480.9L881.6 -488.7M875.9 -465.7L890.0 -473.2M883.9 -450.4L898.1 -457.6M891.6 -434.9L906.0 -441.9M899.1 -419.2L913.6 -426.0M906.2 -403.5L920.9 -410.0M913.1 -387.6L927.9 -393.9M919.8 -371.6L934.6 -377.6M926.1 -355.5L941.0 -361.2M932.2 -339.3L947.2 -344.8M938.0 -323.0L953.1 -328.2M943.4 -306.5L958.7 -311.5M948.7 -290.0L964.0 -294.7M953.6 -273.4L969.0 -277.8M958.2 -256.7L973.7 -260.9"
            stroke="#cfcfcf"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <div className="wheel" aria-hidden="true">
        <div className="card" style={{ "--a": "0deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#2e352e" opacity="1" />
            <rect x="22" y="22" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="81" cy="56" r="18" fill="#d9a27e" />
            <path d="M51 106c4-34 56-34 60 0Z" fill="#d9a27e" opacity=".75" />
            <rect x="150" y="22" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="209" cy="56" r="18" fill="#9bb836" />
            <path d="M179 106c4-34 56-34 60 0Z" fill="#9bb836" opacity=".75" />
            <rect x="22" y="116" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="81" cy="150" r="18" fill="#7d9fc4" />
            <path d="M51 200c4-34 56-34 60 0Z" fill="#7d9fc4" opacity=".75" />
            <rect x="150" y="116" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="209" cy="150" r="18" fill="#c4887d" />
            <path d="M179 200c4-34 56-34 60 0Z" fill="#c4887d" opacity=".75" />
            <rect x="284" y="22" width="94" height="178" rx="6" fill="#f1f2ec" opacity="1" />
            <rect x="294" y="36" width="50" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="61" width="67" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="86" width="56" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="111" width="73" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="136" width="62" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="161" width="51" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <circle cx="40" cy="212" r="5" fill="#ff6b5b" />
            <text
              x="52"
              y="216"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="600"
              fill="#f1f2ec"
              textAnchor="start"
            >
              LIVE CLASS
            </text>
          </svg>
          <span>Live Classroom</span>
        </div>
        <div className="card" style={{ "--a": "20deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#ebe5da" opacity="1" />
            <text
              x="26"
              y="40"
              fontFamily="UM Sans,sans-serif"
              fontSize="18"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Your learning path
            </text>
            <text
              x="26"
              y="70"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Foundations
            </text>
            <rect x="26" y="76" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="76" width="250" height="11" rx="5" fill="#3d7a0a" opacity="1" />
            <text
              x="26"
              y="110"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Projects
            </text>
            <rect x="26" y="116" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="116" width="180" height="11" rx="5" fill="#9bb836" opacity="1" />
            <text
              x="26"
              y="150"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Portfolio
            </text>
            <rect x="26" y="156" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="156" width="120" height="11" rx="5" fill="#e0a03a" opacity="1" />
            <text
              x="26"
              y="190"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Interview prep
            </text>
            <rect x="26" y="196" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="196" width="60" height="11" rx="5" fill="#c7684b" opacity="1" />
          </svg>
          <span>Learning Paths</span>
        </div>
        <div className="card" style={{ "--a": "40deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#a9b598" opacity="1" />
            <rect x="30" y="22" width="340" height="34" rx="17" fill="#fff" opacity="1" />
            <circle cx="50" cy="39" r="7" fill="#3d7a0a" />
            <text
              x="66"
              y="44"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="500"
              fill="#555"
              textAnchor="start"
            >
              your brand near me
            </text>
            <rect x="30" y="72" width="340" height="134" rx="10" fill="#f6f7f1" opacity="1" />
            <path
              d="M48 186C90 182 108 160 140 166S196 128 232 134 300 90 352 92V192H48Z"
              fill="#9bb836"
              opacity=".3"
            />
            <path
              d="M48 186C90 182 108 160 140 166S196 128 232 134 300 90 352 92"
              fill="none"
              stroke="#3d7a0a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="352" cy="92" r="7" fill="#3d7a0a" />
            <text
              x="48"
              y="96"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Search growth
            </text>
          </svg>
          <span>SEO Studio</span>
        </div>
        <div className="card" style={{ "--a": "60deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#f1f2ec" opacity="1" />
            <text
              x="24"
              y="34"
              fontFamily="UM Sans,sans-serif"
              fontSize="16"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Content calendar
            </text>
            <rect x="24" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="56" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="29" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="56" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="131" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="56" width="35" height="24" rx="3" fill="#c7684b" opacity="1" />
            <rect x="182" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="56" width="35" height="24" rx="3" fill="#e0a03a" opacity="1" />
            <rect x="335" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="24" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="112" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="29" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="112" width="35" height="24" rx="3" fill="#3d7a0a" opacity="1" />
            <rect x="131" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="112" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="182" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="112" width="35" height="24" rx="3" fill="#c7684b" opacity="1" />
            <rect x="335" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="24" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="168" width="35" height="24" rx="3" fill="#3d7a0a" opacity="1" />
            <rect x="29" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="168" width="35" height="24" rx="3" fill="#e0a03a" opacity="1" />
            <rect x="131" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="168" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="182" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="168" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="335" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
          </svg>
          <span>Social Media Planner</span>
        </div>
        <div className="card" style={{ "--a": "80deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#0e1602" opacity="1" />
            <path
              transform="translate(104 22) scale(6)"
              d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
              fill="none"
              stroke="#a5f524"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <text
              x="200"
              y="182"
              fontFamily="UM Sans,sans-serif"
              fontSize="30"
              fontWeight="600"
              fill="#f6f7f1"
              textAnchor="middle"
            >
              Campaigns that click
            </text>
            <text
              x="200"
              y="204"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#9bb836"
              textAnchor="middle"
            >
              SEARCH · SOCIAL · VIDEO
            </text>
          </svg>
          <span>Ad Campaign Lab</span>
        </div>
        <div className="card" style={{ "--a": "100deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#d8d4c8" opacity="1" />
            <rect x="54" y="20" width="292" height="186" rx="4" fill="#fffdf6" opacity="1" />
            <rect x="64" y="30" width="272" height="166" fill="none" stroke="#9bb836" strokeWidth="2" />
            <text
              x="200"
              y="66"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="600"
              fill="#3d7a0a"
              textAnchor="middle"
            >
              CERTIFICATE OF COMPLETION
            </text>
            <text
              x="200"
              y="112"
              fontFamily="UM Script,sans-serif"
              fontSize="34"
              fontWeight="500"
              fill="#1f1e1d"
              textAnchor="middle"
            >
              Your Name
            </text>
            <rect x="120" y="124" width="160" height="2" rx="0" fill="#c9c5b8" opacity="1" />
            <rect x="140" y="140" width="120" height="6" rx="3" fill="#ddd9cc" opacity="1" />
            <circle cx="200" cy="172" r="15" fill="#e0a03a" />
            <circle cx="200" cy="172" r="8" fill="#f4c568" />
          </svg>
          <span>Certificates</span>
        </div>
        <div className="card" style={{ "--a": "120deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#2e352e" opacity="1" />
            <rect x="22" y="22" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="81" cy="56" r="18" fill="#d9a27e" />
            <path d="M51 106c4-34 56-34 60 0Z" fill="#d9a27e" opacity=".75" />
            <rect x="150" y="22" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="209" cy="56" r="18" fill="#9bb836" />
            <path d="M179 106c4-34 56-34 60 0Z" fill="#9bb836" opacity=".75" />
            <rect x="22" y="116" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="81" cy="150" r="18" fill="#7d9fc4" />
            <path d="M51 200c4-34 56-34 60 0Z" fill="#7d9fc4" opacity=".75" />
            <rect x="150" y="116" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="209" cy="150" r="18" fill="#c4887d" />
            <path d="M179 200c4-34 56-34 60 0Z" fill="#c4887d" opacity=".75" />
            <rect x="284" y="22" width="94" height="178" rx="6" fill="#f1f2ec" opacity="1" />
            <rect x="294" y="36" width="50" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="61" width="67" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="86" width="56" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="111" width="73" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="136" width="62" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="161" width="51" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <circle cx="40" cy="212" r="5" fill="#ff6b5b" />
            <text
              x="52"
              y="216"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="600"
              fill="#f1f2ec"
              textAnchor="start"
            >
              LIVE CLASS
            </text>
          </svg>
          <span>Live Classroom</span>
        </div>
        <div className="card" style={{ "--a": "140deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#ebe5da" opacity="1" />
            <text
              x="26"
              y="40"
              fontFamily="UM Sans,sans-serif"
              fontSize="18"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Your learning path
            </text>
            <text
              x="26"
              y="70"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Foundations
            </text>
            <rect x="26" y="76" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="76" width="250" height="11" rx="5" fill="#3d7a0a" opacity="1" />
            <text
              x="26"
              y="110"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Projects
            </text>
            <rect x="26" y="116" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="116" width="180" height="11" rx="5" fill="#9bb836" opacity="1" />
            <text
              x="26"
              y="150"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Portfolio
            </text>
            <rect x="26" y="156" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="156" width="120" height="11" rx="5" fill="#e0a03a" opacity="1" />
            <text
              x="26"
              y="190"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Interview prep
            </text>
            <rect x="26" y="196" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="196" width="60" height="11" rx="5" fill="#c7684b" opacity="1" />
          </svg>
          <span>Learning Paths</span>
        </div>
        <div className="card" style={{ "--a": "160deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#a9b598" opacity="1" />
            <rect x="30" y="22" width="340" height="34" rx="17" fill="#fff" opacity="1" />
            <circle cx="50" cy="39" r="7" fill="#3d7a0a" />
            <text
              x="66"
              y="44"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="500"
              fill="#555"
              textAnchor="start"
            >
              your brand near me
            </text>
            <rect x="30" y="72" width="340" height="134" rx="10" fill="#f6f7f1" opacity="1" />
            <path
              d="M48 186C90 182 108 160 140 166S196 128 232 134 300 90 352 92V192H48Z"
              fill="#9bb836"
              opacity=".3"
            />
            <path
              d="M48 186C90 182 108 160 140 166S196 128 232 134 300 90 352 92"
              fill="none"
              stroke="#3d7a0a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="352" cy="92" r="7" fill="#3d7a0a" />
            <text
              x="48"
              y="96"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Search growth
            </text>
          </svg>
          <span>SEO Studio</span>
        </div>
        <div className="card" style={{ "--a": "180deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#f1f2ec" opacity="1" />
            <text
              x="24"
              y="34"
              fontFamily="UM Sans,sans-serif"
              fontSize="16"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Content calendar
            </text>
            <rect x="24" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="56" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="29" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="56" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="131" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="56" width="35" height="24" rx="3" fill="#c7684b" opacity="1" />
            <rect x="182" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="56" width="35" height="24" rx="3" fill="#e0a03a" opacity="1" />
            <rect x="335" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="24" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="112" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="29" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="112" width="35" height="24" rx="3" fill="#3d7a0a" opacity="1" />
            <rect x="131" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="112" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="182" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="112" width="35" height="24" rx="3" fill="#c7684b" opacity="1" />
            <rect x="335" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="24" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="168" width="35" height="24" rx="3" fill="#3d7a0a" opacity="1" />
            <rect x="29" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="168" width="35" height="24" rx="3" fill="#e0a03a" opacity="1" />
            <rect x="131" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="168" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="182" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="168" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="335" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
          </svg>
          <span>Social Media Planner</span>
        </div>
        <div className="card" style={{ "--a": "200deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#0e1602" opacity="1" />
            <path
              transform="translate(104 22) scale(6)"
              d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
              fill="none"
              stroke="#a5f524"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <text
              x="200"
              y="182"
              fontFamily="UM Sans,sans-serif"
              fontSize="30"
              fontWeight="600"
              fill="#f6f7f1"
              textAnchor="middle"
            >
              Campaigns that click
            </text>
            <text
              x="200"
              y="204"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#9bb836"
              textAnchor="middle"
            >
              SEARCH · SOCIAL · VIDEO
            </text>
          </svg>
          <span>Ad Campaign Lab</span>
        </div>
        <div className="card" style={{ "--a": "220deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#d8d4c8" opacity="1" />
            <rect x="54" y="20" width="292" height="186" rx="4" fill="#fffdf6" opacity="1" />
            <rect x="64" y="30" width="272" height="166" fill="none" stroke="#9bb836" strokeWidth="2" />
            <text
              x="200"
              y="66"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="600"
              fill="#3d7a0a"
              textAnchor="middle"
            >
              CERTIFICATE OF COMPLETION
            </text>
            <text
              x="200"
              y="112"
              fontFamily="UM Script,sans-serif"
              fontSize="34"
              fontWeight="500"
              fill="#1f1e1d"
              textAnchor="middle"
            >
              Your Name
            </text>
            <rect x="120" y="124" width="160" height="2" rx="0" fill="#c9c5b8" opacity="1" />
            <rect x="140" y="140" width="120" height="6" rx="3" fill="#ddd9cc" opacity="1" />
            <circle cx="200" cy="172" r="15" fill="#e0a03a" />
            <circle cx="200" cy="172" r="8" fill="#f4c568" />
          </svg>
          <span>Certificates</span>
        </div>
        <div className="card" style={{ "--a": "240deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#2e352e" opacity="1" />
            <rect x="22" y="22" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="81" cy="56" r="18" fill="#d9a27e" />
            <path d="M51 106c4-34 56-34 60 0Z" fill="#d9a27e" opacity=".75" />
            <rect x="150" y="22" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="209" cy="56" r="18" fill="#9bb836" />
            <path d="M179 106c4-34 56-34 60 0Z" fill="#9bb836" opacity=".75" />
            <rect x="22" y="116" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="81" cy="150" r="18" fill="#7d9fc4" />
            <path d="M51 200c4-34 56-34 60 0Z" fill="#7d9fc4" opacity=".75" />
            <rect x="150" y="116" width="118" height="84" rx="6" fill="#414b41" opacity="1" />
            <circle cx="209" cy="150" r="18" fill="#c4887d" />
            <path d="M179 200c4-34 56-34 60 0Z" fill="#c4887d" opacity=".75" />
            <rect x="284" y="22" width="94" height="178" rx="6" fill="#f1f2ec" opacity="1" />
            <rect x="294" y="36" width="50" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="61" width="67" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="86" width="56" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="111" width="73" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="136" width="62" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <rect x="294" y="161" width="51" height="9" rx="4" fill="#c3c8ba" opacity="1" />
            <circle cx="40" cy="212" r="5" fill="#ff6b5b" />
            <text
              x="52"
              y="216"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="600"
              fill="#f1f2ec"
              textAnchor="start"
            >
              LIVE CLASS
            </text>
          </svg>
          <span>Live Classroom</span>
        </div>
        <div className="card" style={{ "--a": "260deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#ebe5da" opacity="1" />
            <text
              x="26"
              y="40"
              fontFamily="UM Sans,sans-serif"
              fontSize="18"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Your learning path
            </text>
            <text
              x="26"
              y="70"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Foundations
            </text>
            <rect x="26" y="76" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="76" width="250" height="11" rx="5" fill="#3d7a0a" opacity="1" />
            <text
              x="26"
              y="110"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Projects
            </text>
            <rect x="26" y="116" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="116" width="180" height="11" rx="5" fill="#9bb836" opacity="1" />
            <text
              x="26"
              y="150"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Portfolio
            </text>
            <rect x="26" y="156" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="156" width="120" height="11" rx="5" fill="#e0a03a" opacity="1" />
            <text
              x="26"
              y="190"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#5b574f"
              textAnchor="start"
            >
              Interview prep
            </text>
            <rect x="26" y="196" width="348" height="11" rx="5" fill="#d6cfc1" opacity="1" />
            <rect x="26" y="196" width="60" height="11" rx="5" fill="#c7684b" opacity="1" />
          </svg>
          <span>Learning Paths</span>
        </div>
        <div className="card" style={{ "--a": "280deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#a9b598" opacity="1" />
            <rect x="30" y="22" width="340" height="34" rx="17" fill="#fff" opacity="1" />
            <circle cx="50" cy="39" r="7" fill="#3d7a0a" />
            <text
              x="66"
              y="44"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="500"
              fill="#555"
              textAnchor="start"
            >
              your brand near me
            </text>
            <rect x="30" y="72" width="340" height="134" rx="10" fill="#f6f7f1" opacity="1" />
            <path
              d="M48 186C90 182 108 160 140 166S196 128 232 134 300 90 352 92V192H48Z"
              fill="#9bb836"
              opacity=".3"
            />
            <path
              d="M48 186C90 182 108 160 140 166S196 128 232 134 300 90 352 92"
              fill="none"
              stroke="#3d7a0a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="352" cy="92" r="7" fill="#3d7a0a" />
            <text
              x="48"
              y="96"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Search growth
            </text>
          </svg>
          <span>SEO Studio</span>
        </div>
        <div className="card" style={{ "--a": "300deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#f1f2ec" opacity="1" />
            <text
              x="24"
              y="34"
              fontFamily="UM Sans,sans-serif"
              fontSize="16"
              fontWeight="600"
              fill="#1f1e1d"
              textAnchor="start"
            >
              Content calendar
            </text>
            <rect x="24" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="56" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="29" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="56" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="131" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="56" width="35" height="24" rx="3" fill="#c7684b" opacity="1" />
            <rect x="182" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="50" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="56" width="35" height="24" rx="3" fill="#e0a03a" opacity="1" />
            <rect x="335" y="86" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="24" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="112" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="29" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="112" width="35" height="24" rx="3" fill="#3d7a0a" opacity="1" />
            <rect x="131" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="112" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="182" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="106" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="112" width="35" height="24" rx="3" fill="#c7684b" opacity="1" />
            <rect x="335" y="142" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="24" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="29" y="168" width="35" height="24" rx="3" fill="#3d7a0a" opacity="1" />
            <rect x="29" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="75" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="126" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="131" y="168" width="35" height="24" rx="3" fill="#e0a03a" opacity="1" />
            <rect x="131" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="177" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="182" y="168" width="35" height="24" rx="3" fill="#7d9fc4" opacity="1" />
            <rect x="182" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
            <rect x="228" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="279" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="330" y="162" width="45" height="50" rx="5" fill="#e1e3da" opacity="1" />
            <rect x="335" y="168" width="35" height="24" rx="3" fill="#9bb836" opacity="1" />
            <rect x="335" y="198" width="24" height="5" rx="2" fill="#aab09c" opacity="1" />
          </svg>
          <span>Social Media Planner</span>
        </div>
        <div className="card" style={{ "--a": "320deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#0e1602" opacity="1" />
            <path
              transform="translate(104 22) scale(6)"
              d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
              fill="none"
              stroke="#a5f524"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <text
              x="200"
              y="182"
              fontFamily="UM Sans,sans-serif"
              fontSize="30"
              fontWeight="600"
              fill="#f6f7f1"
              textAnchor="middle"
            >
              Campaigns that click
            </text>
            <text
              x="200"
              y="204"
              fontFamily="UM Sans,sans-serif"
              fontSize="11"
              fontWeight="500"
              fill="#9bb836"
              textAnchor="middle"
            >
              SEARCH · SOCIAL · VIDEO
            </text>
          </svg>
          <span>Ad Campaign Lab</span>
        </div>
        <div className="card" style={{ "--a": "340deg" } as CSSProperties}>
          <svg viewBox="0 0 400 226">
            <rect x="0" y="0" width="400" height="226" rx="0" fill="#d8d4c8" opacity="1" />
            <rect x="54" y="20" width="292" height="186" rx="4" fill="#fffdf6" opacity="1" />
            <rect x="64" y="30" width="272" height="166" fill="none" stroke="#9bb836" strokeWidth="2" />
            <text
              x="200"
              y="66"
              fontFamily="UM Sans,sans-serif"
              fontSize="13"
              fontWeight="600"
              fill="#3d7a0a"
              textAnchor="middle"
            >
              CERTIFICATE OF COMPLETION
            </text>
            <text
              x="200"
              y="112"
              fontFamily="UM Script,sans-serif"
              fontSize="34"
              fontWeight="500"
              fill="#1f1e1d"
              textAnchor="middle"
            >
              Your Name
            </text>
            <rect x="120" y="124" width="160" height="2" rx="0" fill="#c9c5b8" opacity="1" />
            <rect x="140" y="140" width="120" height="6" rx="3" fill="#ddd9cc" opacity="1" />
            <circle cx="200" cy="172" r="15" fill="#e0a03a" />
            <circle cx="200" cy="172" r="8" fill="#f4c568" />
          </svg>
          <span>Certificates</span>
        </div>
      </div>
    </section>
  );
}
