
"use client";

import { useEffect, useRef, useState } from "react";

export default function GlobeRobot() {
  const [isWaving, setIsWaving] = useState(false);
  const waveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleWave = () => {
    console.log("ROBOT CLICKED!");

    if (isWaving) return;

    setIsWaving(true);

    waveTimeout.current = setTimeout(() => {
      setIsWaving(false);
      waveTimeout.current = null;
    }, 1200);
  };

  useEffect(() => {
    return () => {
      if (waveTimeout.current) {
        clearTimeout(waveTimeout.current);
      }
    };
  }, []);

  return (
    <>
      {/* BACK LAYER: legs, body and arms */}
      <div
        className="globe-guardian-back"
        aria-hidden="true"
        onClick={handleWave}
      >
        <svg viewBox="0 0 420 440" className="globe-guardian-svg">
          <defs>
            <linearGradient id="robotMetalBack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#292344" />
              <stop offset="100%" stopColor="#101020" />
            </linearGradient>

            <linearGradient id="robotGlowBack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38d9ff" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>

          {/* LEFT LEG */}
          <path
            d="M174 190 L163 375 Q163 389 177 389 H193 Q202 389 202 378 L210 207"
            fill="url(#robotMetalBack)"
            stroke="#a855f7"
            strokeWidth="4"
          />

          <path
            d="M163 375 L151 393 Q147 403 160 405 H195 Q204 405 202 393 L193 389"
            fill="#15152a"
            stroke="#38d9ff"
            strokeWidth="3"
          />

          {/* RIGHT LEG */}
          <path
            d="M246 190 L257 375 Q257 389 243 389 H227 Q218 389 218 378 L210 207"
            fill="url(#robotMetalBack)"
            stroke="#a855ff"
            strokeWidth="4"
          />

          <path
            d="M257 375 L269 393 Q273 403 260 405 H225 Q216 403 218 393 L227 389"
            fill="#15152a"
            stroke="#38d9ff"
            strokeWidth="3"
          />

          {/* SHOULDERS AND BODY */}
          <path
            d="M160 119 Q210 100 260 119 L279 192 Q210 221 141 192 Z"
            fill="url(#robotMetalBack)"
            stroke="#a855ff"
            strokeWidth="4"
          />

          <circle
            cx="210"
            cy="157"
            r="13"
            fill="#080811"
            stroke="#38d9ff"
            strokeWidth="3"
          />

          <circle cx="210" cy="157" r="5" fill="#a855ff" />

          {/* LEFT ARM */}
          <path
            d="M151 135 C105 151 83 190 88 245 C91 284 119 313 150 326"
            fill="none"
            stroke="#15152a"
            strokeWidth="27"
            strokeLinecap="round"
          />

          <path
            d="M151 135 C105 151 83 190 88 245 C91 284 119 313 150 326"
            fill="none"
            stroke="url(#robotGlowBack)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* LEFT HAND */}
          <circle
            cx="150"
            cy="326"
            r="17"
            fill="url(#robotMetalBack)"
            stroke="#38d9ff"
            strokeWidth="4"
          />

          <circle cx="150" cy="326" r="5" fill="#a855ff" />

          {/* RIGHT ARM AND HAND - SINGLE WAVING GROUP */}
          <g
            className={isWaving ? "robot-wave-arm waving" : "robot-wave-arm"}
          >
            <path
              d="M269 135 C315 151 337 190 332 245 C329 284 301 313 270 326"
              fill="none"
              stroke="#15152a"
              strokeWidth="27"
              strokeLinecap="round"
            />

            <path
              d="M269 135 C315 151 337 190 332 245 C329 284 301 313 270 326"
              fill="none"
              stroke="url(#robotGlowBack)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* RIGHT HAND */}
            <circle
              cx="270"
              cy="326"
              r="17"
              fill="url(#robotMetalBack)"
              stroke="#38d9ff"
              strokeWidth="4"
            />

            <circle cx="270" cy="326" r="5" fill="#a855ff" />
          </g>
        </svg>
      </div>

      {/* FRONT LAYER: antenna and face ONLY */}
      <div
        className="globe-guardian-front"
        onClick={handleWave}
        role="button"
        tabIndex={0}
        aria-label="Tap the robot to make it wave"
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleWave();
          }
        }}
      >
        <svg viewBox="0 0 420 440" className="globe-guardian-svg">
          <defs>
            <linearGradient id="robotMetalFront" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#292344" />
              <stop offset="100%" stopColor="#101020" />
            </linearGradient>
          </defs>

          {/* ANTENNA */}
          <path d="M210 38 V22" stroke="#38d9ff" strokeWidth="5" />

          <circle cx="210" cy="17" r="8" fill="#a855ff" />

          {/* ROBOT FACE */}
          <rect
            x="157"
            y="40"
            width="106"
            height="78"
            rx="28"
            fill="url(#robotMetalFront)"
            stroke="#a855ff"
            strokeWidth="4"
          />

          <rect
            x="171"
            y="56"
            width="78"
            height="43"
            rx="15"
            fill="#080811"
            stroke="#38d9ff"
            strokeWidth="2"
          />

          {/* EYES */}
          <circle
            className="robot-eye-pupil"
            cx="192"
            cy="77"
            r="6"
            fill="#38d9ff"
          />

          <circle
            className="robot-eye-pupil"
            cx="228"
            cy="77"
            r="6"
            fill="#38d9ff"
          />

          {/* SMILE */}
          <path
            d="M198 89 Q210 98 222 89"
            fill="none"
            stroke="#a855ff"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
}
