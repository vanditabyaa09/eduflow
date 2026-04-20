import { Link } from 'react-router-dom';
import TopNav from '../components/TopNav';

function PricingCard({ name, price, summary, highlighted = false }) {
  return (
    <article
      className={`rounded-2xl bg-white p-6 shadow-md ${
        highlighted ? 'border-2 border-[#3B82F6] ring-2 ring-[#3B82F6]/10' : 'border border-gray-200'
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">{name}</h3>
        {highlighted ? (
          <span className="rounded-full bg-[#3B82F6]/10 px-3 py-1 text-xs font-semibold text-[#3B82F6]">
            Most Popular
          </span>
        ) : null}
      </div>
      <p className="mb-4 text-3xl font-extrabold text-gray-900">{price}</p>
      <p className="mb-6 min-h-16 whitespace-pre-line text-sm text-gray-600">{summary}</p>
      <button
        type="button"
        className={`w-full rounded-full px-4 py-3 text-sm font-semibold ${
          highlighted ? 'bg-[#3B82F6] text-white' : 'bg-gray-100 text-gray-800'
        }`}
      >
        Choose Plan
      </button>
    </article>
  );
}

function Landing() {
  const plans = [
    {
      name: 'Basic',
      price: '₹999/mo',
      summary: 'Core AI lessons\nPractice quizzes\nWeekly progress report',
    },
    {
      name: 'Standard',
      price: '₹1,499/mo',
      summary: 'Everything in Basic\nPriority doubt solving\nParent performance insights',
      highlighted: true,
    },
    {
      name: 'Premium',
      price: '₹2,499/mo',
      summary: 'Everything in Standard\n1:1 mentor check-ins\nAdvanced mastery analytics',
    },
  ];

  return (
    <div className="page bg-background text-gray-900">
      <TopNav />

      <section className="min-h-screen w-full px-6 py-12 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row">
          <div className="w-full lg:w-3/5">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#3B82F6]">
              🚀 AI-Powered Learning Platform
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Learn Smarter with{' '}
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
                AI-Powered
              </span>{' '}
              Personalized Education
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-gray-600">
              Personalized learning paths, instant doubt solving, and real-time progress tracking
              {' '}— built for Class 6–10 students across India.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                to="/onboarding"
                className="inline-flex items-center justify-center rounded-full bg-[#3B82F6] px-8 py-4 text-base font-semibold text-white shadow-md transition-all hover:bg-blue-600 active:scale-95"
              >
                Start Learning Free →
              </Link>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-gray-300 px-8 py-4 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-95"
              >
                See How It Works
              </button>
            </div>

            <p className="mt-5 text-sm font-medium text-gray-500">
              ⭐ Trusted by 10,000+ students across India
            </p>
          </div>

          <div className="relative w-full lg:w-2/5">
            <div className="relative mx-auto max-w-md">
              <article className="relative z-20 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gray-100 transition-shadow hover:shadow-2xl">
                <h3 className="mb-4 text-sm font-semibold text-gray-700">📊 Weekly Progress</h3>
                <div className="flex h-36 items-end gap-3 rounded-xl bg-gray-50 p-4">
                  <div className="w-8 rounded-t-md bg-blue-300" style={{ height: '35%' }} />
                  <div className="w-8 rounded-t-md bg-blue-400" style={{ height: '55%' }} />
                  <div className="w-8 rounded-t-md bg-blue-500" style={{ height: '45%' }} />
                  <div className="w-8 rounded-t-md bg-blue-600" style={{ height: '75%' }} />
                  <div className="w-8 rounded-t-md bg-blue-700" style={{ height: '60%' }} />
                </div>
              </article>

              <article className="relative -mt-8 ml-10 rotate-2 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gray-100 transition-shadow hover:shadow-2xl">
                <h3 className="mb-3 text-sm font-semibold text-gray-700">💬 AI Doubt Solver</h3>
                <div className="space-y-2 rounded-xl bg-gray-50 p-3 text-xs text-gray-700">
                  <p className="w-fit rounded-lg bg-blue-100 px-3 py-2">How to solve x + 7 = 15?</p>
                  <p className="w-fit rounded-lg bg-purple-100 px-3 py-2">
                    Subtract 7 from both sides, so x = 8.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900">Everything you need to excel</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="cursor-pointer rounded-2xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl">
                🎯
              </div>
              <h3 className="text-xl font-bold text-gray-900">Personalized Learning Paths</h3>
              <p className="mt-3 text-gray-600">
                AI maps your weak areas and builds a custom study plan just for you
              </p>
            </article>
            <article className="cursor-pointer rounded-2xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-xl">
                💬
              </div>
              <h3 className="text-xl font-bold text-gray-900">Instant Doubt Solving</h3>
              <p className="mt-3 text-gray-600">
                Ask any question, get step-by-step AI explanations instantly, 24/7
              </p>
            </article>
            <article className="cursor-pointer rounded-2xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl">
                📈
              </div>
              <h3 className="text-xl font-bold text-gray-900">Progress Tracking</h3>
              <p className="mt-3 text-gray-600">
                Visual dashboards for students and parents to track mastery over time
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
          <p className="mt-3 max-w-4xl text-sm text-gray-500">
            We charge a monthly subscription per student because value is delivered continuously
            through personalized learning, concept mastery progression, and ongoing feedback.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                price={plan.price}
                summary={plan.summary}
                highlighted={plan.highlighted}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/pricing" className="text-base font-semibold text-[#3B82F6]">
              View full pricing →
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-gray-100 px-6 py-8 text-center text-sm text-gray-600">
        AI Native School © 2025 · Built for India's next generation of learners
      </footer>

    </div>
  );
}

export default Landing;
