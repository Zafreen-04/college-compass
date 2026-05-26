"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const colleges = [

  {
    id: 1,
    name: "IIT Hyderabad",
    location: "Hyderabad",
    fees: "₹2,00,000",
    rating: 4.8,
    placements: 20,
    top: true,
    image: "/images/iit_hyd.jpeg",
  },

  {
    id: 2,
    name: "VIT Vellore",
    location: "Tamil Nadu",
    fees: "₹1,80,000",
    rating: 4.5,
    placements: 12,
    top: true,
    image: "/images/vit_velore.jpeg",
  },

  {
    id: 3,
    name: "SRM University",
    location: "Chennai",
    fees: "₹2,20,000",
    rating: 4.3,
    placements: 10,
    top: true,
    image: "/images/srm.jpeg",
  },

  {
    id: 4,
    name: "KL University",
    location: "Vijayawada",
    fees: "₹1,50,000",
    rating: 4.2,
    placements: 8,
    top: false,
    image: "/images/klu.jpeg",
  },

  {
    id: 5,
    name: "GITAM University",
    location: "Visakhapatnam",
    fees: "₹1,70,000",
    rating: 4.1,
    placements: 7,
    top: false,
    image: "/images/gitam.jpeg",
  },

  {
    id: 6,
    name: "IIT Madras",
    location: "Chennai",
    fees: "₹2,30,000",
    rating: 4.9,
    placements: 22,
    top: true,
    image: "/images/iit_madras.jpeg",
  },

  {
    id: 7,
    name: "IIT Bombay",
    location: "Mumbai",
    fees: "₹2,40,000",
    rating: 4.9,
    placements: 24,
    top: true,
    image: "/images/iit_bombay.jpeg",
  },

  {
    id: 8,
    name: "IIT Delhi",
    location: "Delhi",
    fees: "₹2,35,000",
    rating: 4.8,
    placements: 23,
    top: true,
    image: "/images/iit_delhi.jpeg",
  },

  {
    id: 9,
    name: "NIT Trichy",
    location: "Tamil Nadu",
    fees: "₹1,60,000",
    rating: 4.6,
    placements: 14,
    top: true,
    image: "/images/nit_trichy.jpeg",
  },

  {
    id: 10,
    name: "BITS Pilani",
    location: "Rajasthan",
    fees: "₹4,50,000",
    rating: 4.7,
    placements: 18,
    top: true,
    image: "/images/bits.jpeg",
  },

  {
    id: 11,
    name: "Manipal University",
    location: "Manipal",
    fees: "₹3,00,000",
    rating: 4.5,
    placements: 15,
    top: false,
    image: "/images/manipal_university.jpeg",
  },

  {
    id: 12,
    name: "Amrita University",
    location: "Coimbatore",
    fees: "₹2,10,000",
    rating: 4.2,
    placements: 11,
    top: false,
    image: "/images/amrita_university.jpeg",
  },

  {
    id: 13,
    name: "Osmania University",
    location: "Hyderabad",
    fees: "₹80,000",
    rating: 4.0,
    placements: 6,
    top: false,
    image: "/images/osmania_university.jpeg",
  },

  {
    id: 14,
    name: "JNTU Hyderabad",
    location: "Hyderabad",
    fees: "₹90,000",
    rating: 4.1,
    placements: 7,
    top: false,
    image: "/images/jntu.jpeg",
  },

  {
    id: 15,
    name: "Andhra University",
    location: "Visakhapatnam",
    fees: "₹70,000",
    rating: 4.0,
    placements: 6,
    top: false,
    image: "/images/au.jpeg",
  },

  {
    id: 16,
    name: "Anna University",
    location: "Chennai",
    fees: "₹1,00,000",
    rating: 4.4,
    placements: 13,
    top: false,
    image: "/images/anna_university.jpeg",
  },

  {
    id: 17,
    name: "Delhi University",
    location: "Delhi",
    fees: "₹60,000",
    rating: 4.3,
    placements: 9,
    top: false,
    image: "/images/delhi_university.jpeg",
  },

  {
    id: 18,
    name: "Lovely Professional University",
    location: "Punjab",
    fees: "₹2,50,000",
    rating: 4.0,
    placements: 10,
    top: false,
    image: "/images/lpu.jpeg",
  },

  {
    id: 19,
    name: "Chandigarh University",
    location: "Punjab",
    fees: "₹2,20,000",
    rating: 4.1,
    placements: 11,
    top: false,
    image: "/images/cu.jpeg",
  },

  {
    id: 20,
    name: "PES University",
    location: "Bangalore",
    fees: "₹3,20,000",
    rating: 4.5,
    placements: 16,
    top: false,
    image: "/images/pesu.jpeg",
  },

];

export default function Home() {

  const router = useRouter();

  const [search, setSearch] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [sort, setSort] = useState("");
  const [loggedUser, setLoggedUser] = useState<any>(null);

  useEffect(() => {

    const user =
      localStorage.getItem("loggedInUser");

    if (!user) {

      router.push("/login");

    } else {

      setLoggedUser(JSON.parse(user));

    }

  }, [router]);

  const logout = () => {

    localStorage.removeItem("loggedInUser");

    alert("Logged out successfully!");

    router.push("/login");

  };

  const addToWishlist = (college: any) => {

    const existingWishlist =
      JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

    const alreadyExists =
      existingWishlist.find(
        (item: any) => item.id === college.id
      );

    if (alreadyExists) {

      alert("Already in wishlist!");

      return;

    }

    existingWishlist.push(college);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(existingWishlist)
    );

    alert("Added to Wishlist ❤️");

  };

  let filteredColleges = colleges.filter((college) =>

    college.name
      .toLowerCase()
      .includes(search.toLowerCase())

    ||

    college.location
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  if (showTop) {

    filteredColleges =
      filteredColleges.filter(
        (college) => college.top
      );

  }

  if (sort === "rating") {

    filteredColleges.sort(
      (a, b) => b.rating - a.rating
    );

  }

  if (sort === "placements") {

    filteredColleges.sort(
      (a, b) => b.placements - a.placements
    );

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">

      {/* NAVBAR */}
      <nav className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center shadow-xl flex-wrap">

        <h1 className="text-4xl font-bold">
          College Compass
        </h1>

        <div className="flex gap-4 flex-wrap items-center">

          <Link href="/">
            <button className="hover:text-yellow-300 text-lg font-semibold">
              Home
            </button>
          </Link>

          <button
            onClick={() => setShowTop(!showTop)}
            className="bg-yellow-400 text-black px-5 py-2 rounded-xl font-semibold"
          >
            {showTop
              ? "All Colleges"
              : "Top Colleges"}
          </button>

          <Link href="/compare">
            <button className="bg-white text-blue-700 px-5 py-2 rounded-xl font-semibold">
              Compare
            </button>
          </Link>

          <Link href="/placements">
            <button className="bg-green-500 text-white px-5 py-2 rounded-xl font-semibold">
              Placements
            </button>
          </Link>

          <Link href="/wishlist">
            <button className="bg-red-500 text-white px-5 py-2 rounded-xl font-semibold">
              Wishlist
            </button>
          </Link>

          <Link href="/locations">
            <button className="bg-purple-500 text-white px-5 py-2 rounded-xl font-semibold">
              Locations
            </button>
          </Link>

          <Link href="/contact">
            <button className="bg-cyan-500 text-white px-5 py-2 rounded-xl font-semibold">
              Contact
            </button>
          </Link>

          {!loggedUser ? (

            <Link href="/login">

              <button className="bg-pink-500 text-white px-5 py-2 rounded-xl font-semibold">

                Login

              </button>

            </Link>

          ) : (

            <button
              onClick={logout}
              className="bg-red-600 text-white px-5 py-2 rounded-xl font-semibold"
            >

              Logout

            </button>

          )}

        </div>

      </nav>

      {/* HERO */}
      <div className="text-center py-16 px-6">

        <h1 className="text-6xl font-extrabold text-blue-700 mb-6">

          Discover Your Dream College

        </h1>

        <p className="text-2xl text-gray-600 mb-10">

          Compare colleges, ratings and placements easily.

        </p>

        {loggedUser && (

          <p className="text-xl font-semibold text-green-700 mb-6">

            Logged in as:
            {" "}
            {loggedUser.email}

          </p>

        )}

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <input
            type="text"
            placeholder="Search colleges..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full max-w-2xl p-5 rounded-2xl border text-xl shadow-lg"
          />

          <select
            onChange={(e) =>
              setSort(e.target.value)
            }
            className="p-5 rounded-2xl border text-lg shadow-lg"
          >

            <option value="">
              Sort By
            </option>

            <option value="rating">
              Highest Rating
            </option>

            <option value="placements">
              Highest Placement
            </option>

          </select>

        </div>

      </div>

      {/* COLLEGES */}
      <div className="max-w-7xl mx-auto px-6 pb-20">

        <h2 className="text-5xl font-bold text-center mb-14 text-gray-800">

          {showTop
            ? "Top Colleges in India"
            : "All Colleges"}

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {filteredColleges.map((college) => (

            <div
              key={college.id}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:scale-105 transition duration-300"
            >

              <img
                src={college.image}
                alt={college.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-8">

                <h2 className="text-3xl font-bold mb-5 text-gray-800">

                  {college.name}

                </h2>

                <div className="space-y-3 text-lg">

                  <p>📍 {college.location}</p>

                  <p>💰 Fees: {college.fees}</p>

                  <p>⭐ Rating: {college.rating}</p>

                  <p>
                    🎯 Placement:
                    {" "}
                    ₹{college.placements} LPA
                  </p>

                </div>

                <div className="flex gap-4 mt-8">

                  <Link
                    href={`/college/${college.id}`}
                    className="w-full"
                  >

                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-xl font-semibold">

                      View Details

                    </button>

                  </Link>

                  <button
                    onClick={() =>
                      addToWishlist(college)
                    }
                    className="bg-red-500 text-white px-4 rounded-2xl hover:bg-red-600"
                  >

                    ❤️

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* FOOTER */}
      <footer className="bg-blue-700 text-white text-center py-8">

        <p className="text-xl">

          College Compass © 2026

        </p>

      </footer>

    </div>

  );

}