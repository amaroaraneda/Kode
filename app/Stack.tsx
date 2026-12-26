"use client";
export function Stack({ en }: { en: boolean }) {
  return (
    <figure className="andes">
      <div
        className="ridges"
        role="img"
        aria-label={
          en
            ? "The Andes drawn with code"
            : "La cordillera de los Andes dibujada con código"
        }
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--dx",
            ((e.clientX - r.left) / r.width - 0.5) * 3 + "px",
          );
          e.currentTarget.style.setProperty(
            "--dy",
            ((e.clientY - r.top) / r.height - 0.5) * 2 + "px",
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--dx");
          e.currentTarget.style.removeProperty("--dy");
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            style={{
              backgroundImage: "url(" + (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/layer" + i + ".svg)",
              transform:
                "translate(calc(var(--dx,0px) * " +
                i +
                "),calc(var(--dy,0px) * " +
                i +
                "))",
              animationDelay: i * 85 + "ms",
            }}
          />
        ))}
      </div>
      <figcaption>
        <span>Santiago, Chile</span>
        <span>33°27′ S &nbsp; 70°40′ O</span>
      </figcaption>
    </figure>
  );
}
