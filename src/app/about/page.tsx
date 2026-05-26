"use client";

import Link from "next/link";

export default function AboutPage() {

  return (

    <div className="min-h-screen bg-blue-50">

      {/* NAVBAR */}
      <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">

          About Project

        </h1>

        <Link href="/">

          <button className="bg-white text-blue-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto p-10">

        <div className="bg-white shadow-2xl rounded-3xl p-10">

          <h2 className="text-5xl font-bold text-blue-700 mb-8 text-center">

            College Compass

          </h2>

          <p className="text-xl text-gray-700 leading-10">

            College Compass is a smart college comparison
            web application developed using Next.js,
            React.js and Tailwind CSS.

            This platform helps students compare
            colleges based on:

          </p>

          <div className="mt-8 space-y-4 text-2xl">

            <p>✅ College Ratings</p>

            <p>✅ Placement Packages</p>

            <p>✅ Locations</p>

            <p>✅ Fees Structure</p>

            <p>✅ Wishlist Feature</p>

            <p>✅ Login & Signup Authentication</p>

            <p>✅ College Detail Pages</p>

            <p>✅ Top College Filtering</p>

            <p>✅ Search and Sorting</p>

          </div>

          <div className="mt-10">

            <h3 className="text-3xl font-bold text-blue-700 mb-5">

              Technologies Used

            </h3>

            <div className="space-y-3 text-xl">

              <p>💻 Next.js</p>

              <p>💻 React.js</p>

              <p>💻 Tailwind CSS</p>

              <p>💻 TypeScript</p>

              <p>💻 Local Storage</p>

            </div>

          </div>

          <div className="mt-12 text-center">

            <h3 className="text-3xl font-bold text-green-700 mb-4">

              Project Goal

            </h3>

            <p className="text-xl text-gray-700 leading-9">

              The goal of this project is to help students
              easily discover, compare and choose the
              best colleges for their future careers.

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}