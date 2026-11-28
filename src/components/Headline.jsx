import "./Headline.css";

const phrases = [
  "uncovers insights hidden in everything",
  "turns complex information into clarity",
  "connects the dots others miss",
  "finds meaning in mountains of data",
  "reveals the bigger picture",
];

export default function Headline() {
  return (
    <div className="Headline">
      <div className="rotator">
        <div className="rotator-track">
          {[...phrases, phrases[0]].map((phrase, i) => (
            <div className="rotator-item" key={i}>
              {phrase}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}