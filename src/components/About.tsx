import { CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1579154341140-5aa3a445d43b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNobmljaWFufGVufDF8fHx8MTc2NDQwOTA0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Profesyonel Ekibimiz"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-4xl text-blue-900 mb-4">Hakkımızda</h2>
              <p className="text-xl text-gray-600">
                İstanbul'un önde gelen tesisat firmalarından biri olarak, 15 yılı aşkın süredir müşterilerimize kaliteli hizmet sunuyoruz.
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Derman Tesisat olarak, modern ekipmanlarımız ve uzman kadromuzla tüm tesisat ihtiyaçlarınıza hızlı ve profesyonel çözümler üretiyoruz. Müşteri memnuniyeti bizim için her zaman önceliklidir.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Profesyonel Ekip</h4>
                  <p className="text-gray-600">Alanında uzman, sertifikalı ustalarımız</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Kaliteli Malzeme</h4>
                  <p className="text-gray-600">Orijinal ve garantili ürünler kullanıyoruz</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Hızlı Çözüm</h4>
                  <p className="text-gray-600">Acil durumlarda anında müdahale</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-gray-900 mb-1">Uygun Fiyat</h4>
                  <p className="text-gray-600">Kaliteden ödün vermeden en iyi fiyatlar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
