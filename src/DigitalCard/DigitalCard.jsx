import React, { useState, useEffect } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaGlobe, FaCopy, FaPhoneAlt } from "react-icons/fa";
import { QRCodeCanvas } from "qrcode.react";
import logo from '../assets/img39.jpg'
function DigitalCard() {
  const [flipped, setFlipped] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert(`${text} copied to clipboard!`);
  };
const vCard = `
Name:Suresh Patel
Company Name:Shreya Water Tech LLP
Contact No:+919898406504
Email:seapuremkt@gmail.com
Website URL:https://digital-card-eight-mu.vercel.app/
`;
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = flipped ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setFlipped(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [flipped]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0f7ff] to-[#f0fcff] flex items-center justify-center md:px-4 md:py-8">
      <div className="w-full max-w-[850px] bg-white md:rounded-3xl shadow-xl border border-blue-200 overflow-hidden relative">

        {/* Decorative Water Glows */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl pointer-events-none"></div>

        {/* HEADER */}
        <div className="flex flex-col items-center sm:flex-row sm:items-start sm:justify-between p-8 gap-6 bg-gradient-to-r from-white to-[#e0f7ff] border-b border-blue-200">
          <img
            src={logo}
            alt="Shreya Water Tech LLP Logo"
            className="w-50 h-32 rounded-2xl border border-blue-100 shadow-lg object-cover mx-auto sm:mx-0"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mt-4 sm:mt-0">Shreya Water Tech LLP</h1>
            <p className="text-blue-500 uppercase tracking-widest mt-1 text-sm sm:text-base">
              Industrial & Domestic RO Solutions
            </p>
            <p className="text-blue-700 mt-2 text-sm sm:text-base">
              Plot No-1, Price Industrial, Kuha-Kothiya Road, Near Shreenath Weight Bridge, Kuha
            </p>
          </div>
        </div>

        {/* CONTACT INFO */}
        <div className="p-8 space-y-6 text-blue-900">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Primary contact card */}
            <div className="sm:col-span-1 bg-blue-50 p-7 rounded-xl border border-blue-100">
              <h3 className="text-sm font-semibold text-blue-500 uppercase mb-2">Primary Contact</h3>
              <div className="flex items-center gap-3">
                <div>
                  <div className="text-blue-900 font-bold text-lg">Suresh Patel</div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <a href="tel:+919898406504" className="w-full inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition">
                  <FaPhoneAlt />
                  <span>+91 98984 06504</span>
                </a>
                <a href="tel:+919898228284" className="w-full inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition">
                  <FaPhoneAlt />
                  <span>+91 98982 28284</span>
                </a>
              </div>
            </div>

            {/* Details */}
            <div className="sm:col-span-2 bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h3 className="text-sm font-semibold text-blue-500 uppercase mb-4">Contact Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <FaEnvelope className="text-blue-500 mt-1" />
                  <div>
                    <div className="text-blue-900 font-medium">Emails</div>
                    <a href="mailto:seapuremkt@gmail.com" className="text-sm text-blue-700 hover:underline block">seapuremkt@gmail.com</a>
                    <a href="mailto:patelsuresh921@gmail.com" className="text-sm text-blue-700 hover:underline block mt-1">patelsuresh921@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-blue-500 mt-1" />
                  <div>
                    <div className="text-blue-900 font-medium">Address</div>
                    <div className="text-sm text-blue-700">Plot No-1, Price Industrial, Kuha-Kothiya Road, Near Shreenath Weight Bridge, Kuha</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaGlobe className="text-blue-500 mt-1" />
                  <div>
                    <div className="text-blue-900 font-medium">Website</div>
                    <a href="https://www.shreyaenterprise.net" target="_blank" rel="noreferrer" className="text-sm text-blue-700 hover:underline">www.shreyaenterprise.net</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-blue-500 mt-1" />
                  <div>
                    <div className="text-blue-900 font-medium">Other Contacts</div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button onClick={() => copyToClipboard('+91 6354906034')} className="text-sm text-blue-900 bg-blue-100 px-3 py-1 rounded-md hover:bg-blue-200 transition">+91 63549 06034</button>
                      <button onClick={() => copyToClipboard('+91 7383221905')} className="text-sm text-blue-900 bg-blue-100 px-3 py-1 rounded-md hover:bg-blue-200 transition">+91 73832 21905</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="p-8 bg-blue-50 border-t border-blue-100 text-blue-900">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6">Import All Domestic & Industrial RO Parts</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "Inline Filter", "Alkaline Filter", "B12 Copper Filter", "Mineral Cartridges",
              "Filter Housing", "RO Pipe - 1/4, 3/8", "Member Housing Adaptor",
              "SMPS", "All Type RO Stand", "Custom Industrial RO Solutions",
              "Domestic RO System Setup", "Maintenance & Spare Parts"
            ].map((item, idx) => (
              <div key={idx} className="bg-white hover:bg-blue-100 transition rounded-xl px-4 py-2 text-blue-500 font-semibold shadow-sm text-sm sm:text-base text-center">{item}</div>
            ))}
          </div>
        </div>

        {/* QR CODE / CONNECT */}
        <div className="p-8 flex flex-col sm:flex-row items-center justify-between gap-8 bg-white border-t border-blue-100">
          <div className="text-center sm:text-left">
            <p className="text-blue-500 uppercase tracking-widest text-xs">Secure Digital Access</p>
            <h3 className="text-blue-900 text-xl sm:text-2xl mt-2 font-bold">Scan to Connect Instantly</h3>
            <p className="text-blue-700 mt-1 text-sm sm:text-base">Enterprise encrypted digital identity with NFC support.</p>
            <button
              onClick={() => setFlipped(true)}
              className="mt-4 px-6 py-3 rounded-xl flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold transition mx-auto sm:mx-0"
            >
              Flip to Scan
            </button>
          </div>
          <div className="relative">
            <div className="p-4 bg-blue-50 rounded-xl shadow-lg">
             <QRCodeCanvas value={vCard} size={140} />
            </div>
          </div>
        </div>

        {/* SCAN MODAL */}
        {flipped && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-blue-200/50"
            role="dialog"
            aria-modal="true"
            onClick={() => setFlipped(false)}
          >
            <div
              className="w-full max-w-md mx-4 sm:mx-0 bg-white p-6 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl sm:text-3xl text-blue-900 font-bold mb-4 text-center">Scan to Connect</h2>
              <div className="relative p-4 bg-blue-50 rounded-2xl shadow-2xl flex justify-center items-center overflow-hidden" style={{ minHeight: 220 }}>
                 <QRCodeCanvas value={vCard} size={220} />
                <div className="absolute left-0 w-full h-[4px] bg-blue-500" style={{ top: 0, animation: 'scan 2s linear infinite' }}></div>
              </div>
              <div className="flex justify-center mt-4">
                <button onClick={() => setFlipped(false)} className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scan { 0% { top: 0; } 100% { top: 100%; } }
      `}</style>
    </div>
  );
}

export default DigitalCard;