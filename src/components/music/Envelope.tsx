import { useId, useState } from "react";

export interface EnvelopeProps {
  /** Times are milliseconds; sustain is a normalized level from 0 to 1. */
  attack: number;
  decay: number;
  sustain: number;
  release: number;
  interactive?: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;

export default function Envelope({
  attack,
  decay,
  sustain,
  release,
  interactive = false,
}: EnvelopeProps) {
  const [values, setValues] = useState({
    attack: clamp(attack, 0, 5000),
    decay: clamp(decay, 0, 5000),
    sustain: clamp(sustain, 0, 1),
    release: clamp(release, 0, 5000),
  });
  const id = useId();
  const hold = 500;
  const total = values.attack + values.decay + hold + values.release;
  const x = (time: number) => 20 + (time / total) * 560;
  const y = (level: number) => 180 - level * 150;
  const attackEnd = values.attack;
  const decayEnd = attackEnd + values.decay;
  const holdEnd = decayEnd + hold;
  const points = `20,180 ${x(attackEnd)},${y(1)} ${x(decayEnd)},${y(values.sustain)} ${x(holdEnd)},${y(values.sustain)} 580,180`;
  const controls = [
    { key: "attack", label: "Attack", max: 5000, step: 10, unit: "ms" },
    { key: "decay", label: "Decay", max: 5000, step: 10, unit: "ms" },
    { key: "sustain", label: "Sustain", max: 1, step: 0.01, unit: "" },
    { key: "release", label: "Release", max: 5000, step: 10, unit: "ms" },
  ] as const;

  return (
    <figure className="envelope">
      <div className="module-heading">
        <span>ENVELOPE GENERATOR</span>
        <span>ADSR / LEVEL × TIME</span>
      </div>
      <svg
        viewBox="0 0 600 210"
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>ADSR 包络曲线</title>
        <desc id={`${id}-description`}>
          Attack {values.attack} 毫秒，Decay {values.decay} 毫秒，Sustain{" "}
          {values.sustain}，Release {values.release} 毫秒。持续段仅用于示意。
        </desc>
        {[30, 80, 130, 180].map((line) => (
          <line
            key={line}
            x1="20"
            x2="580"
            y1={line}
            y2={line}
            className="envelope-grid"
          />
        ))}
        <line
          x1={x(holdEnd)}
          x2={x(holdEnd)}
          y1="20"
          y2="180"
          className="envelope-gate"
        />
        <polyline points={points} className="envelope-line" />
        <text x="20" y="200">
          NOTE ON
        </text>
        <text x={x(holdEnd)} y="200" textAnchor="end">
          NOTE OFF
        </text>
      </svg>
      <figcaption>时间：毫秒 · 电平：0–1 · 持续段长度仅为示意</figcaption>
      {interactive && (
        <div className="envelope-controls">
          {controls.map(({ key, label, max, step, unit }) => (
            <label key={key} htmlFor={`${id}-${key}`}>
              <span>
                {label}{" "}
                <output htmlFor={`${id}-${key}`}>
                  {key === "sustain" ? values[key].toFixed(2) : values[key]}{" "}
                  {unit}
                </output>
              </span>
              <input
                id={`${id}-${key}`}
                type="range"
                min="0"
                max={max}
                step={step}
                value={values[key]}
                onChange={(event) =>
                  setValues({
                    ...values,
                    [key]: Number(event.currentTarget.value),
                  })
                }
              />
            </label>
          ))}
        </div>
      )}
    </figure>
  );
}
