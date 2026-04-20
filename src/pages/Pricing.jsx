import { useState } from 'react';

function Pricing() {
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      color: 'green',
      emoji: '🟢',
      name: 'Basic',
      tagline: 'New users exploring',
      price: '₹999',
      period: '/month',
      badge: null,
      features: [
        { text: '10 AI sessions per month', included: true },
        { text: 'Basic assessments', included: true },
        { text: 'Progress tracking', included: true },
        { text: 'Parent dashboard', included: false },
        { text: 'Mentor support', included: false },
        { text: 'Detailed analytics', included: false },
      ],
      ctaText: 'Get Started',
      ctaStyle: 'outlined-blue',
    },
    {
      color: 'blue',
      emoji: '🔵',
      name: 'Standard',
      tagline: 'Core students — best value',
      price: '₹1,499',
      period: '/month',
      badge: '⭐ Most Popular',
      highlighted: true,
      features: [
        { text: 'Unlimited AI sessions', included: true },
        { text: 'Concept mastery tracking', included: true },
        { text: 'Parent dashboard', included: true },
        { text: 'Progress tracking', included: true },
        { text: 'Priority doubt solving', included: true },
        { text: 'Mentor support', included: false },
      ],
      ctaText: 'Start Standard',
      ctaStyle: 'filled-blue',
    },
    {
      color: 'purple',
      emoji: '🟣',
      name: 'Premium',
      tagline: 'High-engagement learners',
      price: '₹2,499',
      period: '/month',
      badge: null,
      features: [
        { text: 'Everything in Standard', included: true },
        { text: '1-on-1 Mentor support', included: true },
        { text: 'Detailed analytics', included: true },
        { text: 'Priority doubt solving', included: true },
        { text: 'Parent reports & insights', included: true },
        { text: 'Early access to new features', included: true },
      ],
      ctaText: 'Go Premium',
      ctaStyle: 'outlined-purple',
    },
  ];

  const faqs = [
    {
      q: 'Can I switch plans later?',
      a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect from your next billing cycle.',
    },
    {
      q: 'Is there a free trial?',
      a: 'All plans come with a 7-day free trial. No credit card required to start.',
    },
    {
      q: 'What payment methods are accepted?',
      a: 'We accept UPI, Credit/Debit cards, and Net Banking. All payments are secured by Razorpay.',
    },
  ];

  const priceColors = {
    green: 'text-green-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
  };

  const ctaStyles = {
    'outlined-blue': 'border border-blue-500 text-blue-600 bg-white',
    'filled-blue': 'bg-blue-600 text-white',
    'outlined-purple': 'border border-purple-500 text-purple-600 bg-white',
  };

  return (
    <section className="page mx-auto max-w-6xl pb-24">
      <header className="bg-white px-5 pt-8 pb-4 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Choose Your Learning Plan</h1>
        <p className="mx-auto mt-2 max-w-sm text-xs text-gray-500">
          We charge a monthly subscription per student because value is delivered continuously through
          personalized learning, concept mastery progression, and ongoing feedback.
        </p>
      </header>

      <div className="mx-4 mt-4 flex flex-col gap-4 md:flex-row">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex-1 rounded-2xl bg-white p-6 shadow-md ${
              plan.highlighted ? 'border-2 border-blue-500 shadow-xl' : ''
            }`}
          >
            {plan.highlighted ? (
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
                {plan.badge}
              </span>
            ) : null}

            {plan.highlighted ? (
              <div className="-mx-6 -mt-6 mb-4 rounded-t-2xl bg-blue-600 px-6 py-3 text-center text-sm font-semibold text-white">
                {plan.name}
              </div>
            ) : null}

            {!plan.highlighted ? (
              <h2 className="text-xl font-bold text-gray-900">
                {plan.emoji} {plan.name}
              </h2>
            ) : (
              <h2 className="text-xl font-bold text-gray-900">
                {plan.emoji} {plan.name}
              </h2>
            )}

            <p className="mt-3 flex items-end gap-1">
              <span className={`text-4xl font-extrabold ${priceColors[plan.color]}`}>{plan.price}</span>
              <span className="pb-1 text-sm text-gray-500">{plan.period}</span>
            </p>
            <p className="mt-1 text-xs italic text-gray-500">{plan.tagline}</p>

            <ul className="mt-5 space-y-2">
              {plan.features.map((feature) => (
                <li key={feature.text} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className={feature.included ? 'text-green-600' : 'text-gray-400'}>
                    {feature.included ? '✅' : '❌'}
                  </span>
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`mt-6 w-full rounded-full py-3 text-sm font-semibold transition-all active:scale-95 ${ctaStyles[plan.ctaStyle]} ${
                plan.ctaStyle === 'filled-blue' ? 'hover:bg-blue-600' : 'hover:bg-gray-50'
              }`}
            >
              {plan.ctaText}
            </button>
          </article>
        ))}
      </div>

      <article className="mx-4 mt-6 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
        <h3 className="font-mono text-[11px] text-gray-500">📊 Pricing Health Indicators</h3>
        <ul className="mt-2 space-y-1 text-[11px] text-gray-500">
          <li>· High churn &gt;30% → improve onboarding experience</li>
          <li>· Low conversion &lt;20% → revisit pricing or extend trial</li>
          <li>· Parent dissatisfaction → improve dashboard clarity</li>
          <li>· Pricing complaints → reassess value-to-price ratio</li>
        </ul>
      </article>

      <section className="mx-4 mt-6">
        <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <div className="mt-3 space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openFaq === index;

            return (
              <article key={item.q} className="rounded-xl border bg-white p-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-3 text-left transition-all active:scale-95"
                >
                  <span className="text-sm font-semibold text-gray-800">{item.q}</span>
                  <span
                    className={`text-lg text-gray-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-3 text-sm text-gray-600">{item.a}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

    </section>
  );
}

export default Pricing;
