import Navbar from './components/Navbar';

const sections = [
  {
    id: 'home',
    eyebrow: 'Build faster',
    title: 'A responsive React + Tailwind navbar that scales from mobile to desktop.',
    description:
      'This demo pairs a sticky transparent navbar with a compact mobile drawer, clean desktop navigation, and clear call-to-action buttons.',
  },
  {
    id: 'features',
    eyebrow: 'Features',
    title: 'Designed for modern product landing pages.',
    description:
      'Use the navbar component as a starting point for SaaS homepages, dashboards, portfolios, or marketing sites.',
  },
  {
    id: 'pricing',
    eyebrow: 'Pricing',
    title: 'Easy to customize.',
    description:
      'Swap labels, links, brand colors, and buttons without changing the responsive behavior.',
  },
  {
    id: 'about',
    eyebrow: 'About',
    title: 'Built with accessibility in mind.',
    description:
      'The mobile toggle includes labels and state attributes, and the layout keeps tap targets large on small screens.',
  },
  {
    id: 'contact',
    eyebrow: 'Contact',
    title: 'Ready for your next landing page.',
    description:
      'Drop the navbar into any React app with Tailwind and adjust the links to match your routes or page sections.',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main>
        {sections.map((section, index) => (
          <section
            id={section.id}
            key={section.id}
            className="mx-auto flex min-h-[70vh] max-w-6xl scroll-mt-28 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-brand/80">
                {section.eyebrow}
              </p>
              <h1
                className={`text-4xl font-semibold tracking-tight text-white sm:text-5xl ${
                  index === 0 ? 'lg:text-6xl' : 'lg:text-5xl'
                }`}
              >
                {section.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">{section.description}</p>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
