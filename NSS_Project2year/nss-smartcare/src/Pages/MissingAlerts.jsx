import { Link } from "react-router-dom"

export default function MissingAlerts() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-900 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-blue-800">
        <h1 className="text-3xl font-bold">
          🔍 Missing Alert System
        </h1>

        <Link
          to="/"
          className="bg-white text-black px-5 py-2 rounded-xl font-bold hover:bg-gray-200 transition"
        >
          Back Home
        </Link>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-24">

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Missing Child & Senior Citizen Alert Platform
        </h1>

        <p className="mt-6 text-lg md:text-2xl text-blue-200 max-w-4xl mx-auto">
          A smart emergency response platform helping NSS volunteers,
          citizens and authorities quickly spread missing person alerts.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          <button className="bg-blue-500 hover:bg-blue-600 transition p-8 rounded-3xl shadow-2xl">
            <div className="text-5xl mb-4">🚨</div>
            <h2 className="text-2xl font-bold">Report Missing Person</h2>
            <p className="mt-3 text-blue-100">
              Upload details and photo instantly.
            </p>
          </button>

          <button className="bg-cyan-500 hover:bg-cyan-600 transition p-8 rounded-3xl shadow-2xl">
            <div className="text-5xl mb-4">📍</div>
            <h2 className="text-2xl font-bold">Live Tracking</h2>
            <p className="mt-3 text-cyan-100">
              GPS-based last seen location system.
            </p>
          </button>

          <button className="bg-yellow-500 hover:bg-yellow-600 transition p-8 rounded-3xl shadow-2xl text-black">
            <div className="text-5xl mb-4">📢</div>
            <h2 className="text-2xl font-bold">Emergency Broadcast</h2>
            <p className="mt-3">
              Send instant alerts to volunteers.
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
            desc="Upload photos of missing children or senior citizens."
          />

          <FeatureCard
            emoji="📍"
            title="GPS Location"
            desc="Track last known location using maps and GPS."
          />

          <FeatureCard
            emoji="💬"
            title="WhatsApp Alerts"
            desc="Send instant WhatsApp emergency notifications."
          />

          <FeatureCard
            emoji="🤖"
            title="AI Face Recognition"
            desc="Future AI system to identify missing persons."
          />

          <FeatureCard
            emoji="🛡️"
            title="Police Integration"
            desc="Connect local authorities and NSS volunteers."
          />

          <FeatureCard
            emoji="📊"
            title="Analytics Dashboard"
            desc="Track reports, responses and recovery statistics."
          />

        </div>
      </section>

      {/* Missing Person Form */}
      <section className="px-6 md:px-16 py-20 bg-black/40">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold mb-10 text-center">
            🚨 Report Missing Person
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Full Name"
              className="p-4 rounded-xl bg-blue-950 border border-blue-700"
            />

            <input
              type="number"
              placeholder="Age"
              className="p-4 rounded-xl bg-blue-950 border border-blue-700"
            />

            <input
              type="text"
              placeholder="Last Seen Location"
              className="p-4 rounded-xl bg-blue-950 border border-blue-700"
            />

            <input
              type="tel"
              placeholder="Contact Number"
              className="p-4 rounded-xl bg-blue-950 border border-blue-700"
            />

            <input
              type="date"
              className="p-4 rounded-xl bg-blue-950 border border-blue-700"
            />

            <input
              type="file"
              className="p-4 rounded-xl bg-blue-950 border border-blue-700"
            />

          </div>

          <textarea
            placeholder="Additional Details"
            className="mt-6 w-full p-4 rounded-xl bg-blue-950 border border-blue-700 h-40"
          ></textarea>

          <button className="mt-8 w-full bg-blue-500 hover:bg-blue-600 transition py-4 rounded-2xl text-2xl font-bold">
            Send Emergency Alert
          </button>

        </div>
      </section>

      {/* Statistics */}
      <section className="px-6 md:px-16 py-20">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">

          <StatCard number="1200+" label="Alerts Generated" />
          <StatCard number="850+" label="Cases Resolved" />
          <StatCard number="300+" label="NSS Volunteers" />
          <StatCard number="24/7" label="Emergency Monitoring" />

        </div>

      </section>

      {/* Footer */}
      <footer className="px-6 md:px-16 py-12 border-t border-blue-900 text-center">

        <h2 className="text-3xl font-bold mb-4">
          NSS Missing Alert System
        </h2>

        <p className="text-blue-200">
          Built by NSS Volunteers for Public Safety & Emergency Support.
        </p>

        <div className="mt-6 text-lg">
          📞 Emergency Helpline: +91 9876543210
        </div>

      </footer>

    </div>
  )
}

function FeatureCard({ emoji, title, desc }) {
  return (
    <div className="bg-blue-950/60 border border-blue-800 p-8 rounded-3xl hover:scale-105 transition duration-300 shadow-xl">

      <div className="text-5xl mb-4">{emoji}</div>

      <h3 className="text-2xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-blue-200 leading-relaxed">
        {desc}
      </p>

    </div>
  )
}

function StatCard({ number, label }) {
  return (
    <div className="bg-blue-950/50 p-8 rounded-3xl border border-blue-800 shadow-xl">

      <h2 className="text-5xl font-bold text-cyan-400">
        {number}
      </h2>

      <p className="mt-4 text-blue-200 text-lg">
        {label}
      </p>

    </div>
  )
}