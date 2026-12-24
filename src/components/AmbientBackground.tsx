export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-left electric blue ambient glow */}
      <div
        className="animate-drift absolute -top-48 -left-40 h-[560px] w-[560px] rounded-full blur-[120px] opacity-60 dark:opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(59,130,246,0.05) 45%, transparent 72%)',
        }}
      />

      {/* Mid-right violet purple ambient glow */}
      <div
        className="animate-drift-reverse absolute top-[22%] -right-48 h-[620px] w-[620px] rounded-full blur-[130px] opacity-55 dark:opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.2) 0%, rgba(139,92,246,0.05) 46%, transparent 74%)',
        }}
      />

      {/* Lower-center soft indigo glow */}
      <div
        className="animate-drift absolute -bottom-52 left-[28%] h-[520px] w-[520px] rounded-full blur-[130px] opacity-40 dark:opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(139,92,246,0.1) 45%, transparent 74%)',
        }}
      />

      {/* Subtle vignette for depth in dark mode */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, transparent 0%, rgba(5,5,10,0.45) 65%, rgba(5,5,10,0.85) 100%)',
        }}
      />
    </div>
  )
}
