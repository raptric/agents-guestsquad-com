"use client";

export function IconLogo({ src, name, iconSize = 20 }: { src: string; name: string; iconSize?: number }) {
  return (
    <span className="flex items-center gap-2">
      <span
        style={{
          height: `${iconSize}px`,
          width: `${iconSize}px`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <img
          src={src}
          alt={name}
          style={{ height: `${iconSize}px`, width: `${iconSize}px`, objectFit: "contain", display: "block" }}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            img.style.display = "none";
            const fallback = img.nextElementSibling as HTMLElement | null;
            if (fallback) fallback.style.display = "flex";
          }}
        />
        <span
          aria-hidden="true"
          style={{
            display: "none",
            height: `${iconSize}px`,
            width: `${iconSize}px`,
            borderRadius: "4px",
            background: "#E7E5E4",
            alignItems: "center",
            justifyContent: "center",
            fontSize: `${Math.round(iconSize * 0.55)}px`,
            fontWeight: 700,
            color: "#78716C",
            flexShrink: 0,
          }}
        >
          {name.charAt(0)}
        </span>
      </span>
      <span
        style={{
          fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif",
          fontSize: "13px",
          fontWeight: 700,
          color: "#1C1917",
          letterSpacing: "-0.1px",
        }}
      >
        {name}
      </span>
    </span>
  );
}
