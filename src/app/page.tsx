import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-brand-orange selection:text-white">
      {/* Navigation (Glassmorphism) */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <span className="text-brand-orange">WELD</span>
            <span>PRO</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
            <a href="#portafolio" className="hover:text-white transition-colors">Portafolio</a>
            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
            <a href="#reservar" className="hover:text-white transition-colors">Reserva</a>
          </div>
          <a href="#reservar" className="bg-brand-orange hover:bg-brand-yellow text-black font-bold py-2.5 px-6 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(255,106,0,0.5)] hover:shadow-[0_0_25px_rgba(255,157,0,0.8)]">
            Cotizar Ahora
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex flex-col items-center justify-center relative pt-20 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-[100px] -z-10 mix-blend-screen" />
        
        <div className="max-w-4xl mx-auto px-6 py-32 text-center flex flex-col items-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-8 text-gray-300">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Disponibilidad Inmediata en Perú
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Soldadura de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-yellow">Alta Precisión</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
            Especialistas en estructuras metálicas, TIG, MIG y diseños artísticos. 
            Calidad industrial garantizada para cada proyecto, grande o pequeño.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <a href="#reservar" className="bg-brand-orange hover:bg-brand-orange/90 text-black font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(255,106,0,0.4)] hover:-translate-y-1 text-center">
              Reservar Servicio
            </a>
            <a href="#portafolio" className="glass hover:bg-white/10 text-white font-medium py-4 px-8 rounded-full transition-all duration-300 hover:-translate-y-1 text-center">
              Ver Trabajos Anteriores
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portafolio" className="py-24 bg-black/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Nuestro <span className="text-brand-orange">Trabajo</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Resultados impecables en los proyectos más exigentes. Un vistazo a lo que podemos lograr para ti.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Portfolio Item 1 */}
            <div className="group rounded-2xl overflow-hidden glass hover:border-brand-orange/50 transition-all duration-500">
              <div className="relative h-64 w-full overflow-hidden">
                <Image src="/welding_structure.png" alt="Estructuras Metálicas" layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-bold mb-2">Estructuras Metálicas Industriales</h3>
                <p className="text-sm text-gray-400">Soldadura estructural para naves industriales de alta capacidad térmica y resistente a tensión.</p>
              </div>
            </div>

            {/* Portfolio Item 2 */}
            <div className="group rounded-2xl overflow-hidden glass hover:border-brand-orange/50 transition-all duration-500">
              <div className="relative h-64 w-full overflow-hidden">
                <Image src="/welding_art.png" alt="Herrería y Diseños Artísticos" layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-bold mb-2">Herrería y Estructura Artística</h3>
                <p className="text-sm text-gray-400">Detalles intrincados en rejas, portones y elementos decorativos hechos a medida.</p>
              </div>
            </div>

            {/* Portfolio Item 3 */}
            <div className="group rounded-2xl overflow-hidden glass hover:border-brand-orange/50 transition-all duration-500">
              <div className="relative h-64 w-full overflow-hidden">
                <Image src="/welding_tig.png" alt="Soldadura de Precisión TIG/MIG" layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-bold mb-2">Soldadura de Precisión TIG</h3>
                <p className="text-sm text-gray-400">Trabajos limpios y garantizados en acero inoxidable con arcos de precisión y purga total.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form UI */}
      <section id="reservar" className="py-32 relative">
        <div className="max-w-3xl mx-auto px-6">
          <div className="glass rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-[80px]" />
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">Reserva una Visita o Cotización</h2>
              <p className="text-gray-400 mb-8">Completa este formulario. Podrás pagar de forma segura con Yape o Tarjeta de crédito en el siguiente paso vía Culqi.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Nombre Completo</label>
                    <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors" placeholder="Juan Pérez" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Correo Electrónico</label>
                    <input type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors" placeholder="juan@correo.com" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Fecha Estimada</label>
                    <input type="date" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Tipo de Servicio</label>
                    <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors appearance-none">
                      <option>Visita Técnica y Cotización (S/. 50)</option>
                      <option>Estructuras y Techos</option>
                      <option>Soldadura de Tuberías / Inoxidable</option>
                      <option>Trabajos Artísticos / Herrería</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Detalles Adicionales del Proyecto</label>
                  <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors" placeholder="Cuéntame sobre las medidas estimadas, urgencia, lugar en Perú, etc." />
                </div>
                
                <button type="button" className="w-full bg-brand-orange hover:bg-brand-yellow text-black font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg shadow-lg hover:shadow-brand-orange/40">
                  Continuar a Pago y Reservar
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center text-sm text-gray-500">
        <p>© 2026 WeldPro Perú. Todos los derechos reservados.</p>
        <p className="mt-2 text-xs">Págalo fácil con Yape, Plin y todas las tarjetas.</p>
      </footer>
    </div>
  );
}
