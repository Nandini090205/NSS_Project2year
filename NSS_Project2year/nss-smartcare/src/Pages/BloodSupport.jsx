import { useState } from "react"
import { Link } from "react-router-dom"

export default function BloodSupport() {

  // Request Blood State
  const [requestData, setRequestData] = useState({
    name: "",
    bloodGroup: "",
    hospital: "",
    units: "",
    contact: ""
  })

  // Donor Registration State
  const [donorData, setDonorData] = useState({
    name: "",
    bloodGroup: "",
    age: "",
    location: "",
    phone: ""
  })

  // Search State
  const [search, setSearch] = useState({
    bloodGroup: "",
    city: ""
  })

  // Local Database
  const [donors, setDonors] = useState([])

  // Submit Blood Request
  const handleRequestSubmit = (e) => {
    e.preventDefault()

    console.log("Blood Request:", requestData)

    alert("🩸 Blood Request Submitted Successfully")

    setRequestData({
      name: "",
      bloodGroup: "",
      hospital: "",
      units: "",
      contact: ""
    })
  }

  // Submit Donor
  const handleDonorSubmit = (e) => {
    e.preventDefault()

    setDonors([...donors, donorData])

    alert("❤️ Donor Registered Successfully")

    setDonorData({
      name: "",
      bloodGroup: "",
      age: "",
      location: "",
      phone: ""
    })
  }

  // Filter Donors
  const filteredDonors = donors.filter((d) => {
    return (
      d.bloodGroup.toLowerCase().includes(search.bloodGroup.toLowerCase()) &&
      d.location.toLowerCase().includes(search.city.toLowerCase())
    )
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-black to-red-900 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-red-800">

        <h1 className="text-3xl font-bold">
          🩸 Blood Support System
        </h1>

        <Link
          to="/"
          className="bg-white text-black px-5 py-2 rounded-xl font-bold hover:bg-gray-200 transition"
        >
          Back Home
        </Link>

      </nav>

      {/* Hero */}
      <section className="text-center py-20 px-6">

        <h1 className="text-5xl md:text-7xl font-extrabold">
          Emergency Blood Support
        </h1>

        <p className="mt-6 text-xl text-red-200 max-w-3xl mx-auto">
          Connect patients with blood donors instantly using NSS volunteers.
        </p>

      </section>

      {/* Main Buttons */}
      <section className="px-6 md:px-16 pb-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">

          {/* Request Blood */}
          <a href="#request-blood">
            <div className="bg-red-500 hover:bg-red-600 p-6 rounded-3xl shadow-2xl text-center transition cursor-pointer">

              <div className="text-5xl mb-4">🩸</div>

              <h2 className="text-2xl font-bold">
                Request Blood
              </h2>

            </div>
          </a>

          {/* Become Donor */}
          <a href="#become-donor">
            <div className="bg-pink-500 hover:bg-pink-600 p-6 rounded-3xl shadow-2xl text-center transition cursor-pointer">

              <div className="text-5xl mb-4">❤️</div>

              <h2 className="text-2xl font-bold">
                Become Donor
              </h2>

            </div>
          </a>

          {/* Search Donors */}
          <a href="#search-donors">
            <div className="bg-red-700 hover:bg-red-800 p-6 rounded-3xl shadow-2xl text-center transition cursor-pointer">

              <div className="text-5xl mb-4">🔍</div>

              <h2 className="text-2xl font-bold">
                Search Donors
              </h2>

            </div>
          </a>

          {/* Emergency Alert */}
          <a href="#emergency-alert">
            <div className="bg-yellow-500 hover:bg-yellow-600 text-black p-6 rounded-3xl shadow-2xl text-center transition cursor-pointer">

              <div className="text-5xl mb-4">🚨</div>

              <h2 className="text-2xl font-bold">
                Emergency Alert
              </h2>

            </div>
          </a>

          {/* Nearby Donors */}
          <a href="#nearby-donors">
            <div className="bg-blue-500 hover:bg-blue-600 p-6 rounded-3xl shadow-2xl text-center transition cursor-pointer">

              <div className="text-5xl mb-4">📍</div>

              <h2 className="text-2xl font-bold">
                Nearby Donors
              </h2>

            </div>
          </a>

        </div>

      </section>

      {/* Request Blood */}
      <section
        id="request-blood"
        className="px-6 md:px-16 py-16"
      >

        <div className="bg-black/40 border border-red-800 rounded-3xl p-8">

          <h2 className="text-4xl font-bold mb-10">
            🩸 Request Blood
          </h2>

          <form
            onSubmit={handleRequestSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            <input
              type="text"
              placeholder="Patient Name"
              value={requestData.name}
              onChange={(e) =>
                setRequestData({
                  ...requestData,
                  name: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700"
            />

            <input
              type="text"
              placeholder="Blood Group"
              value={requestData.bloodGroup}
              onChange={(e) =>
                setRequestData({
                  ...requestData,
                  bloodGroup: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700"
            />

            <input
              type="text"
              placeholder="Hospital"
              value={requestData.hospital}
              onChange={(e) =>
                setRequestData({
                  ...requestData,
                  hospital: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700"
            />

            <input
              type="number"
              placeholder="Units Needed"
              value={requestData.units}
              onChange={(e) =>
                setRequestData({
                  ...requestData,
                  units: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700"
            />

            <input
              type="tel"
              placeholder="Contact Number"
              value={requestData.contact}
              onChange={(e) =>
                setRequestData({
                  ...requestData,
                  contact: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700 md:col-span-2"
            />

            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 transition py-4 rounded-2xl text-2xl font-bold md:col-span-2"
            >
              Submit Blood Request
            </button>

          </form>

        </div>

      </section>

      {/* Become Donor */}
      <section
        id="become-donor"
        className="px-6 md:px-16 py-16"
      >

        <div className="bg-black/40 border border-pink-800 rounded-3xl p-8">

          <h2 className="text-4xl font-bold mb-10">
            ❤️ Become Donor
          </h2>

          <form
            onSubmit={handleDonorSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            <input
              type="text"
              placeholder="Name"
              value={donorData.name}
              onChange={(e) =>
                setDonorData({
                  ...donorData,
                  name: e.target.value
                })
              }
              className="p-4 rounded-xl bg-pink-950 border border-pink-700"
            />

            <input
              type="text"
              placeholder="Blood Group"
              value={donorData.bloodGroup}
              onChange={(e) =>
                setDonorData({
                  ...donorData,
                  bloodGroup: e.target.value
                })
              }
              className="p-4 rounded-xl bg-pink-950 border border-pink-700"
            />

            <input
              type="number"
              placeholder="Age"
              value={donorData.age}
              onChange={(e) =>
                setDonorData({
                  ...donorData,
                  age: e.target.value
                })
              }
              className="p-4 rounded-xl bg-pink-950 border border-pink-700"
            />

            <input
              type="text"
              placeholder="Location"
              value={donorData.location}
              onChange={(e) =>
                setDonorData({
                  ...donorData,
                  location: e.target.value
                })
              }
              className="p-4 rounded-xl bg-pink-950 border border-pink-700"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={donorData.phone}
              onChange={(e) =>
                setDonorData({
                  ...donorData,
                  phone: e.target.value
                })
              }
              className="p-4 rounded-xl bg-pink-950 border border-pink-700 md:col-span-2"
            />

            <button
              type="submit"
              className="bg-pink-500 hover:bg-pink-600 transition py-4 rounded-2xl text-2xl font-bold md:col-span-2"
            >
              Register Donor
            </button>

          </form>

        </div>

      </section>

      {/* Search Donors */}
      <section
        id="search-donors"
        className="px-6 md:px-16 py-16"
      >

        <div className="bg-black/40 border border-red-700 rounded-3xl p-8">

          <h2 className="text-4xl font-bold mb-10">
            🔍 Search Donors
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

            <input
              type="text"
              placeholder="Blood Group"
              onChange={(e) =>
                setSearch({
                  ...search,
                  bloodGroup: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700"
            />

            <input
              type="text"
              placeholder="City"
              onChange={(e) =>
                setSearch({
                  ...search,
                  city: e.target.value
                })
              }
              className="p-4 rounded-xl bg-red-950 border border-red-700"
            />

          </div>

          <div className="space-y-6">

            {filteredDonors.length === 0 ? (
              <p className="text-red-200">
                No donors found.
              </p>
            ) : (
              filteredDonors.map((donor, index) => (
                <div
                  key={index}
                  className="bg-red-950/40 border border-red-800 p-6 rounded-2xl"
                >

                  <h3 className="text-2xl font-bold">
                    {donor.name}
                  </h3>

                  <p className="mt-2">
                    Blood Group: {donor.bloodGroup}
                  </p>

                  <p>
                    Location: {donor.location}
                  </p>

                  <p>
                    Phone: {donor.phone}
                  </p>

                </div>
              ))
            )}

          </div>

        </div>

      </section>

      {/* Emergency Alert */}
      <section
        id="emergency-alert"
        className="px-6 md:px-16 py-16"
      >

        <div className="bg-black/40 border border-yellow-700 rounded-3xl p-8">

          <h2 className="text-4xl font-bold mb-10 text-yellow-400">
            🚨 Emergency Alert System
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Patient Name"
              className="p-4 rounded-xl bg-yellow-950 border border-yellow-700"
            />

            <input
              type="text"
              placeholder="Blood Group Needed"
              className="p-4 rounded-xl bg-yellow-950 border border-yellow-700"
            />

            <input
              type="text"
              placeholder="Hospital Name"
              className="p-4 rounded-xl bg-yellow-950 border border-yellow-700"
            />

            <input
              type="tel"
              placeholder="Emergency Contact"
              className="p-4 rounded-xl bg-yellow-950 border border-yellow-700"
            />

          </div>

          <button
            onClick={() => {
              alert("🚨 Telegram & WhatsApp Alert Sent Successfully")
            }}
            className="mt-8 w-full bg-yellow-500 hover:bg-yellow-600 transition py-4 rounded-2xl text-2xl font-bold text-black"
          >
            Send Emergency Alert
          </button>

        </div>

      </section>

      {/* Nearby Donors */}
      <section
        id="nearby-donors"
        className="px-6 md:px-16 py-16"
      >

        <div className="bg-black/40 border border-blue-700 rounded-3xl p-8">

          <h2 className="text-4xl font-bold mb-10 text-blue-400">
            📍 Nearby Donors
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-blue-950/40 border border-blue-700 p-6 rounded-2xl">

              <div className="text-5xl mb-4">
                📍
              </div>

              <h3 className="text-2xl font-bold">
                GPS Tracking
              </h3>

              <p className="mt-3 text-blue-100">
                Find nearby donors quickly.
              </p>

            </div>

            <div className="bg-blue-950/40 border border-blue-700 p-6 rounded-2xl">

              <div className="text-5xl mb-4">
                🗺️
              </div>

              <h3 className="text-2xl font-bold">
                Google Maps API
              </h3>

              <p className="mt-3 text-blue-100">
                Live donor location system.
              </p>

            </div>

            <div className="bg-blue-950/40 border border-blue-700 p-6 rounded-2xl">

              <div className="text-5xl mb-4">
                🚑
              </div>

              <h3 className="text-2xl font-bold">
                Emergency Response
              </h3>

              <p className="mt-3 text-blue-100">
                Fast emergency donor support.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}