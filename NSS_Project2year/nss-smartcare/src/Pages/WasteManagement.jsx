import { Link } from "react-router-dom"

export default function WasteManagement() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-black to-green-900 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-green-800">

        <h1 className="text-3xl font-bold">
          ♻️ Smart Waste Management
        </h1>

        <Link
          to="/"
          className="bg-white text-black px-5 py-2 rounded-xl font-bold hover:bg-gray-200 transition"
        >
          Back Home
        </Link>

      </nav>

      {/* Hero Section */}
      <section className="text-center px-6 py-24">

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Smart Waste Reporting & Recycling Platform
        </h1>

        <p className="mt-6 text-lg md:text-2xl text-green-200 max-w-4xl mx-auto">
          Empower citizens and NSS volunteers to report garbage,
          monitor cleanliness and build a greener community.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          <button className="bg-green-500 hover:bg-green-600 transition p-8 rounded-3xl shadow-2xl">

            <div className="text-5xl mb-4">🗑️</div>

            <h2 className="text-2xl font-bold">
              Report Garbage
            </h2>

            <p className="mt-3 text-green-100">
              Upload waste complaints instantly.
            </p>

          </button>

          <button className="bg-emerald-500 hover:bg-emerald-600 transition p-8 rounded-3xl shadow-2xl">

            <div className="text-5xl mb-4">📍</div>

            <h2 className="text-2xl font-bold">
              GPS Waste Tracking
            </h2>

            <p className="mt-3 text-emerald-100">
              Geo-tag waste locations and hotspots.
            </p>

          </button>

          <button className="bg-yellow-500 hover:bg-yellow-600 transition p-8 rounded-3xl shadow-2xl text-black">

            <div className="text-5xl mb-4">🚛</div>

            <h2 className="text-2xl font-bold">
              Pickup Requests
            </h2>

            <p className="mt-3">
              Notify authorities for waste collection.
            </p>

          </button>

        </div>

      </section>

      {/* Features */}
      <section className="px-6 md:px-16 py-20">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Smart Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <FeatureCard
            emoji="📸"
            title="Photo Upload"
            desc="Upload garbage photos for instant reporting."
          />

          <FeatureCard
            emoji="📍"
            title="Live GPS Tracking"
            desc="Track garbage locations using map integration."
          />

          <FeatureCard
            emoji="📊"
            title="Analytics Dashboard"
            desc="Track waste complaints and cleanup progress."
          />

          <FeatureCard
            emoji="♻️"
            title="Recycling Management"
            desc="Promote recycling awareness and smart disposal."
          />

          <FeatureCard
            emoji="🏆"
            title="Reward Points"
            desc="Citizens earn eco-points for clean activities."
          />

          <FeatureCard
            emoji="🤖"
            title="AI Smart Monitoring"
            desc="Future AI system for waste hotspot detection."
          />

        </div>

      </section>

      {/* Waste Report Form */}
      <section className="px-6 md:px-16 py-20 bg-black/40">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold mb-10 text-center">
            🗑️ Report Waste Complaint
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Full Name"
              className="p-4 rounded-xl bg-green-950 border border-green-700"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="p-4 rounded-xl bg-green-950 border border-green-700"
            />

            <input
              type="text"
              placeholder="Waste Location"
              className="p-4 rounded-xl bg-green-950 border border-green-700"
            />

            <input
              type="date"
              className="p-4 rounded-xl bg-green-950 border border-green-700"
            />

            <input
              type="file"
              className="p-4 rounded-xl bg-green-950 border border-green-700"
            />

            <select className="p-4 rounded-xl bg-green-950 border border-green-700">

              <option>Select Waste Type</option>
              <option>Plastic Waste</option>
              <option>Food Waste</option>
              <option>Medical Waste</option>
              <option>Electronic Waste</option>

            </select>

          </div>

          <textarea
            placeholder="Additional Details"
            className="mt-6 w-full p-4 rounded-xl bg-green-950 border border-green-700 h-40"
          ></textarea>

          <button className="mt-8 w-full bg-green-500 hover:bg-green-600 transition py-4 rounded-2xl text-2xl font-bold">

            Submit Waste Report

          </button>

        </div>

      </section>

      {/* Statistics */}
      <section className="px-6 md:px-16 py-20">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">

          <StatCard number="2500+" label="Complaints Submitted" />

          <StatCard number="1800+" label="Areas Cleaned" />

          <StatCard number="500+" label="NSS Volunteers" />

          <StatCard number="24/7" label="Monitoring System" />

        </div>

      </section>

      {/* Footer */}
      <footer className="px-6 md:px-16 py-12 border-t border-green-900 text-center">

        <h2 className="text-3xl font-bold mb-4">
          NSS Smart Waste Management
        </h2>

        <p className="text-green-200">
          Built by NSS Volunteers for a Cleaner & Greener Community.
        </p>

        <div className="mt-6 text-lg">
          📞 Waste Helpline: +91 9876543210
        </div>

      </footer>

    </div>
  )
}

function FeatureCard({ emoji, title, desc }) {
  return (
    <div className="bg-green-950/60 border border-green-800 p-8 rounded-3xl hover:scale-105 transition duration-300 shadow-xl">

      <div className="text-5xl mb-4">
        {emoji}
      </div>

      <h3 className="text-2xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-green-200 leading-relaxed">
        {desc}
      </p>

    </div>
  )
}

function StatCard({ number, label }) {
  return (
    <div className="bg-green-950/50 p-8 rounded-3xl border border-green-800 shadow-xl">

      <h2 className="text-5xl font-bold text-emerald-400">
        {number}
      </h2>

      <p className="mt-4 text-green-200 text-lg">
        {label}
      </p>

    </div>
  )
}