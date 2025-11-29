import { Clock, Award, Users, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: '7/24 Hizmet',
    value: 'Kesintisiz',
    description: 'Gece gündüz acil müdahale'
  },
  {
    icon: Award,
    title: 'Deneyim',
    value: '15+ Yıl',
    description: 'Sektördeki tecrübemiz'
  },
  {
    icon: Users,
    title: 'Müşteri Memnuniyeti',
    value: '%98',
    description: 'Memnun müşteri oranı'
  },
  {
    icon: ThumbsUp,
    title: 'Garanti',
    value: '2 Yıl',
    description: 'İşçilik garantisi'
  }
];

export function Features() {
  return (
    <section className="py-16 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-800 p-4 rounded-full">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div className="text-4xl mb-2">{feature.value}</div>
                <div className="text-xl mb-1">{feature.title}</div>
                <div className="text-blue-200">{feature.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
