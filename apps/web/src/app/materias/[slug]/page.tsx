
import Link from "next/link";
import { notFound } from "next/navigation";

const subjects = {
  algebra: {
    name: "Álgebra",
    icon: "➗",
    description: "Aprendé a trabajar con números, expresiones y ecuaciones.",
    color: "bg-blue-100",
    topics: [
      {
        name: "Ecuaciones",
        description: "Aprendé a resolver ecuaciones paso a paso.",
        subtopics: ["Ecuaciones de primer grado", "Ecuaciones de segundo grado", "Sistemas de ecuaciones"],
      },
      {
        name: "Polinomios",
        description: "Operaciones y expresiones algebraicas.",
        subtopics: ["Suma y resta", "Multiplicación", "División de polinomios"],
      },
      {
        name: "Factorización",
        description: "Conocé los principales casos de factoreo.",
        subtopics: ["Factor común", "Diferencia de cuadrados", "Trinomio cuadrado perfecto"],
      },
    ],
  },
  geometria: {
    name: "Geometría",
    icon: "📐",
    description: "Descubrí las figuras, sus propiedades y medidas.",
    color: "bg-pink-100",
    topics: [
      { name: "Figuras planas", description: "Conocé las figuras geométricas.", subtopics: ["Triángulos", "Cuadriláteros", "Circunferencia"] },
      { name: "Áreas y perímetros", description: "Aprendé a calcular superficies y contornos.", subtopics: ["Área del triángulo", "Área del círculo", "Perímetros"] },
      { name: "Cuerpos geométricos", description: "Explorá las figuras tridimensionales.", subtopics: ["Prismas", "Cilindros", "Volúmenes"] },
    ],
  },
  funciones: {
    name: "Funciones",
    icon: "📈",
    description: "Interpretá relaciones matemáticas y sus gráficos.",
    color: "bg-purple-100",
    topics: [
      { name: "Funciones lineales", description: "Rectas, pendientes y ordenadas.", subtopics: ["Concepto de función", "Pendiente", "Gráficos"] },
      { name: "Funciones cuadráticas", description: "Parábolas y ecuaciones cuadráticas.", subtopics: ["Vértice", "Raíces", "Representación gráfica"] },
    ],
  },
  estadistica: {
    name: "Estadística",
    icon: "📊",
    description: "Analizá datos y descubrí qué información nos cuentan.",
    color: "bg-green-100",
    topics: [
      { name: "Estadística descriptiva", description: "Organización y análisis de datos.", subtopics: ["Población y muestra", "Tablas de frecuencia", "Gráficos estadísticos"] },
      { name: "Medidas estadísticas", description: "Resumí conjuntos de datos.", subtopics: ["Media", "Mediana", "Moda"] },
    ],
  },
  aritmetica: {
    name: "Aritmética",
    icon: "🔢",
    description: "Dominá las operaciones y propiedades de los números.",
    color: "bg-yellow-100",
    topics: [
      { name: "Números", description: "Conocé los distintos conjuntos numéricos.", subtopics: ["Naturales", "Enteros", "Racionales"] },
      { name: "Operaciones", description: "Practicá cálculos y propiedades.", subtopics: ["Fracciones", "Potencias", "Raíces"] },
    ],
  },
  trigonometria: {
    name: "Trigonometría",
    icon: "📏",
    description: "Explorá los ángulos y las relaciones entre lados.",
    color: "bg-orange-100",
    topics: [
      { name: "Razones trigonométricas", description: "Seno, coseno y tangente.", subtopics: ["Seno", "Coseno", "Tangente"] },
      { name: "Triángulos", description: "Aplicaciones de la trigonometría.", subtopics: ["Triángulos rectángulos", "Teorema de Pitágoras", "Resolución de triángulos"] },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(subjects).map((slug) => ({
    slug,
  }));
}

const levels = ["Básico", "Intermedio", "Avanzado"];

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const subject = subjects[slug as keyof typeof subjects];

  if (!subject) notFound();

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black text-blue-950">
            Mate<span className="text-blue-600">Click</span>
          </Link>
          <Link href="/#materias" className="font-semibold text-blue-700 hover:text-blue-900">
            ← Todas las materias
          </Link>
        </div>
      </header>

      <section className="bg-blue-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <span className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl text-4xl ${subject.color}`}>
            {subject.icon}
          </span>
          <h1 className="mt-6 text-4xl font-black md:text-5xl">{subject.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            {subject.description}
          </p>
          <p className="mt-6 text-sm text-blue-200">
            Aprendé a tu ritmo. Elegí un tema y comenzá a explorar.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-bold uppercase tracking-widest text-blue-600">Contenido</p>
            <h2 className="mt-2 text-3xl font-black text-blue-950">
              Explorá los temas
            </h2>
          </div>
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            {subject.topics.length} temas disponibles
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {subject.topics.map((topic, index) => (
            <article key={topic.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-sm font-bold text-blue-600">
                TEMA {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-black text-blue-950">{topic.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {topic.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {levels.map((level) => (
                  <span key={level} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {level}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-400">
                  Contenidos
                </p>
                {topic.subtopics.map((subtopic) => (
                  <div key={subtopic} className="mb-2 flex items-center gap-2 text-sm text-slate-600">
                    <span className="text-blue-500">✓</span>
                    {subtopic}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
