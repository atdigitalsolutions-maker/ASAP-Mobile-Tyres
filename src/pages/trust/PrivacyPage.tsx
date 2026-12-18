import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function PrivacyPage() {
  useEffect(() => {
    document.title = "Privacy Policy | ASAP Mobile Tyres";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-gray-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">ASAP <span className="text-red-500">Mobile Tyres</span></Link>
          <a href="tel:0131 381 4940" className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-sm">Call 24/7: 0131 381 4940</a>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm space-y-6">
          <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
          <p className="text-sm text-gray-500">Last updated: 2026 | ASAP Mobile Tyres (asapmobiletyres.co.uk)</p>
          <h2 className="text-xl font-bold">1. Information We Collect</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            When you request a mobile tyre quote, book an emergency call-out, or contact ASAP Mobile Tyres by telephone (0131 381 4940) or online form, we collect only the details required to fulfil your service: your name, contact phone number, vehicle registration or tyre size, and fitting location address or GPS coordinates.
          </p>
          <h2 className="text-xl font-bold">2. How We Use Your Information</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            We use your personal information solely to verify tyre fitment specifications, dispatch a mobile fitting technician to your location in Edinburgh & The Lothians, issue payment receipts or VAT invoices, and respond to warranty or customer service enquiries. We never sell or rent customer data to third parties.
          </p>
          <h2 className="text-xl font-bold">3. Data Retention &amp; Your Rights</h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            We retain booking and invoice records only as long as necessary for accounting, warranty, and legal compliance. You may request access to, correction of, or deletion of your contact records at any time by emailing admin@asapmobiletyres.co.uk.
          </p>
        </div>
      </main>
    </div>
  );
}