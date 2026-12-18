import { Link } from "react-router-dom";
import { locationMicrosites } from "../data/locations";

export default function LocationDirectory() {
  const regions = ["Edinburgh", "West Lothian", "Midlothian", "East Lothian"] as const;
  return (
    <section className="bg-gray-950 text-white py-16 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-2">
          Areas We Cover Across Edinburgh & The Lothians
        </h2>
        <p className="text-gray-400 text-center mb-10 text-sm sm:text-base">
          Click any town or district below for 24/7 local mobile tyre fitting & roadside call-out (0131 381 4940)
        </p>
        <div className="mb-12 bg-gray-900 border-gray-800 border rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"><div><h3 className="text-lg font-bold text-white">Tyre Safety Guides &amp; Mobile Services</h3><p className="text-gray-400 text-sm">Read our guides on UK 1.6mm tread law, BSAU159 puncture repairs, run-flats, and locking wheel nut removal.</p></div><Link to="/guides" className="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2.5 rounded-xl text-sm whitespace-nowrap">Browse Guides &amp; Services</Link></div>
          <div className="space-y-10">
          {regions.map((region) => (
            <div key={region}>
              <h3 className="text-lg font-bold text-red-500 mb-3 border-b border-gray-800 pb-2">
                {region} Mobile Tyre Fitting
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {locationMicrosites
                  .filter((loc) => loc.region === region)
                  .map((loc) => (
                    <Link
                      key={loc.slug}
                      to={`/mobile-tyre-fitting-${loc.slug}`}
                      className="bg-gray-900 hover:bg-gray-800 border border-gray-800 px-3 py-2 rounded text-xs sm:text-sm text-gray-300 hover:text-white transition truncate"
                    >
                      {loc.name}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      <div className="mt-12 pt-8 border-t border-gray-800 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gray-400"><Link to="/about" className="hover:text-white">About Us</Link><Link to="/recent-jobs" className="hover:text-white">Recent Local Jobs</Link><Link to="/guides" className="hover:text-white">Tyre Guides</Link><Link to="/tools/tyre-size-calculator" className="hover:text-white">Tyre Size Calculator</Link><Link to="/areas" className="hover:text-white">All 100 Areas</Link><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link><Link to="/terms" className="hover:text-white">Terms of Service</Link></div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center space-y-2"><p className="text-white font-bold text-base">ASAP Mobile Tyres</p><p className="text-gray-300 text-sm">12a Dryden Rd, Loanhead, EH20 9LZ | Tel: <a href="tel:0131 381 4940" className="text-red-500 font-semibold hover:underline">0131 381 4940</a> | Email: <a href="mailto:admin@asapmobiletyres.co.uk" className="text-red-500 font-semibold hover:underline">admin@asapmobiletyres.co.uk</a></p></div>
        </div>
    </section>
  );
}
