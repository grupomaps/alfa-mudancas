import { Phone, Truck } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#1e3a8a] to-[#16a34a] p-3 rounded-lg">
            <Truck size={32} className="text-white" />
          </div>
          <div className="text-2xl font-bold">
            <span className="text-[#1e3a8a]">Alfa</span>
            <span className="text-[#16a34a]"> Mudanças</span>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href="https://wa.me/5516992057000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#16a34a] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#15803d] transition-all shadow-lg hover:shadow-xl"
          >
            <Phone size={20} />
            <span>Orçamento Rápido</span>
          </a>

          <a
            href="https://wa.me/5516993008742"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#dc2626] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#b91c1c] transition-all shadow-lg hover:shadow-xl"
          >
            <Phone size={20} />
            <span>Emergência</span>
          </a>
        </div>
      </div>
    </header>
  );
}
