import { Clock3, Mail, MapPin, Phone } from "lucide-react";

export default function StoreInfo() {
    return (
        <section className="bg-[#16181D] py-20">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-10 items-start">

  {/* Information */}
  <div className="bg-[#1F2329] border border-[#8B5E3C] rounded-2xl h-[500px] flex flex-col">

    <div className="p-10 overflow-y-auto">
      <h2 className="text-4xl font-bold text-white mb-2">
        Umeå Showroom
      </h2>

      <p className="text-zinc-300 mb-8">
        Nu har vi öppnat på Storgatan 50 i Umeå.
      </p>

      <div className="space-y-6">

        <div className="flex gap-4">
          <Clock3 className="text-[#D4A373] mt-1 flex-shrink-0" />
          <div>
            <h3 className="text-white font-semibold mb-2">
              Öppettider
            </h3>

            <p className="text-zinc-400">Onsdag: 12:00–18:00</p>
            <p className="text-zinc-400">Torsdag: 12:00–18:00</p>
            <p className="text-zinc-400">Lördag: 11:00–15:00</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Phone className="text-[#D4A373] flex-shrink-0" />
          <span className="text-zinc-300">073-506 10 52</span>
        </div>

        <div className="flex gap-4">
          <Mail className="text-[#D4A373] flex-shrink-0" />
          <span className="text-zinc-300">umea@lasseshifi.se</span>
        </div>

        <div className="flex gap-4">
          <MapPin className="text-[#D4A373] flex-shrink-0" />
          <span className="text-zinc-300">
            Storgatan 50<br />
            903 26 Umeå
          </span>
        </div>

      </div>
    </div>

  </div>

  {/* Map */}
  <div className="h-[500px]">
    <a
      href="https://www.google.com/maps/search/?api=1&query=Storgatan+50,+903+26+Umeå"
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full"
    >
      <img
        src="/images/map.png"
        alt="Map showing the Umeå showroom location"
        className="w-full h-full object-cover rounded-2xl border border-[#8B5E3C] transition duration-300 hover:scale-[1.02] hover:shadow-xl"
      />
    </a>
  </div>

</div>

            </div>
        </section>
    );
}