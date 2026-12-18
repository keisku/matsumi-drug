import './Hero.css';

const imagePath = `${import.meta.env.BASE_URL}images/`;
const heroSrcSet = [490, 805, 1400].map((width) => `${imagePath}hero-${width}.webp ${width}w`).join(', ');

export function Hero() {
  return (
    <section className="hero page-offset">
      <div className="hero__image-container">
        <img
          src={`${imagePath}hero-1400.webp`}
          srcSet={heroSrcSet}
          sizes="100vw"
          width={1400}
          height={480}
          fetchPriority="high"
          alt="つらい女性の悩みを漢方薬で解決しませんか？"
          className="hero__image"
        />
      </div>
    </section>
  );
}
