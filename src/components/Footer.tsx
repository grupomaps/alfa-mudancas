import { MapPin, Clock, Instagram, Facebook, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1e3a8a] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">
              <span className="text-white">Alfa</span>
              <span className="text-[#16a34a]"> Mudanças</span>
            </h3>
            <p className="text-blue-200 leading-relaxed">
              Desde 2011, oferecendo soluções logísticas completas com segurança,
              eficiência e pontualidade em todo o Brasil.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Entre em Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-1 text-[#16a34a]" />
                <p className="text-blue-200">
                  R. Vicente Celestino, 95 - Parque Industrial Lagoinha<br />
                  Ribeirão Preto - SP, 14095-390
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={20} className="text-[#16a34a]" />
                <p className="text-blue-200">Atendimento 24 horas</p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={20} className="text-[#16a34a]" />
                <div className="text-blue-200">
                  <p>(16) 99205-7000</p>
                  <p>(16) 99300-8742</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Redes Sociais</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.instagram.com/alfamudancasetransportes?utm_source=qr&igsh=b29hY3dpeHUwZzJo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-[#16a34a] rounded-full hover:bg-[#15803d] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>

              <a
                href="https://www.facebook.com/share/1DHn6a2qdw/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-[#16a34a] rounded-full hover:bg-[#15803d] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>

            <div className="space-y-2">
              <a
                href="#politica-privacidade"
                className="block text-blue-200 hover:text-white transition-colors"
              >
                Política de Privacidade
              </a>
              <a
                href="#termos-servico"
                className="block text-blue-200 hover:text-white transition-colors"
              >
                Termos de Serviço
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center">
          <p className="text-blue-200">
            © {new Date().getFullYear()} Alfa Mudanças e Transportes. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
