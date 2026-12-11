import { Link } from "react-router-dom";

const location = {
  name: "Express Fit Mobile Tyres — Edinburgh",
  address: "18 Station Rd, Baillieston",
  city: "Edinburgh",
  postcode: "G69 7UF",
  phone: "0131 381 2432",
  mapUrl: "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
  image:
    "https://readdy.ai/api/search-image?query=Commercial%20tyre%20fitting%20depot%20premises%20on%20Station%20Road%20Baillieston%20East%20Edinburgh%2C%20single%20storey%20garage%20workshop%20with%20signage%20and%20parked%20van%2C%20urban%20street%20scene%2C%20daytime%2C%20clean%20professional%20real%20estate%20photography%20style%2C%20warm%20natural%20lighting%2C%20muted%20earth%20tones%2C%20suburban%20Edinburgh%20neighbourhood&width=600&height=400&seq=locruperthome&orientation=landscape&nocache=true",
};

export default function Locations() {
  return (
    <section id="locations" className="w-full py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-red-500 mb-3">
            Find Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Edinburgh Location
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Our fully equipped depot in Baillieston, Edinburgh serving the city and surrounding areas. Visit us or
            we&apos;ll come to you — home, office or roadside.
          </p>
        </div>

        {/* Card */}
        <div className="max-w-md mx-auto mb-10">
          <div className="group rounded-xl overflow-hidden border border-gray-100 bg-gray-50 hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative h-52 md:h-60 overflow-hidden">
              <img
                src={location.image}
                alt={location.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  <i className="ri-store-2-line"></i>
                  {location.postcode}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 md:p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{location.name}</h3>
              <div className="flex flex-col gap-2.5 mb-5">
                <div className="flex items-start gap-3 text-gray-600 text-sm">
                  <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                    <i className="ri-map-pin-line text-red-500"></i>
                  </div>
                  <span>
                    {location.address}
                    <br />
                    {location.city}, {location.postcode}
                  </span>
                </div>
                <a
                  href={`tel:${location.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-gray-600 text-sm hover:text-red-600 transition-colors cursor-pointer"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-phone-line text-red-500"></i>
                  </div>
                  {location.phone}
                </a>
              </div>

              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-red-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-direction-line"></i>
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/locations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-red-600 transition-colors cursor-pointer"
          >
            View full location page with map
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}