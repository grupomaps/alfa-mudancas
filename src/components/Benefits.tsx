import { CheckCircle } from 'lucide-react';

const benefits = [
  'Equipe altamente treinada para cuidar dos seus pertences com o máximo de cuidado',
  'Proteção completa dos seus móveis e objetos durante o transporte',
  'Pagamento facilitado via cartão e PIX',
  'Atendimento personalizado com agendamento flexível e hora marcada',
  'Segurança garantida, do planejamento à entrega final',
  'Montagem e desmontagem de móveis, garantindo que tudo chegue em perfeitas condições ao seu novo destino',
  'Embalagem cuidadosa, utilizando plásticos, tecidos e outros materiais de proteção para evitar danos durante o transporte',
];

export default function Benefits() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] text-center mb-16">
            Por que Escolher a Alfa Mudanças?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0">
                  <CheckCircle className="text-[#16a34a]" size={28} />
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
