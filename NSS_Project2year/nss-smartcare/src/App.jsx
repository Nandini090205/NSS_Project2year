import { Routes, Route, Link } from "react-router-dom"

import BloodSupport from "./pages/BloodSupport"
import MissingAlerts from "./pages/MissingAlerts"
import WasteManagement from "./pages/WasteManagement"

function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">

      <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
        MITS-NSS SmartCare
      </h1>

      <p className="text-gray-300 text-center max-w-2xl mb-10">
        One platform for Emergency Blood Support,
        Missing Person Alerts and Smart Waste Management.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">

        {/* Blood Support */}
        <Link to="/blood-support">
          <div className="bg-red-500 hover:bg-red-600 transition p-8 rounded-2xl text-center cursor-pointer shadow-2xl">

            <div className="text-5xl mb-4">🩸</div>

            <h2 className="text-2xl font-bold">
              Blood Support
            </h2>

          </div>
        </Link>

        {/* Missing Alerts */}
        <Link to="/missing-alerts">
          <div className="bg-blue-500 hover:bg-blue-600 transition p-8 rounded-2xl text-center cursor-pointer shadow-2xl">

            <div className="text-5xl mb-4">🔍</div>

            <h2 className="text-2xl font-bold">
              Missing Alerts
            </h2>

          </div>
        </Link>

        {/* Waste Management */}
        <Link to="/waste-management">
          <div className="bg-green-500 hover:bg-green-600 transition p-8 rounded-2xl text-center cursor-pointer shadow-2xl">

            <div className="text-5xl mb-4">♻️</div>

            <h2 className="text-2xl font-bold">
              Waste Management
            </h2>

          </div>
        </Link>

      </div>

    </div>
  )
}

export default function App() {
  return (
    <Routes>

      {/* Home */}
      <Route
        path="/"
        element={<Home />}
      />

      {/* Blood Support Website */}
      <Route
  path="/blood-support"
  element={<BloodSupport />}
/>

      {/* Missing Alerts Website */}
      <Route
        path="/missing-alerts"
        element={<MissingAlerts />}
      />

      {/* Waste Management Website */}
      <Route
        path="/waste-management"
        element={<WasteManagement />}
      />

    </Routes>
  )
}