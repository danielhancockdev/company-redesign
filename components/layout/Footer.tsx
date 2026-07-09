export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#8B5E3C]">

      {/* Wood Texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{
          backgroundImage: "url('/textures/mahogany.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2B1712]/60 via-[#4B2E24]/50 to-[#2B1712]/60" />

      {/* Gloss Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/20" />

      {/* Footer Content */}
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-center px-6">
        <p className="text-sm tracking-[0.15em] text-stone-300">
          © {new Date().getFullYear()} LassesHiFi. All rights reserved.
        </p>
      </div>

      {/* Gold Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
    </footer>
  );
}