// Planeta em CSS. As cores ficam empilhadas e trocam por opacidade;
// o giro é um translate na textura (ver "Planeta" em index.css).
export default function Planet({ colors, active = 0, className = "" }) {
  return (
    <div className={`planet ${className}`} aria-hidden="true">
      <div className="planet-ring planet-ring-back" />

      <div className="planet-body">
        {colors.map((color, index) => (
          <div
            key={color}
            className="planet-color"
            style={{ "--planet": color, opacity: index === active ? 1 : 0 }}
          />
        ))}
        <div className="planet-surface" />
        <div className="planet-shade" />
      </div>

      <div className="planet-ring planet-ring-front" />
    </div>
  );
}
