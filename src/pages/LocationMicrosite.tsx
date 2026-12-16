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
    document.title = `24/7 Mobile Tyre Fitting ${location.name} (${location.postcodes}) | ASAP Mobile Tyres`;
    const metaDesc = document.querySelector('meta[name="description"]');
    const descText = `Fast 24/7 mobile tyre fitting & emergency puncture repairs in ${location.name} (${location.postcodes}) and along ${location.keyRoads}. Call ASAP Mobile Tyres on 0131 381 4940.`;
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
      name: `ASAP Mobile Tyres - ${location.name}`,
      url: `https://asapmobiletyres.co.uk/mobile-tyre-fitting-${location.slug}`,
      telephone: "+441313814940",
      priceRange: "}",
      description: `24/7 mobile tyre fitting, puncture repairs, and locking wheel nut removal in ${location.name} (${location.postcodes}) and along ${location.keyRoads}.`,
      areaServed: {
        "@type": "Place",
        name: `, ${location.region}`,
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
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="sticky top-0 z-50 bg-gray-900/95 border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl tracking-tight">
            ASAP <span className="text-red-500">Mobile Tyres</span>
          </Link>
          <a
            href="tel:01313814940"
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-lg text-sm sm:text-base"
          >
            Call 24/7: 0131 381 4940
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-14 sm:py-20 text-center">
        <span className="inline-block bg-red-600/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
          {location.region} â€¢ {location.postcodes}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-4">
          24/7 Mobile Tyre Fitting in{" "}
          <span className="text-red-500">{location.name}</span>
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg mb-8">
          Emergency tyre replacement, mobile puncture repairs, and locking wheel
          nut removal delivered straight to your vehicle in{" "}
          <strong>{location.name}</strong> ({location.postcodes}) and along{" "}
          <strong>{location.keyRoads}</strong>. Average arrival in 45â€“60 minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:01313814940"
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg text-lg"
          >
            Call Now: 0131 381 4940
          </a>
          <Link
            to="/#quote"
            className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-8 py-4 rounded-lg text-lg border border-gray-700"
          >
            Get a Fast Online Quote
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: `Emergency Call-Out in ${location.name}`,
            desc: `Rapid 24/7 roadside, home, or workplace dispatch anywhere in ${location.postcodes}.`,
          },
          {
            title: "Mobile Puncture Repairs",
            desc: "Permanent BS-standard repairs performed on your driveway or roadside without towing.",
          },
          {
            title: "Locking Wheel Nut Removal",
            desc: "Lost key or damaged bolt removed safely in minutes without harming your alloy wheels.",
          },
          {
            title: "All Tyre Brands Stocked",
            desc: "Budget, mid-range, run-flat, 4x4, and commercial van tyres fitted and balanced on-site.",
          },
        ].map((service) => (
          <div
            key={service.title}
            className="bg-gray-900 border border-gray-800 p-6 rounded-xl"
          >
            <h2 className="font-bold text-lg mb-2 text-white">{service.title}</h2>
            <p className="text-gray-400 text-sm">{service.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 border-t border-gray-800">
        <h3 className="text-xl font-bold mb-4">
          Nearby {location.region} Mobile Tyre Microsites
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {nearby.map((item) => (
            <Link
              key={item.slug}
              to={`/mobile-tyre-fitting-${item.slug}`}
              className="bg-gray-900 hover:bg-gray-800 border border-gray-800 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white transition"
            >
              Mobile Tyres {item.name}
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm px-4">
        <p>
          Â© {new Date().getFullYear()} ASAP Mobile Tyres â€¢{" "}
          asapmobiletyres.co.uk â€¢ 24/7 Dispatch: 0131 381 4940
        </p>
      </footer>
    </div>
  );
}
