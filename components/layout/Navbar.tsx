import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full overflow-hidden border-b border-[#8B5E3C] shadow-2xl">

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

      {/* Navbar */}
<nav className="relative mx-auto flex h-20 max-w-7xl items-center gap-8 px-8">

  {/* Logo */}
  <Link href="/" className="shrink-0">
    <div className="flex flex-col">
      <span className="text-2xl font-semibold tracking-[0.28em] text-white">
        LassesHiFi
      </span>

      <span className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">
        bring your music to life
      </span>
    </div>
  </Link>

  {/* Centre Search */}
  <div className="flex-1 flex justify-center">
    <div className="relative w-full max-w-2xl">

      <Search
        size={20}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-500"
      />

      <input
        type="text"
        placeholder="Search products..."
        className="
          w-full
          border
          border-[#B08D57]
          bg-stone-100
          py-3.5
          pl-12
          pr-5
          text-sm
          text-black
          placeholder:text-stone-500
          outline-none
          shadow-lg
          transition-all
          duration-300
          focus:border-[#D4AF37]
          focus:ring-2
          focus:ring-[#D4AF37]/40
        "
      />

    </div>
  </div>

  {/* Right Side */}
<div className="hidden lg:flex items-center gap-6 text-sm uppercase tracking-[0.12em] text-white">

  {/* Currency */}
  <select
    defaultValue="GBP"
    className="
      cursor-pointer
      border
      border-white/20
      bg-transparent
      px-3
      py-2
      text-sm
      text-white
      outline-none
      transition
      hover:border-[#D4AF37]
      focus:border-[#D4AF37]
    "
  >
    <option value="GBP" className="text-black">
      £ GBP
    </option>
    <option value="USD" className="text-black">
      $ USD
    </option>
    <option value="EUR" className="text-black">
      € EUR
    </option>
  </select>

  {/* Login */}
  <Link
    href="/login"
    className="flex items-center gap-2 transition hover:text-[#D4AF37]"
  >
    <User size={20} />
    <span>Login</span>
  </Link>

  {/* Cart */}
  <button className="relative transition hover:text-[#D4AF37]">
    <ShoppingCart size={22} />

    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-bold text-black">
      2
    </span>
  </button>

</div>
{/* Gold Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
</nav>


{/* Category Navigation */}
<div className="relative border-t border-white/10 bg-zinc-900/95 backdrop-blur-sm">
  <div className="mx-auto flex h-14 max-w-7xl items-center justify-center gap-10 px-8 text-sm font-medium uppercase tracking-[0.15em] text-stone-200">

    <Link href="/speakers" className="transition hover:text-[#D4AF37]">
      Speakers
    </Link>

    <Link href="/amplifiers" className="transition hover:text-[#D4AF37]">
      Amplifiers
    </Link>

    <Link href="/turntables" className="transition hover:text-[#D4AF37]">
      Turntables
    </Link>

    <Link href="/dacs" className="transition hover:text-[#D4AF37]">
      DACs
    </Link>

    <Link href="/headphones" className="transition hover:text-[#D4AF37]">
      Headphones
    </Link>

    <Link href="/cables" className="transition hover:text-[#D4AF37]">
      Cables
    </Link>

    <Link href="/vinyl" className="transition hover:text-[#D4AF37]">
      Vinyl
    </Link>

    <Link href="/sale" className="transition hover:text-red-400">
      Sale
    </Link>

  </div>
</div>

      {/* Gold Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

    </header>
  );
}