
"use client";

type TinyRobotProps = {
  className?: string;
};

export default function TinyRobot({ className = "" }: TinyRobotProps) {
  return (
    <div className={`tiny-robot ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 64 76"
        xmlns="http://www.w3.org/2000/svg"
        className="tiny-robot-svg"
      >
        {/* Antenna */}
        <path
          d="M32 12 V7"
          stroke="#38d9ff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="5" r="3" fill="#a855f7" />

        {/* Head */}
        <rect
          x="12"
          y="13"
          width="40"
          height="32"
          rx="11"
          fill="#17172b"
          stroke="#a855f7"
          strokeWidth="2"
        />

        {/* Face screen */}
        <rect
          x="17"
          y="19"
          width="30"
          height="20"
          rx="7"
          fill="#080811"
          stroke="#38d9ff"
          strokeOpacity="0.7"
        />

        {/* Eyes */}
        <circle cx="25" cy="29" r="3" fill="#38d9ff" />
        <circle cx="39" cy="29" r="3" fill="#38d9ff" />

        {/* Mouth */}
        <path
          d="M27 35 Q32 39 37 35"
          stroke="#a855f7"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Ear panels */}
        <rect x="7" y="23" width="5" height="13" rx="2" fill="#a855f7" />
        <rect x="52" y="23" width="5" height="13" rx="2" fill="#a855f7" />

        {/* Body */}
        <rect
          x="19"
          y="47"
          width="26"
          height="19"
          rx="7"
          fill="#202039"
          stroke="#38d9ff"
          strokeWidth="1.5"
        />

        {/* Chest light */}
        <circle cx="32" cy="56" r="3.5" fill="#a855f7" />

        {/* Arms */}
        <path
          d="M19 51 L12 57 M45 51 L52 57"
          stroke="#a855f7"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Legs */}
        <path
          d="M26 66 V71 M38 66 V71"
          stroke="#38d9ff"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
