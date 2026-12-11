import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { areas } from "@/mocks/areas";

const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.expressfitmobiletyres.co.uk";

export default function AreasPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return areas;
    const q = query.toLowerCase();
    return areas.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="w-full min-w-[320px] bg-white">
      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "name": "Mobile Tyre Fitting Coverage Areas | Express Fit Mobile Tyres",
              "description": "Discover all areas covered by Express Fit Mobile Tyres across Edinburgh and Central Scotland. Mobile tyre fitting at your home, office or roadside across 12 locations.",
              "url": `${import.meta.env.VITE_SITE_URL ?? "https://www.expressfitmobiletyres.co.uk"}/areas`,
              "publisher": {
                "@type": "Organization",
                "name": "Express Fit Mobile Tyres",
                "url": import.meta.env.VITE_SITE_URL ?? "https://www.expressfitmobiletyres.co.uk"
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": `${import.meta.env.VITE_SITE_URL ?? "https://www.expressfitmobiletyres.co.uk"}/`
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Coverage Areas",
                  "item": `${import.meta.env.VITE_SITE_URL ?? "https://www.expressfitmobiletyres.co.uk"}/areas`
                }
              ]
            }
          ]
        })}
      </script>

      {/* Hero */}
      <section className="relative w-full bg-gray-950 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://readdy.ai/api/search-image?query=Aerial%20view%20of%20Edinburgh%20and%20surrounding%20areas%20Scotland%2C%20motorway%20network%20connecting%20suburbs%20and%20towns%2C%20green%20landscape%20with%20urban%20sprawl%2C%20daytime%20aerial%20photography%2C%20muted%20earth%20tones%2C%20clean%20professional%20style%2C%20Scottish%20central%20belt%20geography%2C%20natural%20lighting%2C%20city%20and%20countryside%20blend&width=1000&height=357&seq=areashero&orientation=landscape"
            alt="Edinburgh coverage area map aerial view"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-950/90 to-gray-950" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">
              Home
            </Link>
            <i className="ri-arrow-right-s-line text-xs"></i>
            <span className="text-white">Coverage Areas</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-2xl">
            Areas We Cover
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed mb-8">
            From our Edinburgh depot in Baillieston, our mobile fitting vans cover the entire Greater Edinburgh
            area and beyond. Every area gets dedicated local service.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 max-w-md">
            <div className="relative w-full">
              <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search areas..."
                className="w-full rounded-full border border-gray-700 bg-white/5 text-white text-sm pl-10 pr-5 py-3 placeholder-gray-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none transition-all"
              />
            </div>
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((area) => (
              <Link
                key={area.slug}
                to={`/areas/${area.slug}`}
                className="group rounded-xl overflow-hidden border border-gray-100 bg-gray-50 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={area.image}
                    alt={area.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="inline-flex items-center gap-1 bg-white/90 text-gray-900 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                      <i className="ri-map-pin-line text-red-500"></i>
                      {area.population}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                    {area.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                    {area.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {area.keywords.slice(0, 3).map((kw) => (
                      <span
                        key={kw}
                        className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md"
                      >
                        {kw.split(" ").slice(0, 2).join(" ")}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-red-600">
                    <span>View area page</span>
                    <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <i className="ri-map-pin-line text-4xl text-gray-300 mb-4 block"></i>
              <p className="text-gray-500 text-sm">No areas match your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-14 md:py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Do not See Your Area?
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto mb-8">
            We cover a much wider area than listed above. If you are in or around Edinburgh,
            chances are we can reach you. Give us a call to confirm.
          </p>
          <a
            href="tel:0131 381 2432"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-phone-line"></i>
            Call 0131 381 2432
          </a>
        </div>
      </section>
    </div>
  );
}