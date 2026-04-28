export default function EduardoCaykySite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <section className="relative overflow-hidden px-6 py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.25),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.2),_transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block rounded-full border border-white/20 px-4 py-1 text-sm backdrop-blur">Criador de Conteúdo Digital</p>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
              Eduardo <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Cayky</span>
            </h1>
            <p className="mt-6 text-xl text-slate-300 leading-relaxed">
              Transformo ideias em resultados com imagens, vídeos, design e estratégias impulsionadas por inteligência artificial.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="https://wa.me/5594999081542" target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white text-black px-6 py-3 font-semibold shadow-2xl hover:scale-105 transition inline-block">
                Fale Comigo no WhatsApp
              </a>
              <button className="rounded-2xl border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition">
                Ver Portfólio
              </button>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-6 shadow-2xl">
              <h3 className="text-2xl font-semibold mb-4">🚀 O que eu crio</h3>
              <ul className="space-y-3 text-slate-300">
                <li>• Imagens profissionais com IA</li>
                <li>• Vídeos curtos e anúncios impactantes</li>
                <li>• Designs para redes sociais</li>
                <li>• Prompts otimizados para vendas</li>
                <li>• Estratégias de conteúdo que convertem</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">Soluções que geram resultados</h2>
            <p className="mt-4 text-slate-400">Conteúdo criativo, estratégico e orientado para vendas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Imagens com IA',
                desc: 'Ensaios, campanhas e criativos visuais de alta conversão.'
              },
              {
                title: 'Vídeos Estratégicos',
                desc: 'Reels, anúncios e conteúdos envolventes para sua marca.'
              },
              {
                title: 'Prompts & Estratégia',
                desc: 'Soluções prontas para acelerar vendas e posicionamento.'
              }
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur hover:bg-white/10 transition">
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-12 text-center backdrop-blur-xl">
          <h2 className="text-4xl font-bold">Pronto para transformar sua presença digital?</h2>
          <p className="mt-4 text-slate-300 text-lg">
            Imagens, vídeos, design e estratégias que vendem — tudo com o poder da inteligência artificial.
          </p>
          <a href="https://wa.me/5594999081542" target="_blank" rel="noopener noreferrer" className="mt-8 rounded-2xl bg-white text-black px-8 py-4 font-bold hover:scale-105 transition inline-block">
            Fale Comigo no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
