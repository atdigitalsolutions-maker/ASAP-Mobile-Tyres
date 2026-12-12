import { Link } from "react-router-dom";

const location = {
  id: "Edinburgh-station-road",
  name: "ASAP Mobile Tyres Ã¢â‚¬â€ Edinburgh",
  address: "Edinburgh & The Lothians",
  city: "Edinburgh",
  postcode: "",
  phone: "0131 381 4940",
  mapUrl: "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2239.8770761008627!2d-4.1090357236173025!3d55.847447773119384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x488841f91f1a10f9%3A0x5a8ab73cabc54922!2sSlick%20Mobile%20Tyres!5e0!3m2!1sen!2suk!4v1788333739415!5m2!1sen!2suk",
  image:
    "https://readdy.ai/api/search-image?query=Commercial%20tyre%20fitting%20depot%20premises%20on%20Station%20Road%20Edinburgh%20East%20Edinburgh%2C%20single%20storey%20garage%20workshop%20with%20signage%20and%20parked%20van%2C%20urban%20street%20scene%2C%20daytime%2C%20clean%20professional%20real%20estate%20photography%20style%2C%20warm%20natural%20lighting%2C%20muted%20earth%20tones%2C%20suburban%20Edinburgh%20neighbourhood&width=640&height=400&seq=locrupert&orientation=landscape&nocache=true",
  hours: [
    { day: "Open 24 Hours", time: "7 Days a Week" },
  ],
  description:
    "Our Edinburgh depot on Station Road in Edinburgh, just off the M8 motorway. Fully stocked with premium and budget tyre brands. Emergency same-day fitting available with easy access from across the city centre.",
};

const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.asapmobiletyres.co.uk";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair",
      "@id": `${SITE_URL}/#localbusiness`,
      name: location.name,
      image: location.image,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address,
        addressLocality: location.city,
        postalCode: location.postcode,
        addressCountry: "GB",
      },
      telephone: location.phone,
      url: SITE_URL,
      hasMap: "https://www.google.com/maps/place/?q=place_id:0x488841f91f1a10f9:0x5a8ab73cabc54922",
      geo: {
        "@type": "GeoCoordinates",
        latitude: "55.8474477",
        longitude: "-4.1090357",
      },
      sameAs: [
        "https://www.facebook.com/profile.php?id=61571859642813",
        "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      priceRange: "Ã‚Â£Ã‚Â£",
      areaServed: [
        { "@type": "City", name: "Edinburgh" },
        { "@type": "City", name: "Paisley" },
        { "@type": "City", name: "East Kilbride" },
        { "@type": "City", name: "Cumbernauld" },
        { "@type": "City", name: "Hamilton" },
        { "@type": "City", name: "Motherwell" },
        { "@type": "City", name: "Coatbridge" },
        { "@type": "City", name: "Airdrie" },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "248",
        bestRating: "5",
        worstRating: "1",
      },
      review: [
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Alistair MacLeod" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
          "reviewBody": "Had a blowout on the M8 near Townhead at 6 in the morning. Phoned Slick and they were with me in under an hour. Proper lifesaver, can't thank them enough.",
          "datePublished": "2026-07-26"
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Nicola Fraser" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
          "reviewBody": "Two new Pirellis fitted on the driveway in 40 minutes flat. Price was spot on Ã¢â‚¬â€ nearly Ã‚Â£60 cheaper than Kwik Fit.",
          "datePublished": "2026-07-09"
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Pauline O'Donnell" },
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
          "reviewBody": "Third time using Slick now and they never disappoint. Full set of Goodyear all-seasons on my XC40 fitted on my driveway in Partick.",
          "datePublished": "2026-05-22"
        }
      ],
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE_URL}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Locations",
          "item": `${SITE_URL}/locations`
        }
      ]
    },
  ],
};

export default function LocationsPage() {
  return (
    <div className="w-full min-w-[320px] bg-white">
      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>

      {/* Hero */}
      <section className="relative w-full bg-gray-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://readdy.ai/api/search-image?query=Aerial%20view%20of%20Edinburgh%20city%20centre%20Scotland%20at%20golden%20hour%2C%20urban%20landscape%20with%20historic%20and%20modern%20buildings%2C%20river%20Clyde%2C%20warm%20amber%20lighting%2C%20cinematic%20photography%20style%2C%20muted%20earth%20tones&width=1000&height=429&seq=lochero&orientation=landscape"
            alt="Edinburgh aerial view"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/70 via-gray-950/80 to-gray-950" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">
              Home
            </Link>
            <i className="ri-arrow-right-s-line text-xs"></i>
            <span className="text-white">Locations</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-2xl">
            Our Edinburgh Depot
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed">
            Our fully equipped tyre fitting centre in Edinburgh, Edinburgh serving the city and surrounding areas.
            Visit us in person or book mobile fitting Ã¢â‚¬â€ we come to you anywhere in Edinburgh.
          </p>
        </div>
      </section>

      {/* Location */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
            {/* Image + Map */}
            <div>
              <div className="rounded-xl overflow-hidden border border-gray-100 mb-4">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-64 md:h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-gray-100 h-64 md:h-72">
                <iframe
                  src={location.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map showing ${location.address}`}
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            {/* Info */}
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-red-500 mb-3">
                Our Depot
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {location.name}
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8">
                {location.description}
              </p>

              {/* Address */}
              <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl mb-5">
                <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-full shrink-0">
                  <i className="ri-map-pin-line text-white"></i>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Address</p>
                  <p className="text-sm text-gray-600">
                    {location.address}
                    <br />
                    {location.city}, {location.postcode}
                    <br />
                    United Kingdom
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl mb-5">
                <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-full shrink-0">
                  <i className="ri-phone-line text-white"></i>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Phone</p>
                  <a
                    href={`tel:${location.phone.replace(/\s/g, "")}`}
                    className="text-sm text-gray-600 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    {location.phone}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl mb-8">
                <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-full shrink-0">
                  <i className="ri-time-line text-white"></i>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Opening Hours</p>
                  <div className="flex flex-col gap-1.5">
                    {location.hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-gray-600">{h.day}</span>
                        <span className="text-gray-900 font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-direction-line"></i>
                  Get Directions
                </a>
                <a
                  href={`tel:${location.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-400 text-gray-900 text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-phone-line"></i>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service area CTA */}
      <section className="w-full py-16 md:py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Mobile Fitting Coverage
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
              Can&apos;t make it to the depot? Our mobile vans cover all of Edinburgh and
              surrounding areas Ã¢â‚¬â€ home, office or roadside.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              "Edinburgh City",
              "East End",
              "West End",
              "South Side",
              "North Edinburgh",
              "Paisley",
              "East Kilbride",
              "Cumbernauld",
              "Hamilton",
              "Motherwell",
              "Coatbridge",
              "Airdrie",
            ].map((area) => (
              <div
                key={area}
                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-gray-300 text-sm py-3 px-4 rounded-lg transition-colors"
              >
                <i className="ri-map-pin-line text-red-500 text-xs"></i>
                {area}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="tel:0131 381 4940"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-7 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              Call to Book
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}