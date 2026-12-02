export function AdBanner({ variant = "large" }: { variant?: "large" | "small" }) {
  const src = variant === "large" ? "/assets/uploads/2019/09/large-ads.png" : "/assets/uploads/2019/09/small-ads.png";
  return (
    <div className="ad-banner" aria-label="Publicidad">
      <img src={src} alt="Publicidad" loading="lazy" />
    </div>
  );
}
