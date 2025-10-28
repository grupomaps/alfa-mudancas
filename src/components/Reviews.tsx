import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Maria Silva',
    rating: 5,
    text: 'Excelente serviço! A equipe foi muito cuidadosa com meus móveis e tudo chegou perfeito. Recomendo demais!',
    date: '2 meses atrás',
  },
  {
    name: 'João Santos',
    rating: 5,
    text: 'Profissionais de primeira! Pontualidade, cuidado e preço justo. Minha mudança foi tranquila do início ao fim.',
    date: '1 mês atrás',
  },
  {
    name: 'Ana Paula Costa',
    rating: 5,
    text: 'Fizeram minha mudança comercial com total eficiência. Não perdemos nenhum dia de trabalho. Equipe muito bem treinada!',
    date: '3 semanas atrás',
  },
  {
    name: 'Carlos Eduardo',
    rating: 5,
    text: 'Melhor empresa de mudanças que já contratei. Embalaram tudo com muito cuidado e o preço foi honesto. Nota 10!',
    date: '1 semana atrás',
  },
  {
    name: 'Fernanda Lima',
    rating: 5,
    text: 'Precisei de uma mudança de emergência e eles me atenderam super rápido. Muito profissionais e atenciosos!',
    date: '2 semanas atrás',
  },
  {
    name: 'Roberto Almeida',
    rating: 5,
    text: 'Contratei para guardar meus móveis por 3 meses. Local seguro, preço justo e quando precisei tudo estava perfeito!',
    date: '1 mês atrás',
  },
];

export default function Reviews() {
  const averageRating = 5.0;
  const totalReviews = 247;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mb-6">
            O Que Nossos Clientes Dizem
          </h2>

          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="text-yellow-400 fill-yellow-400"
                  size={32}
                />
              ))}
            </div>
            <span className="text-4xl font-bold text-[#1e3a8a]">{averageRating}</span>
          </div>

          <p className="text-xl text-gray-600">
            Baseado em <span className="font-bold text-[#16a34a]">{totalReviews} avaliações</span> no Google
          </p>

          <a
            href="https://maps.app.goo.gl/mWATRgFy7kUBNTBx9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-[#1e3a8a] hover:text-[#16a34a] font-semibold transition-colors"
          >
            Ver todas as avaliações no Google →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <Quote className="text-[#16a34a] flex-shrink-0" size={32} />
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={
                      star <= review.rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }
                    size={20}
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed italic">
                "{review.text}"
              </p>

              <div className="pt-4 border-t border-gray-200">
                <p className="font-bold text-[#1e3a8a]">{review.name}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://maps.app.goo.gl/mWATRgFy7kUBNTBx9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#16a34a] transition-all shadow-lg hover:shadow-xl"
          >
            <Star size={20} />
            <span>Deixe Sua Avaliação</span>
          </a>
        </div>
      </div>
    </section>
  );
}
