const pricing = [
  {
    title: "Standard",
    price: " - 49",
    per: "per tyre",
    desc: "Great for everyday cars and straightforward replacements.",
    features: [
      "Up to 215 width tyre",
      "All standard passenger cars",
      "Fitting & balancing included",
      "Old tyre disposal included",
      "On-site in 1 hour",
    ],
    highlight: false,
  },
  {
    title: "Performance",
    price: " - 69",
    per: "per tyre",
    desc: "For performance vehicles, wider tyres and specialist brands.",
    features: [
      "Up to 275 width tyre",
      "SUVs, sports cars & estates",
      "Fitting & balancing included",
      "Old tyre disposal included",
      "Priority same-day slot",
    ],
    highlight: true,
  },
  {
    title: "Fleet",
    price: "POA",
    per: "per vehicle",
    desc: "Custom pricing and dedicated account management for businesses.",
    features: [
      "4+ vehicles",
      "Bulk discount pricing",
      "Dedicated account manager",
      "Monthly invoicing",
      "Priority fleet scheduling",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-base mt-4 max-w-md mx-auto">
            No hidden charges, no surprises. The price you see is the price you pay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricing.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-2xl p-8 flex flex-col gap-5 relative ${
                plan.highlight
                  ? "bg-red-600 text-white"
                  : "bg-stone-50 text-gray-900"
              }`}
            >
              {plan.highlight && (
                <span className="absolute top-6 right-6 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <div>
                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${plan.highlight ? "text-white/60" : "text-gray-400"}`}>
                  {plan.title}
                </p>
                <div className="flex items-end gap-1">
                  <span className={`text-5xl font-extrabold ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm mb-2 ${plan.highlight ? "text-white/60" : "text-gray-400"}`}>
                    {plan.per}
                  </span>
                </div>
                <p className={`text-sm mt-3 leading-relaxed ${plan.highlight ? "text-white/75" : "text-gray-500"}`}>
                  {plan.desc}
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2.5 text-sm ${plan.highlight ? "text-white/85" : "text-gray-600"}`}>
                    <i className={`ri-checkbox-circle-line flex-shrink-0 ${plan.highlight ? "text-white" : "text-red-500"}`}></i>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`w-full text-center font-semibold text-sm py-3.5 rounded-xl cursor-pointer whitespace-nowrap transition-colors ${
                  plan.highlight
                    ? "bg-white text-red-600 hover:bg-red-50"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
