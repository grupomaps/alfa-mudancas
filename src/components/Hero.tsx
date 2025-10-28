import { Phone, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] text-white py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Sua Mudança Segura e Eficiente Começa Aqui
          </h1>

          <p className="text-xl md:text-2xl mb-4 text-blue-100">
            Solicite seu Orçamento Sem Compromisso!
          </p>

          <p className="text-lg md:text-xl mb-10 text-blue-200">
            Desde 2011, oferecendo soluções logísticas completas para mudanças residenciais e comerciais em todo o Brasil.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/5516992057000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#16a34a] text-white px-8 py-5 rounded-lg text-lg font-bold hover:bg-[#15803d] transition-all shadow-2xl hover:shadow-3xl hover:scale-105 transform"
            >
              <Phone size={24} />
              <span>Orçamento Rápido (WhatsApp)</span>
              <ArrowRight size={24} />
            </a>

            <a
              href="https://wa.me/5516993008742"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#dc2626] text-white px-8 py-5 rounded-lg text-lg font-bold hover:bg-[#b91c1c] transition-all shadow-2xl hover:shadow-3xl hover:scale-105 transform"
            >
              <Phone size={24} />
              <span>Emergência (WhatsApp)</span>
              <ArrowRight size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
