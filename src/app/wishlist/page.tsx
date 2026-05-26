"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function WishlistPage() {

  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {

    const savedWishlist =
      JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

    setWishlist(savedWishlist);

  }, []);

  const removeCollege = (id: number) => {

    const updatedWishlist =
      wishlist.filter(
        (college) => college.id !== id
      );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

  };

  return (

    <div className="min-h-screen bg-blue-50">

      <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">
          Wishlist
        </h1>

        <Link href="/">

          <button className="bg-white text-blue-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      <div className="max-w-7xl mx-auto p-8">

        {wishlist.length === 0 ? (

          <h2 className="text-3xl font-bold text-center mt-20">

            No Colleges Added Yet ❤️

          </h2>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

            {wishlist.map((college) => (

              <div
                key={college.id}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >

                <img
                  src={college.image}
                  alt={college.name}
                  className="w-full h-60 object-cover"
                />

                <div className="p-8">

                  <h2 className="text-3xl font-bold mb-4">
                    {college.name}
                  </h2>

                  <p className="text-lg">
                    📍 {college.location}
                  </p>

                  <p className="text-lg mt-2">
                    💰 {college.fees}
                  </p>

                  <p className="text-lg mt-2">
                    ⭐ {college.rating}
                  </p>

                  <button
                    onClick={() =>
                      removeCollege(college.id)
                    }
                    className="mt-6 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl w-full"
                  >

                    Remove

                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}