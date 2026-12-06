/* Crisp Teal & Slate flat-vector Corporate Professional SVG illustrations
   framed at 200x270 with head centered at (100, 81) to align with
   ColdEmailCrowdHero target rings, trajectory arcs, and tooltips. */

interface CharacterSpec {
  skin: string;
  skinShadow: string;
  hairColor: string;
  hairStyle:
    | "sidepart"
    | "fade"
    | "bob"
    | "bun"
    | "swept"
    | "curly"
    | "clean"
    | "hijab";
  outfitStyle: "blazerTie" | "turtleneck" | "oxford" | "sweater" | "cardigan" | "trench";
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  glasses?: "rect" | "round" | null;
  beard?: boolean;
  prop?: "tablet" | "lanyard" | "folder" | "coffee" | null;
  poseFlip?: boolean;
}

const CHARACTER_SPECS: CharacterSpec[] = [
  {
    skin: "#F3C6A5",
    skinShadow: "#DFAC88",
    hairColor: "#1E293B",
    hairStyle: "sidepart",
    outfitStyle: "blazerTie",
    primaryColor: "#073B3A",
    secondaryColor: "#F8FAFC",
    accentColor: "#14B8A6",
    glasses: "rect",
    prop: "tablet",
  },
  {
    skin: "#8D5524",
    skinShadow: "#734219",
    hairColor: "#0F172A",
    hairStyle: "bun",
    outfitStyle: "turtleneck",
    primaryColor: "#1E293B",
    secondaryColor: "#0D5C5A",
    accentColor: "#5EEAD4",
    glasses: "round",
    prop: "folder",
  },
  {
    skin: "#E5B28A",
    skinShadow: "#CF986F",
    hairColor: "#334155",
    hairStyle: "bob",
    outfitStyle: "oxford",
    primaryColor: "#F8FAFC",
    secondaryColor: "#073B3A",
    accentColor: "#0D9488",
    prop: "lanyard",
  },
  {
    skin: "#C68652",
    skinShadow: "#AD6F3D",
    hairColor: "#0F172A",
    hairStyle: "fade",
    outfitStyle: "sweater",
    primaryColor: "#0D5C5A",
    secondaryColor: "#E2E8F0",
    accentColor: "#073B3A",
    beard: true,
    prop: "coffee",
  },
  {
    skin: "#FAD7BD",
    skinShadow: "#E4BC9E",
    hairColor: "#475569",
    hairStyle: "swept",
    outfitStyle: "trench",
    primaryColor: "#334155",
    secondaryColor: "#073B3A",
    accentColor: "#2DD4BF",
    glasses: "rect",
    prop: "tablet",
  },
  {
    skin: "#A66C44",
    skinShadow: "#8C5530",
    hairColor: "#0F172A",
    hairStyle: "hijab",
    outfitStyle: "blazerTie",
    primaryColor: "#073B3A",
    secondaryColor: "#F1F5F9",
    accentColor: "#0B4C4A",
    prop: "lanyard",
  },
  {
    skin: "#F3C6A5",
    skinShadow: "#DFAC88",
    hairColor: "#0F172A",
    hairStyle: "curly",
    outfitStyle: "cardigan",
    primaryColor: "#1E293B",
    secondaryColor: "#FFFFFF",
    accentColor: "#0D9488",
    glasses: "round",
    prop: "coffee",
  },
  {
    skin: "#C68652",
    skinShadow: "#AD6F3D",
    hairColor: "#1E293B",
    hairStyle: "clean",
    outfitStyle: "blazerTie",
    primaryColor: "#2C4257",
    secondaryColor: "#FFFFFF",
    accentColor: "#073B3A",
    beard: true,
    glasses: "rect",
    prop: "folder",
  },
  {
    skin: "#E5B28A",
    skinShadow: "#CF986F",
    hairColor: "#1E293B",
    hairStyle: "bun",
    outfitStyle: "oxford",
    primaryColor: "#073B3A",
    secondaryColor: "#CCFBF1",
    accentColor: "#14B8A6",
    prop: "tablet",
  },
  {
    skin: "#8D5524",
    skinShadow: "#734219",
    hairColor: "#0F172A",
    hairStyle: "fade",
    outfitStyle: "turtleneck",
    primaryColor: "#334155",
    secondaryColor: "#073B3A",
    accentColor: "#2DD4BF",
    glasses: "rect",
    prop: "lanyard",
  },
  {
    skin: "#FAD7BD",
    skinShadow: "#E4BC9E",
    hairColor: "#334155",
    hairStyle: "bob",
    outfitStyle: "blazerTie",
    primaryColor: "#0B4C4A",
    secondaryColor: "#F8FAFC",
    accentColor: "#5B7CF0",
    glasses: "round",
    prop: "folder",
  },
  {
    skin: "#A66C44",
    skinShadow: "#8C5530",
    hairColor: "#0F172A",
    hairStyle: "curly",
    outfitStyle: "sweater",
    primaryColor: "#1E293B",
    secondaryColor: "#CBD5E1",
    accentColor: "#14B8A6",
    prop: "coffee",
  },
  {
    skin: "#F3C6A5",
    skinShadow: "#DFAC88",
    hairColor: "#334155",
    hairStyle: "sidepart",
    outfitStyle: "trench",
    primaryColor: "#073B3A",
    secondaryColor: "#E2E8F0",
    accentColor: "#2DD4BF",
    beard: true,
    prop: "tablet",
  },
  {
    skin: "#E5B28A",
    skinShadow: "#CF986F",
    hairColor: "#0F172A",
    hairStyle: "hijab",
    outfitStyle: "cardigan",
    primaryColor: "#1E293B",
    secondaryColor: "#F8FAFC",
    accentColor: "#0D9488",
    glasses: "rect",
    prop: "folder",
  },
  {
    skin: "#8D5524",
    skinShadow: "#734219",
    hairColor: "#0F172A",
    hairStyle: "curly",
    outfitStyle: "blazerTie",
    primaryColor: "#073B3A",
    secondaryColor: "#FFFFFF",
    accentColor: "#2DD4BF",
    prop: "lanyard",
  },
  {
    skin: "#FAD7BD",
    skinShadow: "#E4BC9E",
    hairColor: "#1E293B",
    hairStyle: "swept",
    outfitStyle: "sweater",
    primaryColor: "#2C4257",
    secondaryColor: "#F8FAFC",
    accentColor: "#0D9488",
    glasses: "round",
    prop: "coffee",
  },
  {
    skin: "#C68652",
    skinShadow: "#AD6F3D",
    hairColor: "#0F172A",
    hairStyle: "bob",
    outfitStyle: "turtleneck",
    primaryColor: "#073B3A",
    secondaryColor: "#1E293B",
    accentColor: "#5EEAD4",
    prop: "tablet",
  },
  {
    skin: "#A66C44",
    skinShadow: "#8C5530",
    hairColor: "#1E293B",
    hairStyle: "clean",
    outfitStyle: "oxford",
    primaryColor: "#E2E8F0",
    secondaryColor: "#073B3A",
    accentColor: "#14B8A6",
    glasses: "rect",
    beard: true,
    prop: "lanyard",
  },
  {
    skin: "#F3C6A5",
    skinShadow: "#DFAC88",
    hairColor: "#475569",
    hairStyle: "bun",
    outfitStyle: "trench",
    primaryColor: "#0B4C4A",
    secondaryColor: "#F8FAFC",
    accentColor: "#2DD4BF",
    prop: "coffee",
  },
  {
    skin: "#E5B28A",
    skinShadow: "#CF986F",
    hairColor: "#0F172A",
    hairStyle: "fade",
    outfitStyle: "cardigan",
    primaryColor: "#334155",
    secondaryColor: "#FFFFFF",
    accentColor: "#073B3A",
    glasses: "rect",
    prop: "folder",
  },
];

function buildCharacterBody(spec: CharacterSpec): string {
  const {
    skin,
    skinShadow,
    hairColor,
    hairStyle,
    outfitStyle,
    primaryColor,
    secondaryColor,
    accentColor,
    glasses,
    beard,
    prop,
  } = spec;

  const backHair =
    hairStyle === "bob"
      ? `<path d="M68 74 C64 95 66 116 74 122 L126 122 C134 116 136 95 132 74 Z" fill="${hairColor}" />`
      : hairStyle === "bun"
        ? `<circle cx="80" cy="48" r="14" fill="${hairColor}" />`
        : hairStyle === "hijab"
          ? `<path d="M67 74 C64 100 66 126 78 134 L122 134 C134 126 136 100 133 74 C133 50 118 40 100 40 C82 40 67 50 67 74 Z" fill="${primaryColor}" />`
          : "";

  const torso = (() => {
    switch (outfitStyle) {
      case "blazerTie":
        return `
          <path d="M48 266 L54 156 C56 132 72 122 100 122 C128 122 144 132 146 156 L152 266 Z" fill="${primaryColor}" />
          <polygon points="86,123 114,123 100,178" fill="${secondaryColor}" />
          <polygon points="96,128 104,128 105,168 100,178 95,168" fill="${accentColor}" />
          <polygon points="78,124 91,123 93,166 76,148" fill="#0B2E2D" opacity="0.28" />
          <polygon points="122,124 109,123 107,166 124,148" fill="#0B2E2D" opacity="0.28" />
        `;
      case "turtleneck":
        return `
          <path d="M48 266 L54 156 C56 132 72 122 100 122 C128 122 144 132 146 156 L152 266 Z" fill="${primaryColor}" />
          <rect x="86" y="110" width="28" height="22" rx="6" fill="${secondaryColor}" />
          <path d="M56 154 C64 132 78 125 90 124 L86 266 L48 266 Z" fill="${secondaryColor}" opacity="0.18" />
          <path d="M144 154 C136 132 122 125 110 124 L114 266 L152 266 Z" fill="${secondaryColor}" opacity="0.18" />
        `;
      case "oxford":
        return `
          <path d="M48 266 L54 156 C56 132 72 122 100 122 C128 122 144 132 146 156 L152 266 Z" fill="${primaryColor}" />
          <path d="M84 122 L100 142 L116 122" fill="none" stroke="${secondaryColor}" stroke-width="4" stroke-linejoin="round" />
          <line x1="100" y1="142" x2="100" y2="266" stroke="#94A3B8" stroke-width="1.5" opacity="0.5" />
          <rect x="112" y="162" width="18" height="20" rx="3" fill="${secondaryColor}" opacity="0.18" />
        `;
      case "sweater":
        return `
          <path d="M48 266 L54 156 C56 132 72 122 100 122 C128 122 144 132 146 156 L152 266 Z" fill="${primaryColor}" />
          <path d="M84 122 C90 134 110 134 116 122" fill="none" stroke="${secondaryColor}" stroke-width="5" stroke-linecap="round" />
          <path d="M86 122 L100 134 L114 122" fill="${secondaryColor}" />
        `;
      case "cardigan":
        return `
          <path d="M48 266 L54 156 C56 132 72 122 100 122 C128 122 144 132 146 156 L152 266 Z" fill="${primaryColor}" />
          <polygon points="88,122 112,122 104,266 96,266" fill="${secondaryColor}" />
          <circle cx="106" cy="176" r="2.5" fill="${accentColor}" />
          <circle cx="106" cy="198" r="2.5" fill="${accentColor}" />
          <circle cx="106" cy="220" r="2.5" fill="${accentColor}" />
        `;
      case "trench":
        return `
          <path d="M46 266 L52 156 C54 130 72 122 100 122 C128 122 146 130 148 156 L154 266 Z" fill="${primaryColor}" />
          <polygon points="87,122 113,122 100,174" fill="${secondaryColor}" />
          <path d="M74 124 L94 124 L96 168 L70 150 Z" fill="#0F172A" opacity="0.22" />
          <path d="M126 124 L106 124 L104 168 L130 150 Z" fill="#0F172A" opacity="0.22" />
          <rect x="52" y="198" width="96" height="9" rx="2" fill="#0F172A" opacity="0.25" />
          <rect x="94" y="196" width="12" height="13" rx="2" fill="${accentColor}" />
        `;
    }
  })();

  const frontHair = (() => {
    switch (hairStyle) {
      case "sidepart":
        return `<path d="M72 78 C71 58 84 46 102 46 C120 46 130 58 128 76 C126 66 116 61 104 61 C90 61 82 65 77 73 L74 82 Z" fill="${hairColor}" />`;
      case "fade":
        return `<path d="M73 75 C73 56 84 45 100 45 C116 45 127 56 127 75 C124 66 116 60 100 60 C84 60 76 66 73 75 Z" fill="${hairColor}" />`;
      case "bob":
        return `<path d="M71 78 C72 54 84 45 100 45 C116 45 128 54 129 78 C124 63 114 59 100 59 C86 59 76 63 71 78 Z" fill="${hairColor}" />`;
      case "bun":
        return `<path d="M72 76 C73 55 85 47 100 47 C115 47 127 55 128 76 C122 63 112 59 100 59 C88 59 78 63 72 76 Z" fill="${hairColor}" />`;
      case "swept":
        return `<path d="M72 78 C71 55 83 43 102 44 C122 45 131 58 127 76 C123 64 111 58 96 60 C84 62 78 68 72 78 Z" fill="${hairColor}" />`;
      case "curly":
        return `
          <g fill="${hairColor}">
            <circle cx="80" cy="57" r="11" />
            <circle cx="94" cy="51" r="12" />
            <circle cx="109" cy="52" r="12" />
            <circle cx="122" cy="59" r="10" />
            <circle cx="75" cy="68" r="8" />
            <circle cx="125" cy="69" r="8" />
          </g>
        `;
      case "clean":
        return `<path d="M84 54 C94 50 106 50 116 54" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.35" />`;
      case "hijab":
        return `<path d="M72 78 C73 54 85 45 100 45 C115 45 127 54 128 78 C126 60 115 53 100 53 C85 53 74 60 72 78 Z" fill="${accentColor}" opacity="0.9" />`;
    }
  })();

  const glassesSvg =
    glasses === "rect"
      ? `
        <g stroke="#0F172A" stroke-width="2.1" fill="rgba(255,255,255,0.22)">
          <rect x="81" y="75" width="15" height="10" rx="2.5" />
          <rect x="104" y="75" width="15" height="10" rx="2.5" />
          <line x1="96" y1="79" x2="104" y2="79" />
        </g>
      `
      : glasses === "round"
        ? `
          <g stroke="#0F172A" stroke-width="2" fill="rgba(255,255,255,0.22)">
            <circle cx="89" cy="80" r="7" />
            <circle cx="111" cy="80" r="7" />
            <line x1="96" y1="80" x2="104" y2="80" />
          </g>
        `
        : "";

  const beardSvg = beard
    ? `<path d="M76 86 C77 101 86 110 100 110 C114 110 123 101 124 86 C121 95 113 98 100 98 C87 98 79 95 76 86 Z" fill="${hairColor}" opacity="0.88" />`
    : "";

  const propSvg = (() => {
    switch (prop) {
      case "tablet":
        return `
          <g transform="translate(115, 178) rotate(-8)">
            <rect x="0" y="0" width="32" height="42" rx="4" fill="#0F172A" stroke="#CBD5E1" stroke-width="1.5" />
            <rect x="3" y="4" width="26" height="33" rx="2" fill="#E2E8F0" />
            <rect x="6" y="8" width="14" height="3" rx="1.5" fill="${accentColor}" />
            <rect x="6" y="14" width="20" height="2" rx="1" fill="#94A3B8" />
            <rect x="6" y="19" width="17" height="2" rx="1" fill="#94A3B8" />
          </g>
        `;
      case "folder":
        return `
          <g transform="translate(50, 184) rotate(6)">
            <rect x="0" y="0" width="28" height="36" rx="3" fill="${accentColor}" />
            <rect x="4" y="5" width="20" height="4" rx="1.5" fill="#FFFFFF" opacity="0.85" />
            <rect x="4" y="12" width="14" height="2.5" rx="1" fill="#FFFFFF" opacity="0.55" />
          </g>
        `;
      case "lanyard":
        return `
          <g>
            <path d="M88 123 L100 162 L112 123" fill="none" stroke="${accentColor}" stroke-width="3" />
            <rect x="93" y="160" width="14" height="19" rx="2.5" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2" />
            <rect x="96" y="164" width="8" height="6" rx="1" fill="${accentColor}" />
          </g>
        `;
      case "coffee":
        return `
          <g transform="translate(132, 186)">
            <path d="M2 8 L18 8 L16 28 L4 28 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2" />
            <rect x="1" y="4" width="18" height="4" rx="1.5" fill="#0F172A" />
            <rect x="3" y="14" width="14" height="7" fill="${accentColor}" />
          </g>
        `;
      default:
        return "";
    }
  })();

  const arms = `
    <path d="M54 152 C42 178 40 210 44 238 L62 238 L64 166 Z" fill="${primaryColor}" />
    <path d="M146 152 C158 178 160 210 156 238 L138 238 L136 166 Z" fill="${primaryColor}" />
    <circle cx="53" cy="242" r="8" fill="${skin}" />
    <circle cx="147" cy="242" r="8" fill="${skin}" />
  `;

  return `
    ${backHair}
    ${arms}
    ${torso}
    <!-- Neck -->
    <rect x="89" y="102" width="22" height="24" rx="8" fill="${skinShadow}" />
    <!-- Ears -->
    <circle cx="72" cy="82" r="6" fill="${skinShadow}" />
    <circle cx="128" cy="82" r="6" fill="${skinShadow}" />
    <!-- Head centered at (100, 81) -->
    <rect x="74" y="51" width="52" height="58" rx="25" fill="${skin}" />
    ${beardSvg}
    <!-- Eyes & Brows -->
    <circle cx="90" cy="80" r="2.6" fill="#0F172A" />
    <circle cx="110" cy="80" r="2.6" fill="#0F172A" />
    <path d="M85 73 Q90 71 95 73" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" />
    <path d="M105 73 Q110 71 115 73" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" />
    <!-- Confident minimal smile -->
    <path d="M94 92 Q100 97 106 92" fill="none" stroke="#0F172A" stroke-width="2.1" stroke-linecap="round" />
    ${glassesSvg}
    ${frontHair}
    ${propSvg}
  `;
}

function buildCorporateSvgDataUri(spec: CharacterSpec, idx: number): string {
  const body = buildCharacterBody(spec);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 270" width="200" height="270"><defs><filter id="k${idx}" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4.5"/><feFlood flood-color="#ffffff" flood-opacity="0.96" result="WHITE"/><feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE"/><feMerge><feMergeNode in="OUTLINE"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#k${idx})">${body}</g></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CORPORATE_PEEPS: string[] = CHARACTER_SPECS.map((spec, idx) =>
  buildCorporateSvgDataUri(spec, idx)
);
