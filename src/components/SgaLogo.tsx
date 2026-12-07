import { courseConfig } from '../config/courseConfig';

interface SgaLogoProps {
  /** 'header' renders 40px mobile / 56px desktop; 'footer' renders inside a crisp white card for dark backgrounds; 'compact' renders 36px */
  placement?: 'header' | 'footer' | 'compact';
}

/**
 * Renders the exact original uploaded SGA Architect Solutions logo without
 * altering its shape, colours, or proportions (object-contain on clean white).
 */
export function SgaLogo({ placement = 'header' }: SgaLogoProps) {
  if (placement === 'footer') {
    return (
      <span className="inline-flex items-center justify-center bg-white rounded-md px-2.5 py-1.5 shrink-0">
        <img
          src={courseConfig.brand.logoUrl}
          alt="SGA Architect Solutions Logo"
          referrerPolicy="no-referrer"
          className="h-10 md:h-[52px] w-auto object-contain block"
        />
      </span>
    );
  }

  if (placement === 'compact') {
    return (
      <span className="inline-flex items-center justify-center bg-white rounded px-1.5 py-1 shrink-0">
        <img
          src={courseConfig.brand.logoUrl}
          alt="SGA Architect Solutions Logo"
          referrerPolicy="no-referrer"
          className="h-9 w-auto object-contain block"
        />
      </span>
    );
  }

  return (
    <img
      src={courseConfig.brand.logoUrl}
      alt="SGA Architect Solutions Logo"
      referrerPolicy="no-referrer"
      className="h-10 md:h-[56px] w-auto object-contain shrink-0 block bg-white"
    />
  );
}

interface CadVectorPlateProps {
  type: 'commercial-plan' | 'furniture-layout' | 'architectural-drafting';
  className?: string;
}

/**
 * High-precision orthographic AutoCAD drafting plates rendered as crisp vector SVGs
 * for secondary training slots (Commercial Floor Plans, Furniture Layouts, Architectural Drafting).
 */
export function CadVectorPlate({ type, className = '' }: CadVectorPlateProps) {
  if (type === 'commercial-plan') {
    return (
      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Commercial Floor Plan AutoCAD Sample Training Illustration"
      >
        <rect width="640" height="480" fill="#053821" />
        {/* Architectural coordinate grid */}
        <g stroke="#D4A017" strokeOpacity="0.14" strokeWidth="0.75">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="24" x2={x} y2="456" />
          ))}
          {[60, 120, 180, 240, 300, 360, 420].map((y) => (
            <line key={`hy-${y}`} x1="24" y1={y} x2="616" y2={y} />
          ))}
        </g>

        {/* Drawing border & title block */}
        <rect x="24" y="24" width="592" height="432" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
        <rect x="424" y="398" width="192" height="58" fill="#042C19" stroke="#D4A017" strokeWidth="1" />
        <text x="436" y="420" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
          COMMERCIAL OFFICE LAYOUT
        </text>
        <text x="436" y="438" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          SHEET TRN-A102 · SCALE 1:100
        </text>

        {/* Outer structural walls */}
        <rect x="80" y="76" width="480" height="296" stroke="#FFFFFF" strokeWidth="4.5" />
        <rect x="85" y="81" width="470" height="286" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />

        {/* Structural RCC columns */}
        {[
          [80, 76], [240, 76], [400, 76], [546, 76],
          [80, 218], [240, 218], [400, 218], [546, 218],
          [80, 358], [240, 358], [400, 358], [546, 358],
        ].map(([cx, cy], idx) => (
          <rect key={idx} x={cx} y={cy} width="14" height="14" fill="#D4A017" />
        ))}

        {/* Interior partition walls */}
        <line x1="247" y1="81" x2="247" y2="218" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="407" y1="81" x2="407" y2="218" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="85" y1="225" x2="355" y2="225" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="420" y1="225" x2="555" y2="225" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Conference Room Table */}
        <rect x="118" y="114" width="96" height="62" rx="8" stroke="#D4A017" strokeWidth="1.5" />
        {[130, 158, 186].map((cx) => (
          <g key={`conf-${cx}`}>
            <rect x={cx} y="98" width="16" height="10" rx="2" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
            <rect x={cx} y="182" width="16" height="10" rx="2" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
          </g>
        ))}

        {/* Director Cabin */}
        <rect x="282" y="108" width="84" height="32" stroke="#D4A017" strokeWidth="1.5" />
        <circle cx="324" cy="156" r="10" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.1" />

        {/* Reception Desk + Lobby */}
        <path d="M446 112 H526 V158 H478 V136 H446 Z" stroke="#D4A017" strokeWidth="1.5" />

        {/* Open Workstation Bays */}
        {[114, 198, 282].map((wx) => (
          <g key={`bay-${wx}`}>
            <rect x={wx} y="264" width="60" height="24" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" />
            <rect x={wx} y="294" width="60" height="24" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" />
            <circle cx={wx + 30} cy="252" r="7" stroke="#D4A017" strokeWidth="1" />
            <circle cx={wx + 30} cy="330" r="7" stroke="#D4A017" strokeWidth="1" />
          </g>
        ))}

        {/* Door swing arcs */}
        <path d="M355 225 A36 36 0 0 1 391 261" stroke="#D4A017" strokeDasharray="3 3" strokeWidth="1.2" />
        <line x1="355" y1="225" x2="355" y2="261" stroke="#FFFFFF" strokeWidth="1.4" />

        {/* Dimension lines */}
        <line x1="80" y1="54" x2="560" y2="54" stroke="#D4A017" strokeWidth="1" />
        {[80, 247, 407, 560].map((dx) => (
          <line key={`dim-${dx}`} x1={dx} y1="48" x2={dx} y2="60" stroke="#D4A017" strokeWidth="1.2" />
        ))}
        <text x="163" y="48" textAnchor="middle" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          4800 mm
        </text>
        <text x="327" y="48" textAnchor="middle" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          4600 mm
        </text>
        <text x="483" y="48" textAnchor="middle" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          4400 mm
        </text>

        {/* Room labels */}
        <text x="166" y="149" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" opacity="0.9">
          CONFERENCE
        </text>
        <text x="324" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" opacity="0.9">
          STUDIO CABIN
        </text>
        <text x="486" y="196" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" opacity="0.9">
          RECEPTION
        </text>
        <text x="228" y="354" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9" opacity="0.9">
          CAD WORKSTATION ZONE
        </text>
      </svg>
    );
  }

  if (type === 'furniture-layout') {
    return (
      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Furniture Layout Space Planning AutoCAD Sample Training Illustration"
      >
        <rect width="640" height="480" fill="#F8F6EF" />
        {/* Faint drafting grid */}
        <g stroke="#064629" strokeOpacity="0.08" strokeWidth="0.75">
          {[64, 128, 192, 256, 320, 384, 448, 512, 576].map((x) => (
            <line key={`fx-${x}`} x1={x} y1="20" x2={x} y2="460" />
          ))}
          {[60, 120, 180, 240, 300, 360, 420].map((y) => (
            <line key={`fy-${y}`} x1="20" y1={y} x2="620" y2={y} />
          ))}
        </g>

        <rect x="24" y="24" width="592" height="432" stroke="#064629" strokeWidth="1.2" strokeOpacity="0.4" />

        {/* Room envelope */}
        <rect x="74" y="72" width="492" height="304" stroke="#064629" strokeWidth="5" />
        <rect x="81" y="79" width="478" height="290" stroke="#064629" strokeWidth="1" strokeOpacity="0.5" />

        {/* Living Area Sectional Sofa */}
        <path
          d="M112 114 H274 V162 H160 V274 H112 Z"
          fill="#EFEADD"
          stroke="#064629"
          strokeWidth="1.8"
        />
        <line x1="160" y1="114" x2="160" y2="162" stroke="#064629" strokeWidth="1" />
        <line x1="216" y1="114" x2="216" y2="162" stroke="#064629" strokeWidth="1" />
        <line x1="112" y1="218" x2="160" y2="218" stroke="#064629" strokeWidth="1" />

        {/* Center Coffee Table + Rug */}
        <rect x="176" y="176" width="122" height="114" stroke="#9A7209" strokeDasharray="5 4" strokeWidth="1.2" />
        <rect x="196" y="198" width="82" height="58" rx="4" fill="#FFFFFF" stroke="#064629" strokeWidth="1.6" />

        {/* TV Console Wall Unit */}
        <rect x="122" y="334" width="176" height="24" fill="#064629" fillOpacity="0.1" stroke="#064629" strokeWidth="1.5" />

        {/* Dining Table (6-Seater) */}
        <rect x="384" y="132" width="132" height="74" rx="6" fill="#FFFFFF" stroke="#064629" strokeWidth="1.8" />
        {[404, 444, 484].map((cx) => (
          <g key={`chair-${cx}`}>
            <rect x={cx} y="110" width="22" height="14" rx="3" stroke="#9A7209" strokeWidth="1.3" />
            <rect x={cx} y="214" width="22" height="14" rx="3" stroke="#9A7209" strokeWidth="1.3" />
          </g>
        ))}

        {/* Credenza & Circulation Clearances */}
        <rect x="404" y="286" width="112" height="30" fill="#EFEADD" stroke="#064629" strokeWidth="1.4" />
        <line x1="298" y1="226" x2="384" y2="226" stroke="#9A7209" strokeWidth="1.2" />
        <line x1="298" y1="220" x2="298" y2="232" stroke="#9A7209" strokeWidth="1.2" />
        <line x1="384" y1="220" x2="384" y2="232" stroke="#9A7209" strokeWidth="1.2" />
        <text x="341" y="219" textAnchor="middle" fill="#8C6607" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
          1100 mm
        </text>

        {/* Exterior Dimensions */}
        <line x1="74" y1="50" x2="566" y2="50" stroke="#064629" strokeWidth="1.1" />
        <line x1="74" y1="44" x2="74" y2="56" stroke="#064629" strokeWidth="1.2" />
        <line x1="566" y1="44" x2="566" y2="56" stroke="#064629" strokeWidth="1.2" />
        <text x="320" y="44" textAnchor="middle" fill="#064629" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
          LIVING &amp; DINING FURNITURE PLAN — 7200 mm × 4600 mm
        </text>

        {/* Bottom Title Block */}
        <rect x="386" y="398" width="230" height="58" fill="#064629" />
        <text x="400" y="421" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
          FURNITURE &amp; CLEARANCE PLAN
        </text>
        <text x="400" y="439" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          SHEET TRN-I101 · SCALE 1:50
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full object-cover ${className}`}
      role="img"
      aria-label="Architectural Basics and CAD Drafting Standards Sample Training Illustration"
    >
      <rect width="640" height="480" fill="#111111" />
      <g stroke="#D4A017" strokeOpacity="0.11" strokeWidth="0.75">
        {[64, 128, 192, 256, 320, 384, 448, 512, 576].map((x) => (
          <line key={`ax-${x}`} x1={x} y1="24" x2={x} y2="456" />
        ))}
        {[60, 120, 180, 240, 300, 360, 420].map((y) => (
          <line key={`ay-${y}`} x1="24" y1={y} x2="616" y2={y} />
        ))}
      </g>

      <rect x="24" y="24" width="592" height="432" stroke="#D4A017" strokeOpacity="0.55" strokeWidth="1.2" />

      {/* Left panel: Wall Section & Layer Lineweights */}
      <text x="52" y="64" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        01. CAD LAYER &amp; LINEWEIGHT STANDARDS
      </text>
      {[
        { y: 92, label: 'A-WALL-EXTR', weight: '0.50 mm', w: 3.5, color: '#FFFFFF' },
        { y: 126, label: 'A-WALL-INTR', weight: '0.35 mm', w: 2.3, color: '#E5E0D4' },
        { y: 160, label: 'A-DOOR-SWNG', weight: '0.18 mm', w: 1.2, color: '#D4A017' },
        { y: 194, label: 'A-DIMS-ANNO', weight: '0.15 mm', w: 1.0, color: '#4ADE80' },
        { y: 228, label: 'S-GRID-AXIS', weight: '0.13 mm', w: 1.0, color: '#D4A017', dash: '6 4' },
      ].map((layer) => (
        <g key={layer.label}>
          <text x="52" y={layer.y + 4} fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            {layer.label}
          </text>
          <line
            x1="158"
            y1={layer.y}
            x2="288"
            y2={layer.y}
            stroke={layer.color}
            strokeWidth={layer.w}
            strokeDasharray={layer.dash}
          />
          <text x="300" y={layer.y + 4} fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            {layer.weight}
          </text>
        </g>
      ))}

      {/* Right panel: Orthographic Staircase & Datum Detail */}
      <text x="378" y="64" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        02. ARCHITECTURAL DETAILING
      </text>
      <rect x="378" y="84" width="206" height="162" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
      {/* Staircase risers */}
      <path
        d="M398 224 H424 V204 H450 V184 H476 V164 H502 V144 H528 V124 H562"
        stroke="#FFFFFF"
        strokeWidth="2.2"
      />
      <line x1="398" y1="224" x2="528" y2="124" stroke="#D4A017" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="480" y="206" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        TREAD 300 / RISER 150
      </text>

      {/* Bottom panel: Structural Grid Bubbles & Plotting Scale */}
      <line x1="52" y1="306" x2="584" y2="306" stroke="#FFFFFF" strokeOpacity="0.35" strokeDasharray="8 4" strokeWidth="1" />
      {[100, 240, 380, 520].map((gx, i) => (
        <g key={gx}>
          <circle cx={gx} cy="306" r="14" fill="#064629" stroke="#D4A017" strokeWidth="1.5" />
          <text
            x={gx}
            y="310"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="600"
          >
            {String.fromCharCode(65 + i)}
          </text>
          <line x1={gx} y1="320" x2={gx} y2="368" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" />
        </g>
      ))}

      <rect x="52" y="388" width="532" height="48" fill="#064629" stroke="#D4A017" strokeWidth="1" />
      <text x="68" y="410" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        ARCHITECTURAL DRAFTING STANDARDS · A3 PDF PLOTTING SHEET
      </text>
      <text x="68" y="426" fill="#D4A017" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        SHEET TRN-G001 · METRIC / IMPERIAL UNITS · SAMPLE TRAINING ILLUSTRATION
      </text>
    </svg>
  );
}
