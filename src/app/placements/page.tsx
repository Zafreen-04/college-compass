"use client";

import Link from "next/link";

const placements = [

  {
    name: "IIT Bombay",
    company: "Google",
    package: "₹24 LPA",
    image: "/images/iit_bombay.jpeg",
  },

  {
    name: "IIT Hyderabad",
    company: "Microsoft",
    package: "₹20 LPA",
    image: "/images/iit_hyd.jpeg",
  },

  {
    name: "IIT Delhi",
    company: "Amazon",
    package: "₹23 LPA",
    image: "/images/iit_delhi.jpeg",
  },

  {
    name: "IIT Madras",
    company: "Adobe",
    package: "₹22 LPA",
    image: "/images/iit_madras.jpeg",
  },

  {
    name: "IIIT Hyderabad",
    company: "Meta",
    package: "₹21 LPA",
    image: "/images/iiit_hyd.jpeg",
  },

  {
    name: "BITS Pilani",
    company: "Oracle",
    package: "₹18 LPA",
    image: "/images/bits.jpeg",
  },

  {
    name: "VIT Vellore",
    company: "TCS Digital",
    package: "₹12 LPA",
    image: "/images/vit_velore.jpeg",
  },

  {
    name: "SRM University",
    company: "Infosys",
    package: "₹10 LPA",
    image: "/images/srm.jpeg",
  },

];

export default function PlacementsPage() {

  return (

    <div className="min-h-screen bg-blue-50">

      {/* NAVBAR */}
      <div className="bg-green-600 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">

          Placement Records

        </h1>

        <Link href="/">

          <button className="bg-white text-green-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto p-10">

        <h2 className="text-5xl font-bold text-center mb-14 text-gray-800">

          Top Placement Colleges

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {placements.map((college, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:scale-105 transition duration-300"
            >

              <img
                src={college.image}
                alt={college.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-8">

                <h2 className="text-3xl font-bold mb-5">

                  {college.name}

                </h2>

                <p className="text-xl mb-3">

                  🏢 Company:
                  {" "}
                  {college.company}

                </p>

                <p className="text-xl font-semibold text-green-700">

                  💰 Highest Package:
                  {" "}
                  {college.package}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}