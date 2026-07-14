import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FLAVORS = [
  { id: "espresso", name: "Espresso", tagline: "Short, strong, no apologies", blurb: "Pulled fast under pressure — pure concentrated coffee.", hue: "#6B4226", deep: "#2A160D", image: "/coffee/espresso.jpg" },
  { id: "cappuccino", name: "Cappuccino", tagline: "Equal parts bold and soft", blurb: "Espresso layered with steamed milk and a thick foam cap.", hue: "#C9A66B", deep: "#6B4A28", image: "/coffee/Cappuccino.jpg" },
  { id: "cold-brew", name: "Cold Brew", tagline: "Slow-steeped, smooth finish", blurb: "Steeped in cold water for 18 hours — low acid, high clarity.", hue: "#8A5A3B", deep: "#1A0F09", image: "/coffee/Cold Brew.jpg" },
  { id: "caramel-macchiato", name: "Caramel Macchiato", tagline: "Marked with sweetness", blurb: "Vanilla milk marked with espresso and a caramel drizzle.", hue: "#D9A441", deep: "#7A5A1D", image: "/coffee/Caramel Macchiato.jpg" },
  { id: "mocha", name: "Mocha", tagline: "Coffee meets cocoa", blurb: "Espresso and steamed milk folded with dark chocolate.", hue: "#7A4A31", deep: "#3A1F14", image: "/coffee/Mocha.jpg" },
  { id: "flat-white", name: "Flat White", tagline: "Velvety, tight microfoam", blurb: "Double espresso with silky steamed milk, no big bubbles.", hue: "#C9B79C", deep: "#8A6F4E", image: "/coffee/Flat White.jpg" },
  { id: "turkish-coffee", name: "Turkish Coffee", tagline: "Unfiltered, deep, ceremonial", blurb: "Finely ground beans simmered slowly, served with the grounds.", hue: "#8C4A2F", deep: "#2E1509", image: "/coffee/Turkish Coffee.jpg" },
];

const TOTAL = FLAVORS.length;

function relativeOffset(i, currentIndex) {
  let raw = i - currentIndex;
  if (raw > TOTAL / 2) raw -= TOTAL;
  if (raw < -TOTAL / 2) raw += TOTAL;
  return raw;
}

function cardStyle(offset) {
  const abs = Math.abs(offset);
  const dir = Math.sign(offset);

  if (abs > 3) {
    return { transform: `translateX(${dir * 560}px) scale(0.3)`, opacity: 0, filter: "blur(10px)", zIndex: 0, pointerEvents: "none" };
  }

  const spacing = [0, 210, 370, 500][abs];
  const scale = [1, 0.78, 0.6, 0.46][abs];
  const blur = [0, 1.5, 4, 7][abs];
  const opacity = [1, 0.85, 0.5, 0.22][abs];
  const rotate = [0, dir * -14, dir * -22, dir * -28][abs];

  return {
    transform: `translateX(${dir * spacing}px) scale(${scale}) rotateY(${rotate}deg)`,
    opacity,
    filter: `blur(${blur}px)`,
    zIndex: 30 - abs,
    pointerEvents: abs === 0 ? "auto" : "none",
  };
}

function CoffeePhoto({ image, hue }) {
  return (
    <div
      className="relative h-28 w-28 mx-auto mb-5 rounded-full overflow-hidden"
      style={{
        boxShadow: `0 10px 24px rgba(0,0,0,0.4), 0 0 0 3px ${hue}55`,
      }}
    >
      <img src={image} alt="" className="w-full h-full object-cover" />
    </div>
  );
}

export default function FlavorCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const active = FLAVORS[currentIndex];

  const go = (delta) => setCurrentIndex((prev) => (prev + delta + TOTAL) % TOTAL);

  return (
    <div
      className="relative w-full min-h-[640px] flex flex-col items-center justify-center overflow-hidden rounded-3xl px-4 py-14"
      style={{
        background: `radial-gradient(ellipse 80% 60% at 50% 30%, ${active.hue}33, transparent 65%), #1E1812`,
        transition: "background 700ms ease",
      }}
    >
      <div className="fc-body text-[11px] tracking-[0.3em] uppercase text-[#F5EFE4]/50 mb-2">
        Specialty Coffee Bar
      </div>
      <h2 className="fc-display italic text-[#F5EFE4] text-3xl md:text-4xl mb-10 text-center px-6">
        {active.name}
      </h2>

      <div className="relative w-full max-w-3xl h-64 flex items-center justify-center" style={{ perspective: "1200px" }}>
        {FLAVORS.map((flavor, i) => {
          const offset = relativeOffset(i, currentIndex);
          const isActive = offset === 0;
          return (
            <div
              key={flavor.id}
              className="absolute top-0 flex flex-col items-center justify-start w-56"
              style={{
                ...cardStyle(offset),
                transitionProperty: "transform, filter, opacity",
                transitionDuration: "750ms",
                transitionTimingFunction: "cubic-bezier(0.25,1.1,0.5,1)",
              }}
            >
              <div
                className="w-full rounded-2xl px-5 py-6 text-center border"
                style={{
                  background: isActive ? `${flavor.hue}22` : "rgba(255,255,255,0.03)",
                  borderColor: isActive ? `${flavor.hue}66` : "rgba(255,255,255,0.08)",
                  transition: "background 700ms ease, border-color 700ms ease",
                }}
              >
                <CoffeePhoto image={flavor.image} hue={flavor.hue} />
                <div className="fc-body text-[#F5EFE4] text-sm font-medium">{flavor.tagline}</div>
                {isActive && (
                  <p className="fc-body text-[#F5EFE4]/60 text-xs mt-2 leading-relaxed">{flavor.blurb}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-6 mt-10">
        <button
          onClick={() => go(-1)}
          aria-label="Previous coffee"
          className="h-10 w-10 rounded-full flex items-center justify-center border border-[#F5EFE4]/20 text-[#F5EFE4] hover:bg-[#F5EFE4]/10 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          {FLAVORS.map((flavor, i) => (
            <button
              key={flavor.id}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to ${flavor.name}`}
              className="h-1.5 rounded-full transition-all duration-500"
              style={{
                width: i === currentIndex ? "22px" : "6px",
                background: i === currentIndex ? active.hue : "rgba(245,239,228,0.25)",
              }}
            />
          ))}
        </div>

        <button
          onClick={() => go(1)}
          aria-label="Next coffee"
          className="h-10 w-10 rounded-full flex items-center justify-center border border-[#F5EFE4]/20 text-[#F5EFE4] hover:bg-[#F5EFE4]/10 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="fc-body text-[11px] text-[#F5EFE4]/40 mt-4">
        {currentIndex + 1} / {TOTAL}
      </div>
    </div>
  );
}
