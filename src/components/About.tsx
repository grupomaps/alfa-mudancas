import { Shield, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mb-6">
            Quem Somos
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Fundada em 2011, a Alfa Mudanças e Transportes é líder em soluções logísticas,
            especializada em mudanças residenciais e comerciais de alta complexidade. Operamos
            com um rigoroso padrão de segurança, eficiência e pontualidade em todo o território
            nacional, garantindo a tranquilidade e a proteção de seu patrimônio em cada etapa do processo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#16a34a] text-white rounded-full mb-4">
              <Shield size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#1e3a8a] mb-2">Segurança Garantida</h3>
            <p className="text-gray-600">Proteção total do seu patrimônio em todas as etapas</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#16a34a] text-white rounded-full mb-4">
              <Award size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#1e3a8a] mb-2">Desde 2011</h3>
            <p className="text-gray-600">Mais de 13 anos de experiência e excelência</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#16a34a] text-white rounded-full mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold text-[#1e3a8a] mb-2">Equipe Especializada</h3>
            <p className="text-gray-600">Profissionais altamente treinados e qualificados</p>
          </div>
        </div>
      </div>
    </section>
  );
}
