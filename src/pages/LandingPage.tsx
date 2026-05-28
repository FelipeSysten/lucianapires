import { motion } from "motion/react";
import {
  Instagram,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Users,
  Star,
  Award,
  ChevronRight,
  BookOpen,
  ShoppingCart,
  Tag
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";

const WHATSAPP_LINK = "https://wa.me/5573998328648?text=Olá+Luciana,+vim+pela+landing+page+e+quero+acessar+o+próximo+nível.";
const INSTAGRAM_LINK = "https://www.instagram.com/lucianapirescoach/";

const ASSETS = {
  logo: "assets/logo poder.png",
  hero: "assets/c75137f6-5225-4ebf-a402-6cbd80d09a89-Photoroom.png",
  pink: "assets/fcd71dea-5ce8-47d8-8744-3f7858cd448d.jpg",
  black: "assets/a42c5cec-17e0-427a-97ee-b162a11c5a4d-Photoroom.png"
};

const CATEGORIAS_CORES: Record<string, string> = {
  'Liderança': 'bg-brand-gold/10 text-brand-gold',
  'Autoconhecimento': 'bg-brand-pink/10 text-brand-pink',
  'Carreira': 'bg-blue-50 text-blue-600',
  'Coaching': 'bg-purple-50 text-purple-600',
  'Outros': 'bg-gray-100 text-gray-600',
};

function BookCover({ capa, titulo, categoria }: { capa: string; titulo: string; categoria: string }) {
  if (capa) {
    return (
      <img
        src={capa}
        alt={titulo}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    );
  }
  const gradients: Record<string, string> = {
    'Liderança': 'from-amber-400 to-amber-600',
    'Autoconhecimento': 'from-pink-300 to-rose-400',
    'Carreira': 'from-blue-400 to-blue-600',
    'Coaching': 'from-purple-400 to-purple-600',
    'Outros': 'from-gray-400 to-gray-600',
  };
  const gradient = gradients[categoria] || gradients['Outros'];
  return (
    <div className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-4 text-white`}>
      <BookOpen className="w-12 h-12 mb-3 opacity-80" />
      <p className="text-center text-sm font-semibold leading-tight opacity-90">{titulo}</p>
    </div>
  );
}

export default function LandingPage() {
  const { livros } = useAdmin();
  const livrosAtivos = livros.filter(l => l.ativo && l.estoque > 0);

  const gerarLinkCompra = (titulo: string) => {
    const msg = encodeURIComponent(`Olá Luciana! Tenho interesse em comprar o livro "${titulo}". Poderia me dar mais informações?`);
    return `https://wa.me/5573998328648?text=${msg}`;
  };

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
            {livrosAtivos.length > 0 && (
              <a href="#livros" className="hover:text-brand-gold transition-colors">Livros</a>
            )}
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

        {/* Livros Section */}
        {livrosAtivos.length > 0 && (
          <section id="livros" className="py-24 bg-[#FDFBF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <span className="inline-block px-4 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-sm font-bold tracking-widest uppercase mb-6">
                  Conhecimento que Transforma
                </span>
                <h2 className="text-4xl lg:text-5xl font-serif mb-6">
                  Livros da <span className="italic text-brand-gold">Luciana Pires</span>
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  Leve a transformação para o seu dia a dia. Cada livro é uma ferramenta poderosa de autoconhecimento, liderança e crescimento pessoal.
                </p>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {livrosAtivos.map((livro, i) => (
                  <motion.div
                    key={livro.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
                  >
                    {/* Capa do Livro */}
                    <div className="h-56 overflow-hidden">
                      <BookCover capa={livro.capa} titulo={livro.titulo} categoria={livro.categoria} />
                    </div>

                    {/* Conteúdo */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${CATEGORIAS_CORES[livro.categoria] || CATEGORIAS_CORES['Outros']}`}>
                          {livro.categoria}
                        </span>
                        {livro.estoque <= 10 && (
                          <span className="text-xs text-orange-500 font-semibold">
                            Últimas unidades!
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-serif font-bold mb-2 text-brand-dark leading-snug">
                        {livro.titulo}
                      </h3>
                      <p className="text-sm text-gray-500 mb-4 leading-relaxed flex-1">
                        {livro.descricao}
                      </p>

                      {/* Preço */}
                      <div className="flex items-center gap-3 mb-5">
                        {livro.precoOriginal && livro.precoOriginal > livro.preco && (
                          <div className="flex items-center gap-1">
                            <Tag className="w-3.5 h-3.5 text-gray-400" />
                            <span className="text-sm text-gray-400 line-through">
                              R$ {livro.precoOriginal.toFixed(2).replace('.', ',')}
                            </span>
                          </div>
                        )}
                        <span className="text-2xl font-bold text-brand-dark">
                          R$ {livro.preco.toFixed(2).replace('.', ',')}
                        </span>
                        {livro.precoOriginal && livro.precoOriginal > livro.preco && (
                          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                            -{Math.round((1 - livro.preco / livro.precoOriginal) * 100)}% OFF
                          </span>
                        )}
                      </div>

                      <a
                        href={gerarLinkCompra(livro.titulo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-brand-dark text-white py-3 rounded-full font-bold text-sm hover:bg-brand-gold transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Quero Comprar
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <p className="text-gray-500 text-sm">
                  Dúvidas sobre os livros?{" "}
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-pink font-semibold hover:underline"
                  >
                    Fale comigo no WhatsApp
                  </a>
                </p>
              </motion.div>
            </div>
          </section>
        )}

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
