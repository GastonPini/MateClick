
const topics = [
  { slug: "algebra", icon: "➗", name: "Álgebra", description: "Ecuaciones, polinomios y factorización", color: "bg-blue-100" },
  { slug: "geometria", icon: "📐", name: "Geometría", description: "Figuras, áreas, perímetros y volúmenes", color: "bg-pink-100" },
  { slug: "funciones", icon: "📈", name: "Funciones", description: "Gráficos, funciones lineales y cuadráticas", color: "bg-purple-100" },
  { slug: "estadistica", icon: "📊", name: "Estadística", description: "Datos, gráficos y probabilidades", color: "bg-green-100" },
  { slug: "aritmetica", icon: "🔢", name: "Aritmética", description: "Fracciones, potencias y raíces", color: "bg-yellow-100" },
  { slug: "trigonometria", icon: "📏", name: "Trigonometría", description: "Ángulos, razones y triángulos", color: "bg-orange-100" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-400 text-2xl font-black text-blue-950">
              M
            </span>
            <span className="text-2xl font-black tracking-tight text-blue-950">
              Mate<span className="text-blue-600">Click</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 font-medium text-slate-600 md:flex">
            <a href="#materias" className="hover:text-blue-600">Materias</a>
            <a href="#recursos" className="hover:text-blue-600">Recursos</a>
            <a href="#nosotros" className="hover:text-blue-600">Nosotros</a>
          </div>

          <button className="rounded-full bg-blue-700 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800">
            Iniciar sesión
          </button>
        </nav>
      </header>

      <section className="overflow-hidden bg-blue-950">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-block rounded-full bg-blue-900 px-4 py-2 text-sm font-semibold text-yellow-300">
              ✨ Aprender puede ser más fácil
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight tracking-tight text-white md:text-6xl">
              Las matemáticas,
              <span className="block text-yellow-400">a un clic.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-blue-100">
              Aprendé, practicá y descubrí que las matemáticas pueden
              ser mucho más simples. Todo lo que necesitás, en un solo lugar.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#materias" className="rounded-full bg-yellow-400 px-7 py-4 font-bold text-blue-950 transition hover:bg-yellow-300">
                Explorar contenidos →
              </a>
              <a href="#recursos" className="rounded-full border border-blue-400 px-7 py-4 font-bold text-white transition hover:bg-blue-900">
                Ver recursos
              </a>
            </div>

            <p className="mt-8 text-sm text-blue-200">
              📚 Recursos gratuitos y materiales exclusivos.
            </p>
          </div>

          <div className="relative flex min-h-80 items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-blue-700/40 blur-3xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="rotate-[-5deg] rounded-3xl bg-yellow-400 p-8 text-5xl shadow-xl">∑</div>
              <div className="translate-y-8 rotate-6 rounded-3xl bg-white p-8 text-5xl shadow-xl">π</div>
              <div className="rotate-3 rounded-3xl bg-pink-300 p-8 text-5xl shadow-xl">√x</div>
              <div className="translate-y-8 rotate-[-5deg] rounded-3xl bg-green-300 p-8 text-5xl shadow-xl">÷</div>
            </div>
          </div>
        </div>
      </section>

      <section id="materias" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">Explorá y aprendé</span>
          <h2 className="mt-3 text-3xl font-black text-blue-950 md:text-4xl">
            ¿Qué querés aprender hoy?
          </h2>
          <p className="mt-4 text-slate-500">
            Encontrá todos los contenidos organizados por tema.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <article key={topic.name} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${topic.color}`}>
                {topic.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold text-blue-950">{topic.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{topic.description}</p>
              <a
              href={`/materias/${topic.slug}`}
              className="mt-5 inline-block font-bold text-blue-600 group-hover:text-blue-800"
              >
                Explorar tema →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="recursos" className="bg-yellow-50 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-black text-blue-950">Todo para aprender a tu ritmo</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div><div className="text-4xl">📖</div><h3 className="mt-3 font-bold">Apuntes</h3><p className="mt-2 text-sm text-slate-600">Material teórico para estudiar.</p></div>
            <div><div className="text-4xl">🎬</div><h3 className="mt-3 font-bold">Videoteca</h3><p className="mt-2 text-sm text-slate-600">Explicaciones para entender mejor.</p></div>
            <div><div className="text-4xl">✏️</div><h3 className="mt-3 font-bold">Ejercicios</h3><p className="mt-2 text-sm text-slate-600">Practicá y poné a prueba lo aprendido.</p></div>
          </div>
        </div>
      </section>

      <footer id="nosotros" className="bg-blue-950 px-6 py-10 text-center text-blue-100">
        <p className="text-xl font-black text-white">MateClick</p>
        <p className="mt-2 text-sm">Aprendé matemáticas en un clic.</p>
        <p className="mt-6 text-xs text-blue-300">© 2026 MateClick. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
