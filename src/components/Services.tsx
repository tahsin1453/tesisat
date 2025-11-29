import { Droplet, Flame, Wrench, Home, Hammer, Shield } from 'lucide-react';

const services = [
  {
    icon: Droplet,
    title: 'Su Tesisatı',
    description: 'Su kaçağı tespiti, boru değişimi, musluk tamiri ve tüm su tesisatı işlemleri',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: Flame,
    title: 'Doğalgaz Tesisatı',
    description: 'Doğalgaz döşeme, kombi bakımı, kalorifer sistemleri ve soba montajı',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    icon: Wrench,
    title: 'Petek Temizleme',
    description: 'Petek temizliği, kimyasal temizlik ve ısıtma sistemleri bakımı',
    color: 'bg-red-100 text-red-600'
  },
  {
    icon: Home,
    title: 'Banyo Tadilat',
    description: 'Komple banyo yenileme, seramik döşeme ve banyo ekipmanları montajı',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: Hammer,
    title: 'Tıkanıklık Açma',
    description: 'Lavabo, tuvalet, gider tıkanıklığı açma ve kamera ile görüntüleme',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Shield,
    title: 'Tadilat & Dekorasyon',
    description: 'Mutfak ve banyo tadilat işleri, altyapı ve üstyapı çalışmaları',
    color: 'bg-indigo-100 text-indigo-600'
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-blue-900 mb-4">Hizmetlerimiz</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Profesyonel ekibimiz ile tesisat konusunda ihtiyacınız olan her türlü hizmeti sunuyoruz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className={`${service.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
