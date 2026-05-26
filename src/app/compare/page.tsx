"use client";

import Link from "next/link";
import { useState } from "react";

const colleges = [

  {
    id: 1,
    name: "IIT Hyderabad",
    location: "Hyderabad",
    fees: "₹2,00,000",
    rating: 4.8,
    placements: 20,
    image: "/images/iit_hyd.jpeg",
  },

  {
    id: 2,
    name: "VIT Vellore",
    location: "Tamil Nadu",
    fees: "₹1,80,000",
    rating: 4.5,
    placements: 12,
    image: "/images/vit_velore.jpeg",
  },

  {
    id: 3,
    name: "SRM University",
    location: "Chennai",
    fees: "₹2,20,000",
    rating: 4.3,
    placements: 10,
    image: "/images/srm.jpeg",
  },

  {
    id: 4,
    name: "KL University",
    location: "Vijayawada",
    fees: "₹1,50,000",
    rating: 4.2,
    placements: 8,
    image: "/images/klu.jpeg",
  },

  {
    id: 5,
    name: "GITAM University",
    location: "Visakhapatnam",
    fees: "₹1,70,000",
    rating: 4.1,
    placements: 7,
    image: "/images/gitam.jpeg",
  },

  {
    id: 6,
    name: "IIT Madras",
    location: "Chennai",
    fees: "₹2,30,000",
    rating: 4.9,
    placements: 22,
    image: "/images/iit_madras.jpeg",
  },

  {
    id: 7,
    name: "IIT Bombay",
    location: "Mumbai",
    fees: "₹2,40,000",
    rating: 4.9,
    placements: 24,
    image: "/images/iit_bombay.jpeg",
  },

  {
    id: 8,
    name: "IIT Delhi",
    location: "Delhi",
    fees: "₹2,35,000",
    rating: 4.8,
    placements: 23,
    image: "/images/iit_delhi.jpeg",
  },

  {
    id: 9,
    name: "NIT Trichy",
    location: "Tamil Nadu",
    fees: "₹1,60,000",
    rating: 4.6,
    placements: 14,
    image: "/images/nit_trichy.jpeg",
  },

  {
    id: 10,
    name: "BITS Pilani",
    location: "Rajasthan",
    fees: "₹4,50,000",
    rating: 4.7,
    placements: 18,
    image: "/images/bits.jpeg",
  },

  {
    id: 11,
    name: "Manipal University",
    location: "Manipal",
    fees: "₹3,00,000",
    rating: 4.5,
    placements: 15,
    image: "/images/manipal_university.jpeg",
  },

  {
    id: 12,
    name: "Amrita University",
    location: "Coimbatore",
    fees: "₹2,10,000",
    rating: 4.2,
    placements: 11,
    image: "/images/amrita_university.jpeg",
  },

  {
    id: 13,
    name: "Osmania University",
    location: "Hyderabad",
    fees: "₹80,000",
    rating: 4.0,
    placements: 6,
    image: "/images/osmania_university.jpeg",
  },

  {
    id: 14,
    name: "JNTU Hyderabad",
    location: "Hyderabad",
    fees: "₹90,000",
    rating: 4.1,
    placements: 7,
    image: "/images/jntu.jpeg",
  },

  {
    id: 15,
    name: "Andhra University",
    location: "Visakhapatnam",
    fees: "₹70,000",
    rating: 4.0,
    placements: 6,
    image: "/images/au.jpeg",
  },

  {
    id: 16,
    name: "Anna University",
    location: "Chennai",
    fees: "₹1,00,000",
    rating: 4.4,
    placements: 13,
    image: "/images/anna_university.jpeg",
  },

  {
    id: 17,
    name: "Delhi University",
    location: "Delhi",
    fees: "₹60,000",
    rating: 4.3,
    placements: 9,
    image: "/images/delhi_university.jpeg",
  },

  {
    id: 18,
    name: "Lovely Professional University",
    location: "Punjab",
    fees: "₹2,50,000",
    rating: 4.0,
    placements: 10,
    image: "/images/lpu.jpeg",
  },

  {
    id: 19,
    name: "Chandigarh University",
    location: "Punjab",
    fees: "₹2,20,000",
    rating: 4.1,
    placements: 11,
    image: "/images/cu.jpeg",
  },

  {
    id: 20,
    name: "PES University",
    location: "Bangalore",
    fees: "₹3,20,000",
    rating: 4.5,
    placements: 16,
    image: "/images/pesu.jpeg",
  },

];

export default function ComparePage() {

  const [college1, setCollege1] = useState<any>(null);
  const [college2, setCollege2] = useState<any>(null);

  return (

    <div className="min-h-screen bg-blue-50">

      {/* NAVBAR */}
      <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">
          Compare Colleges
        </h1>

        <Link href="/">

          <button className="bg-white text-blue-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      {/* SELECT SECTION */}
      <div className="max-w-7xl mx-auto p-10">

        <div className="grid md:grid-cols-2 gap-10">

          {/* COLLEGE 1 */}
          <div>

            <h2 className="text-3xl font-bold mb-4">
              Select College 1
            </h2>

            <select
              className="w-full p-5 rounded-2xl border text-xl"
              onChange={(e) => {

                const selected =
                  colleges.find(
                    (c) =>
                      c.id === Number(e.target.value)
                  );

                setCollege1(selected);

              }}
            >

              <option>
                Choose College
              </option>

              {colleges.map((college) => (

                <option
                  key={college.id}
                  value={college.id}
                >

                  {college.name}

                </option>

              ))}

            </select>

          </div>

          {/* COLLEGE 2 */}
          <div>

            <h2 className="text-3xl font-bold mb-4">
              Select College 2
            </h2>

            <select
              className="w-full p-5 rounded-2xl border text-xl"
              onChange={(e) => {

                const selected =
                  colleges.find(
                    (c) =>
                      c.id === Number(e.target.value)
                  );

                setCollege2(selected);

              }}
            >

              <option>
                Choose College
              </option>

              {colleges.map((college) => (

                <option
                  key={college.id}
                  value={college.id}
                >

                  {college.name}

                </option>

              ))}

            </select>

          </div>

        </div>

        {/* COMPARISON */}
        {college1 && college2 && (

          <div className="grid md:grid-cols-2 gap-10 mt-16">

            {/* CARD 1 */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

              <img
                src={college1.image}
                alt={college1.name}
                className="w-full h-72 object-cover"
              />

              <div className="p-8">

                <h2 className="text-4xl font-bold mb-6">
                  {college1.name}
                </h2>

                <div className="space-y-4 text-xl">

                  <p>
                    📍 {college1.location}
                  </p>

                  <p>
                    💰 Fees:
                    {" "}
                    {college1.fees}
                  </p>

                  <p>
                    ⭐ Rating:
                    {" "}
                    {college1.rating}
                  </p>

                  <p>
                    🎯 Placement:
                    {" "}
                    ₹{college1.placements} LPA
                  </p>

                </div>

              </div>

            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

              <img
                src={college2.image}
                alt={college2.name}
                className="w-full h-72 object-cover"
              />

              <div className="p-8">

                <h2 className="text-4xl font-bold mb-6">
                  {college2.name}
                </h2>

                <div className="space-y-4 text-xl">

                  <p>
                    📍 {college2.location}
                  </p>

                  <p>
                    💰 Fees:
                    {" "}
                    {college2.fees}
                  </p>

                  <p>
                    ⭐ Rating:
                    {" "}
                    {college2.rating}
                  </p>

                  <p>
                    🎯 Placement:
                    {" "}
                    ₹{college2.placements} LPA
                  </p>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}