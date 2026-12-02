import { AvatarConfig, CharacterId } from "@/lib/types";
import { ACCENT_HEX, ACCENT_HEX_DEEP } from "@/lib/accent";

interface AvatarProps {
  avatar: AvatarConfig;
  size?: number;
  className?: string;
}

const SKIN = "#f6c699";
const INK = "#2b2335";

const HEAD = { cx: 50, cy: 40, r: 25 };
const EYE_L = { x: 39, y: 38 };
const EYE_R = { x: 61, y: 38 };

function OpenGrin({ toothy = true }: { toothy?: boolean }) {
  return (
    <>
      <path d="M38,52 Q50,68 62,52 Q50,61 38,52 Z" fill={INK} />
      {toothy && <rect x="42" y="53" width="16" height="5" rx="2" fill="white" />}
    </>
  );
}

function RoundEyes({ r = 4.5 }: { r?: number }) {
  return (
    <>
      <circle cx={EYE_L.x} cy={EYE_L.y} r={r} fill={INK} />
      <circle cx={EYE_R.x} cy={EYE_R.y} r={r} fill={INK} />
      <circle cx={EYE_L.x + r * 0.3} cy={EYE_L.y - r * 0.3} r={r * 0.25} fill="white" />
      <circle cx={EYE_R.x + r * 0.3} cy={EYE_R.y - r * 0.3} r={r * 0.25} fill="white" />
    </>
  );
}

function Face({ character, hair }: { character: CharacterId; hair: string }) {
  switch (character) {
    case "boy-buzz":
      return (
        <>
          <path d="M33,31 Q38,27 42,30" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M58,30 Q62,27 67,31" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <RoundEyes />
          <path d="M40,54 Q50,60 60,54" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </>
      );
    case "boy-curly":
      return (
        <>
          <path d="M31,29 Q36,25 41,29" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M59,29 Q64,25 69,29" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <RoundEyes r={5} />
          <OpenGrin />
        </>
      );
    case "boy-glasses":
      return (
        <>
          <path d="M32,29 L42,27" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M58,31 Q63,25 68,28" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <RoundEyes r={4} />
          <circle cx={EYE_L.x} cy={EYE_L.y} r="9" fill="none" stroke={INK} strokeWidth="2.4" />
          <circle cx={EYE_R.x} cy={EYE_R.y} r="9" fill="none" stroke={INK} strokeWidth="2.4" />
          <path d={`M${EYE_L.x + 9},${EYE_L.y} L${EYE_R.x - 9},${EYE_R.y}`} stroke={INK} strokeWidth="2.4" />
          <path d="M42,54 Q52,58 61,51" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </>
      );
    case "boy-mohawk":
      return (
        <>
          <path d="M30,26 Q35,21 40,26" stroke={hair} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M60,26 Q65,21 70,26" stroke={hair} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <RoundEyes r={5.5} />
          <path d="M44,51 Q50,64 56,51 Q50,58 44,51 Z" fill={INK} />
        </>
      );
    case "girl-pigtails":
      return (
        <>
          <path d="M31,30 Q36,26 41,29" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M59,29 Q64,26 69,30" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <RoundEyes />
          <path d="M40,53 Q50,61 60,53" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <rect x="41" y="54" width="18" height="3.5" rx="1.5" fill="white" />
        </>
      );
    case "girl-long-wavy":
      return (
        <>
          <path d="M33,30 Q37,27 41,30" stroke={hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M59,30 Q63,27 67,30" stroke={hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M33,39 Q38,34 44,38" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M56,38 Q62,34 67,39" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="33" cy="48" rx="6" ry="3.6" fill="#f6a3c4" opacity="0.55" />
          <ellipse cx="67" cy="48" rx="6" ry="3.6" fill="#f6a3c4" opacity="0.55" />
          <path d="M43,54 Q50,58 57,54" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "girl-bob-clip":
      return (
        <>
          <path d="M31,29 Q36,25 41,28" stroke={hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M60,27 Q64,22 69,25" stroke={hair} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx={EYE_L.x} cy={EYE_L.y} r="4.5" fill={INK} />
          <circle cx={EYE_L.x + 1.3} cy={EYE_L.y - 1.3} r="1.1" fill="white" />
          <path d="M55,38 Q61,34 66,38" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M40,54 Q50,61 61,51" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </>
      );
    case "girl-curly-puff":
      return (
        <>
          <path d="M30,27 Q36,21 42,26" stroke={hair} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M58,26 Q64,21 70,27" stroke={hair} strokeWidth="3" fill="none" strokeLinecap="round" />
          <RoundEyes r={5} />
          <g fill="#b56a3c">
            <circle cx="32" cy="48" r="1.6" />
            <circle cx="35.5" cy="50.5" r="1.6" />
            <circle cx="29" cy="50.5" r="1.6" />
            <circle cx="68" cy="48" r="1.6" />
            <circle cx="64.5" cy="50.5" r="1.6" />
            <circle cx="71" cy="50.5" r="1.3" />
          </g>
          <OpenGrin />
        </>
      );
    default:
      return null;
  }
}

function BackHair({ character, hair }: { character: CharacterId; hair: string }) {
  switch (character) {
    case "boy-curly":
      return (
        <g fill={hair}>
          <circle cx="27" cy="24" r="11" />
          <circle cx="42" cy="13" r="12" />
          <circle cx="58" cy="13" r="12" />
          <circle cx="73" cy="24" r="11" />
          <circle cx="22" cy="38" r="9" />
          <circle cx="78" cy="38" r="9" />
        </g>
      );
    case "girl-pigtails":
      return (
        <g>
          <ellipse cx="17" cy="42" rx="9" ry="13" fill={hair} />
          <ellipse cx="83" cy="42" rx="9" ry="13" fill={hair} />
        </g>
      );
    case "girl-long-wavy":
      return (
        <g fill={hair}>
          <path d="M23,28 Q12,45 17,64 Q20,74 27,70 Q22,56 20,44 Q19,34 27,26 Z" />
          <path d="M77,28 Q88,45 83,64 Q80,74 73,70 Q78,56 80,44 Q81,34 73,26 Z" />
        </g>
      );
    case "girl-bob-clip":
      return (
        <g fill={hair}>
          <path d="M22,26 Q14,44 23,60 Q29,63 31,56 Q25,42 29,25 Z" />
          <path d="M78,26 Q86,44 77,60 Q71,63 69,56 Q75,42 71,25 Z" />
        </g>
      );
    case "girl-curly-puff":
      return (
        <g fill={hair}>
          <circle cx="50" cy="6" r="10" />
          <circle cx="39" cy="11" r="5" />
          <circle cx="61" cy="11" r="5" />
        </g>
      );
    default:
      return null;
  }
}

function FrontHair({
  character,
  hair,
  accentColor,
  accentDeep,
}: {
  character: CharacterId;
  hair: string;
  accentColor: string;
  accentDeep: string;
}) {
  switch (character) {
    case "boy-buzz":
      return <ellipse cx="50" cy="25" rx="23" ry="9" fill={hair} />;
    case "boy-glasses":
      return (
        <>
          <ellipse cx="50" cy="23" rx="22" ry="8" fill={hair} />
          <ellipse cx="29" cy="21" rx="6" ry="5" fill={hair} />
        </>
      );
    case "boy-mohawk":
      return (
        <g fill={hair}>
          <polygon points="42,20 46,4 50,20" />
          <polygon points="46,20 50,2 54,20" />
          <polygon points="50,20 54,4 58,20" />
        </g>
      );
    case "girl-pigtails":
      return (
        <>
          <ellipse cx="50" cy="22" rx="20" ry="7" fill={hair} />
          <circle cx="23" cy="31" r="4" fill={accentColor} />
          <circle cx="77" cy="31" r="4" fill={accentColor} />
        </>
      );
    case "girl-long-wavy":
      return <ellipse cx="50" cy="22" rx="22" ry="10" fill={hair} />;
    case "girl-bob-clip":
      return (
        <>
          <ellipse cx="50" cy="22" rx="22" ry="9" fill={hair} />
          <polygon points="66,20 58,14 58,26" fill={accentColor} />
          <polygon points="66,20 74,14 74,26" fill={accentColor} />
          <circle cx="66" cy="20" r="3" fill={accentDeep} />
        </>
      );
    case "girl-curly-puff":
      return <rect x="41" y="14" width="18" height="9" rx="4.5" fill={accentColor} />;
    default:
      return null;
  }
}

const HAIR_COLOR: Record<CharacterId, string> = {
  "boy-buzz": "#6b4423",
  "boy-curly": "#2b2320",
  "boy-glasses": "#5a3b1e",
  "boy-mohawk": "#ff7a59",
  "girl-pigtails": "#7a4a26",
  "girl-long-wavy": "#6b3a2e",
  "girl-bob-clip": "#e3b04b",
  "girl-curly-puff": "#4a2f1d",
};

/** Illustrated character avatar, or a circular crop of an uploaded photo when one is set. */
export function Avatar({ avatar, size = 64, className }: AvatarProps) {
  const color = ACCENT_HEX[avatar.color];
  const colorDeep = ACCENT_HEX_DEEP[avatar.color];
  const hair = HAIR_COLOR[avatar.character];

  if (avatar.photoDataUrl) {
    return (
      <span
        className={className}
        style={{
          display: "inline-block",
          width: size,
          height: size,
          borderRadius: "9999px",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- local data URL, not an optimizable remote asset */}
        <img
          src={avatar.photoDataUrl}
          alt="Player photo"
          width={size}
          height={size}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </span>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Player avatar"
    >
      <circle cx="50" cy="50" r="48" fill={color} />
      <rect x="43" y="59" width="14" height="13" rx="4" fill={SKIN} />
      <path
        d="M12,100 Q13,77 29,71 Q39,67 50,67 Q61,67 71,71 Q87,77 88,100 Z"
        fill={colorDeep}
      />
      <BackHair character={avatar.character} hair={hair} />
      <circle cx={HEAD.cx} cy={HEAD.cy} r={HEAD.r} fill={SKIN} />
      <FrontHair
        character={avatar.character}
        hair={hair}
        accentColor={color}
        accentDeep={colorDeep}
      />
      <Face character={avatar.character} hair={hair} />
      <title>{`${avatar.character} avatar, ${avatar.color}`}</title>
    </svg>
  );
}
