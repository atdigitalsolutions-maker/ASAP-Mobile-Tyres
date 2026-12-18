import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { locationMicrosites } from "../data/locations";

export default function LocationMicrosite() {
  const { slug } = useParams<{ slug: string }>();
  const cleanSlug = slug?.replace(/^mobile-tyre-fitting-/, "") || "";
  const location =
    locationMicrosites.find((loc) => loc.slug === cleanSlug) ||
    locationMicrosites[0];

  const nearby = locationMicrosites
    .filter((loc) => loc.region === location.region && loc.slug !== location.slug)
    .slice(0, 12);

  useEffect(() => {
    const pageTitle = `24/7 Emergency Mobile Tyre Call-Out __NAME__ (__POSTCODES__) | ASAP Mobile Tyres`
      .replace(/__NAME__/g, location.name)
      .replace(/__POSTCODES__/g, location.postcodes);
    const descText = `Urgent 24/7 roadside tyre replacement & emergency blowout assistance in __NAME__ (__POSTCODES__) and __ROADS__. Fast arrival. Call ASAP Mobile Tyres: 0131 381 4940.`
      .replace(/__NAME__/g, location.name)
      .replace(/__POSTCODES__/g, location.postcodes)
      .replace(/__ROADS__/g, location.keyRoads);

    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", descText);
    }

    const existingSchema = document.getElementById("microsite-autorepair-schema");
    if (existingSchema) existingSchema.remove();
    const script = document.createElement("script");
    script.id = "microsite-autorepair-schema";
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoRepair",
      name: `ASAP Mobile Tyres - ${location.name} (24/7 Emergency Roadside & Motorway Breakdown)`,
      url: `https://asapmobiletyres.co.uk/mobile-tyre-fitting-${location.slug}`,
      telephone: "+441313814940",
      priceRange: "$$",
      description: descText,
      areaServed: {
        "@type": "Place",
        name: `${location.name}, ${location.region}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: location.name,
          addressRegion: location.region,
          postalCode: location.postcodes,
          addressCountry: "GB"
        }
      },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59"
      }]
    });
    document.head.appendChild(script);
    window.scrollTo(0, 0);
  }, [location]);

  const heroCopy = `Stranded with a sudden blowout, flat tyre, or snapped wheel bolt in __NAME__ (__POSTCODES__) or along __ROADS__? Our rapid-response emergency vans dispatch immediately day or night.`
    .replace(/__NAME__/g, location.name)
    .replace(/__POSTCODES__/g, location.postcodes)
    .replace(/__ROADS__/g, location.keyRoads);

  const services = [
    {
      title: `Rapid 30-45 Min Emergency Dispatch`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Priority roadside call-out across __NAME__ (__POSTCODES__) and surrounding commuter routes.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
    {
      title: `Night, Weekend & Holiday Cover`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Round-the-clock 24/7 emergency technicians ready when high-street tyre depots are closed.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
    {
      title: `Emergency Locking Nut Extraction`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Lost key or seized wheel bolt removed fast at the roadside without towing your car.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
    {
      title: `Immediate On-Board Tyre Stock`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Popular car, run-flat, and van tyre sizes carried in our vans for instant roadside fitting.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="sticky top-0 z-50 bg-gray-950 border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl tracking-tight">
            ASAP <span className="text-red-500">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/guides" className="text-sm text-gray-300 hover:text-white hidden sm:inline">
              Guides
            </Link>
            <a
              href="tel:0131 381 4940"
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-sm sm:text-base"
            >
              Call 24/7: 0131 381 4940
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-14 sm:py-20 text-center">
        <span className="inline-block bg-red-600/20 text-red-300 border-red-500/30 border px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
          24/7 Emergency Roadside & Motorway Breakdown | {location.region} ({location.postcodes})
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-4">
          24/7 Emergency Tyre Call-Out in <span className="text-red-500">{location.name}</span>
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg mb-8">
          {heroCopy}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:0131 381 4940"
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-xl text-lg"
          >
            Call Now: 0131 381 4940
          </a>
          <Link
            to="/#quote"
            className="bg-gray-900 border-gray-800 hover:bg-gray-800 text-white font-semibold px-8 py-4 rounded-xl text-lg border"
          >
            Get a Fast Online Quote
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-gray-900 border-gray-800 border p-6 rounded-xl"
          >
            <h2 className="font-bold text-lg mb-2 text-white">{service.title}</h2>
            <p className="text-gray-400 text-sm">{service.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 border-t border-gray-800">
        <h3 className="text-xl font-bold mb-4">
          Nearby {location.region} Mobile Tyre Locations
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {nearby.map((item) => (
            <Link
              key={item.slug}
              to={`/mobile-tyre-fitting-${item.slug}`}
              className="bg-gray-900 border-gray-800 hover:bg-gray-800 border px-3 py-2 rounded-xl text-sm text-gray-300 hover:text-white transition"
            >
              Mobile Tyres {item.name}
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm px-4">
        <p>
          (c) {new Date().getFullYear()} ASAP Mobile Tyres | asapmobiletyres.co.uk | 24/7 Dispatch: 0131 381 4940
        </p>
      </footer>
    </div>
  );
}