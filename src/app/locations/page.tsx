"use client";

import Link from "next/link";

const colleges = [

  {
    name: "IIT Hyderabad",
    location: "Hyderabad",
    state: "Telangana",
    image: "/images/iit_hyd.jpeg",
  },

  {
    name: "VIT Vellore",
    location: "Vellore",
    state: "Tamil Nadu",
    image: "/images/vit_velore.jpeg",
  },

  {
    name: "SRM University",
    location: "Chennai",
    state: "Tamil Nadu",
    image: "/images/srm.jpeg",
  },

  {
    name: "KL University",
    location: "Vijayawada",
    state: "Andhra Pradesh",
    image: "/images/klu.jpeg",
  },

  {
    name: "GITAM University",
    location: "Visakhapatnam",
    state: "Andhra Pradesh",
    image: "/images/gitam.jpeg",
  },

  {
    name: "IIT Madras",
    location: "Chennai",
    state: "Tamil Nadu",
    image: "/images/iit_madras.jpeg",
  },

  {
    name: "IIT Bombay",
    location: "Mumbai",
    state: "Maharashtra",
    image: "/images/iit_bombay.jpeg",
  },

  {
    name: "IIT Delhi",
    location: "New Delhi",
    state: "Delhi",
    image: "/images/iit_delhi.jpeg",
  },

  {
    name: "NIT Trichy",
    location: "Tiruchirappalli",
    state: "Tamil Nadu",
    image: "/images/nit_trichy.jpeg",
  },

  {
    name: "BITS Pilani",
    location: "Pilani",
    state: "Rajasthan",
    image: "/images/bits.jpeg",
  },

  {
    name: "Manipal University",
    location: "Manipal",
    state: "Karnataka",
    image: "/images/manipal_university.jpeg",
  },

  {
    name: "Amrita University",
    location: "Coimbatore",
    state: "Tamil Nadu",
    image: "/images/amrita_university.jpeg",
  },

  {
    name: "Osmania University",
    location: "Hyderabad",
    state: "Telangana",
    image: "/images/osmania_university.jpeg",
  },

  {
    name: "JNTU Hyderabad",
    location: "Hyderabad",
    state: "Telangana",
    image: "/images/jntu.jpeg",
  },

  {
    name: "Andhra University",
    location: "Visakhapatnam",
    state: "Andhra Pradesh",
    image: "/images/au.jpeg",
  },

  {
    name: "Anna University",
    location: "Chennai",
    state: "Tamil Nadu",
    image: "/images/anna_university.jpeg",
  },

  {
    name: "Delhi University",
    location: "New Delhi",
    state: "Delhi",
    image: "/images/delhi_university.jpeg",
  },

  {
    name: "Lovely Professional University",
    location: "Phagwara",
    state: "Punjab",
    image: "/images/lpu.jpeg",
  },

  {
    name: "Chandigarh University",
    location: "Mohali",
    state: "Punjab",
    image: "/images/cu.jpeg",
  },

  {
    name: "PES University",
    location: "Bangalore",
    state: "Karnataka",
    image: "/images/pesu.jpeg",
  },

];

export default function LocationsPage() {

  return (

    <div className="min-h-screen bg-purple-50">

      {/* NAVBAR */}
      <div className="bg-purple-700 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">

          College Locations

        </h1>

        <Link href="/">

          <button className="bg-white text-purple-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto p-10">

        <h2 className="text-5xl font-bold text-center mb-14 text-gray-800">

          Top College Locations

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {colleges.map((college, index) => (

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

                  📍 City:
                  {" "}
                  {college.location}

                </p>

                <p className="text-xl font-semibold text-purple-700">

                  🗺️ State:
                  {" "}
                  {college.state}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}