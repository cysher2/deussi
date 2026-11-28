import "./DigitalOcean.css";

const particles = Array.from({ length: 95 }, () => ({
  value: Math.random() > 0.5 ? "1" : "0",
  x: 2 + Math.random() * 96,
  y: Math.random() * 100,
  delay: Math.random() * 25,
  duration: 18 + Math.random() * 25,
  size: 10 + Math.random() * 7,
  opacity: 0.12 + Math.random() * 0.2,
}));

export default function DigitalOcean() {
  return (
    <div className="digital-ocean" aria-hidden="true">
      <div className="ambient-glow" />

      <svg
        className="wave-field"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="wave-gradient">
            <stop offset="0%" stopColor="#36CFC0" stopOpacity="0" />
            <stop offset="50%" stopColor="#36CFC0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#36CFC0" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="wave wave-one">
          <path d="M-100 480 C180 350 350 600 650 460 S1150 350 1700 480" />
          <path d="M-100 490 C180 360 350 610 650 470 S1150 360 1700 490" />
          <path d="M-100 500 C180 370 350 620 650 480 S1150 370 1700 500" />
          <path d="M-100 510 C180 380 350 630 650 490 S1150 380 1700 510" />
        </g>

        <g className="wave wave-two">
          <path d="M-100 550 C200 700 420 400 720 540 S1200 680 1700 520" />
          <path d="M-100 560 C200 710 420 410 720 550 S1200 690 1700 530" />
          <path d="M-100 570 C200 720 420 420 720 560 S1200 700 1700 540" />
        </g>

        <g className="wave wave-three">
          <path d="M-100 350 C250 470 420 230 750 360 S1250 470 1700 350" />
          <path d="M-100 360 C250 480 420 240 750 370 S1250 480 1700 360" />
          <path d="M-100 370 C250 490 420 250 750 380 S1250 490 1700 370" />
        </g>
      </svg>

      <div className="binary-field">
        {particles.map((particle, index) => (
          <span
            key={index}
            className="binary-particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              fontSize: `${particle.size}px`,
              "--particle-opacity": particle.opacity,
            }}
          >
            {particle.value}
          </span>
        ))}
      </div>

      <div className="background-vignette" />
    </div>
  );
}