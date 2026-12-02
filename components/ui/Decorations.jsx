// Decorative background pieces shared by sections. Render them inside an aria-hidden,
// pointer-events-none wrapper, and position them with `className`.

// Out-of-focus blue sphere, partly off-screen, like a distant planet.
export function Sphere({ className }) {
    return (
        <div className={`absolute rounded-full bg-[radial-gradient(circle_at_60%_45%,rgb(0_70_190/0.55),rgb(0_45_130/0.45)_50%,rgb(0_25_80/0.35)_72%)] blur-[10px] ${className}`} />
    );
}

// Thin crosshair lines that fade at the ends.
export function Sparkle({ className }) {
    return (
        <span className={`absolute ${className}`}>
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-linear-to-b from-transparent via-accent/35 to-transparent" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-linear-to-r from-transparent via-accent/35 to-transparent" />
        </span>
    );
}
