/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Instagram, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  Star, 
  Award,
  ChevronRight
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5573998328648?text=Olá+Luciana,+vim+pela+landing+page+e+quero+acessar+o+próximo+nível.";
const INSTAGRAM_LINK = "https://www.instagram.com/lucianapirescoach/";

const ASSETS = {
  logo: "https://s10.aconvert.com/convert/p3r68-cdx67/adzpy-wlq7m.png",
  hero: "https://s10.aconvert.com/convert/p3r68-cdx67/aigxg-g31w7.png",
  pink: "https://s11.aconvert.com/convert/p3r68-cdx67/tlsdh-xcnt0.jpg",
  black: "https://s10.aconvert.com/convert/p3r68-cdx67/a561z-yh6kt.png"
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-pink/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src={ASSETS.logo} 
              alt="Luciana Pires Logo" 
              className="h-12 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider">
            <a href="#inicio" className="hover:text-brand-gold transition-colors">Início</a>
            <a href="#sobre" className="hover:text-brand-gold transition-colors">Sobre</a>
            <a href="#mentoria" className="hover:text-brand-gold transition-colors">Mentoria</a>
            <a href="#palestras" className="hover:text-brand-gold transition-colors">Palestras</a>
          </nav>

          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-gold transition-all duration-300 flex items-center gap-2"
          >
            Falar Agora
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#FDFBF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-4 py-1 rounded-full bg-brand-pink/10 text-brand-pink text-sm font-bold tracking-widest uppercase mb-6">
                  Mentoria & Liderança
                </span>
                <h1 className="text-5xl lg:text-7xl font-serif leading-tight mb-8">
                  Desperte o seu <span className="italic text-brand-gold">Poder</span> e alcance o próximo nível.
                </h1>
                <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
                  Transforme sua carreira e vida pessoal através de uma metodologia exclusiva focada em resultados reais e liderança de alto impacto.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-dark text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-brand-gold transition-all flex items-center justify-center gap-3 shadow-xl shadow-brand-dark/10"
                  >
                    Quero Começar Agora
                    <ChevronRight className="w-5 h-5" />
                  </a>
                  <a 
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-brand-dark/10 px-8 py-4 rounded-full text-lg font-bold hover:bg-brand-dark hover:text-white transition-all flex items-center justify-center gap-3"
                  >
                    Ver no Instagram
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink/20 to-transparent rounded-3xl -rotate-3 scale-105" />
                <img 
                  src={ASSETS.hero} 
                  alt="Luciana Pires" 
                  className="relative z-10 w-full h-auto rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -left-6 z-20 glass-effect p-6 rounded-2xl shadow-xl hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="bg-brand-gold/20 p-3 rounded-full">
                      <Users className="w-6 h-6 text-brand-gold" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">+1000</p>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Vidas Transformadas</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mentoria RI Section */}
        <section id="mentoria" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1"
              >
                <img 
                  src={ASSETS.pink} 
                  alt="Mentoria RI" 
                  className="rounded-3xl shadow-2xl w-full"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2"
              >
                <h2 className="text-4xl lg:text-5xl font-serif mb-6">Mentoria RI: Acolhimento e Essência</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Uma jornada profunda de autoconhecimento e desenvolvimento. A Mentoria RI foi desenhada para quem busca não apenas sucesso profissional, mas uma conexão real com seu propósito e valores fundamentais.
                </p>
                <ul className="space-y-4 mb-10">
                  {[
                    "Desenvolvimento de Inteligência Emocional",
                    "Clareza de Propósito e Valores",
                    "Estratégias de Carreira Personalizadas",
                    "Acompanhamento Individual de Alto Nível"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-brand-pink" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-pink font-bold text-lg hover:gap-4 transition-all"
                >
                  Saiba mais sobre a Mentoria RI
                  <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Palestras & Liderança */}
        <section id="palestras" className="py-24 bg-brand-dark text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl lg:text-5xl font-serif mb-8 text-brand-gold">Palestras & Liderança de Impacto</h2>
                <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                  Leve força, autoridade e transformação para sua equipe ou evento. Minhas palestras são focadas em despertar a liderança consciente e a alta performance em ambientes corporativos e grupos seletos.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-10">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <Award className="w-8 h-8 text-brand-gold mb-4" />
                    <h3 className="text-xl font-bold mb-2">Liderança</h3>
                    <p className="text-sm text-gray-400">Desenvolva líderes que inspiram e entregam resultados.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <Star className="w-8 h-8 text-brand-gold mb-4" />
                    <h3 className="text-xl font-bold mb-2">Performance</h3>
                    <p className="text-sm text-gray-400">Metodologias práticas para elevar o padrão de entrega.</p>
                  </div>
                </div>

                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gold text-brand-dark px-8 py-4 rounded-full text-lg font-bold hover:bg-white transition-all inline-flex items-center gap-3"
                >
                  Contratar para Eventos
                  <MessageCircle className="w-5 h-5" />
                </a>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-brand-gold/10 blur-3xl rounded-full" />
                <img 
                  src={ASSETS.black} 
                  alt="Palestras e Liderança" 
                  className="relative z-10 rounded-3xl shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-brand-pink/5">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-6xl font-serif mb-8">Pronta para o seu próximo nível?</h2>
              <p className="text-xl text-gray-600 mb-12">
                Não deixe para amanhã a transformação que você pode começar hoje. Clique no botão abaixo e vamos conversar sobre o seu futuro.
              </p>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-dark text-white px-12 py-6 rounded-full text-xl font-bold hover:bg-brand-gold transition-all shadow-2xl shadow-brand-dark/20 inline-flex items-center gap-4"
              >
                Falar com Luciana no WhatsApp
                <MessageCircle className="w-6 h-6" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:row items-center justify-between gap-8">
            <img 
              src={ASSETS.logo} 
              alt="Luciana Pires Logo" 
              className="h-10 w-auto grayscale opacity-50"
              referrerPolicy="no-referrer"
            />
            
            <div className="flex gap-6">
              <a 
                href={INSTAGRAM_LINK} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-brand-pink transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href={WHATSAPP_LINK} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-brand-pink transition-colors"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>

            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Luciana Pires Coach. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
