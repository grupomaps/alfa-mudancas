import { Wrench, Package, Home, Truck, Archive, MapPin } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Montagem e Desmontagem de Móveis',
    description: 'Nossa equipe especializada desmonta e monta seus móveis com total cuidado, garantindo que tudo fique como era antes.',
  },
  {
    icon: Package,
    title: 'Embalagem Segura e Profissional',
    description: 'Utilizamos plásticos, tecidos e materiais especiais para proteger seus pertences durante todo o transporte.',
  },
  {
    icon: Home,
    title: 'Mudanças Residenciais e Comerciais',
    description: 'Cuidamos de toda a logística para que sua mudança aconteça sem complicação.',
  },
  {
    icon: Truck,
    title: 'Fretes e Transportes para Todo o Brasil',
    description: 'Realizamos transportes para qualquer região do país, garantindo pontualidade e segurança.',
  },
  {
    icon: Archive,
    title: 'Guarda-Móveis',
    description: 'Precisa de um espaço temporário para guardar seus bens? Oferecemos um ambiente seguro e monitorado.',
  },
  {
    icon: MapPin,
    title: 'Atendimento Local Personalizado',
    description: 'Especialistas em logística local, atendendo Ribeirão Preto e região com agilidade.',
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#16a34a] to-[#15803d]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-green-100">
            Soluções completas para sua mudança ou transporte
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-[#1e3a8a] text-white p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 transform"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-[#16a34a] rounded-lg mb-4">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-blue-100 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
