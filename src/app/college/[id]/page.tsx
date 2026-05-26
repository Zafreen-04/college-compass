"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const colleges = [

  {
    id: 1,
    name: "IIT Hyderabad",
    location: "Hyderabad",
    fees: "₹2,00,000",
    rating: 4.8,
    placements: "₹20 LPA",
    image: "/images/iit_hyd.jpeg",
    courses: "B.Tech, M.Tech, MBA",
    website: "https://www.iith.ac.in",
    contact: "+91 40 2301 6000",
    admission: "JEE Advanced",
  },

  {
    id: 2,
    name: "VIT Vellore",
    location: "Tamil Nadu",
    fees: "₹1,80,000",
    rating: 4.5,
    placements: "₹12 LPA",
    image: "/images/vit_velore.jpeg",
    courses: "B.Tech, MBA, MCA",
    website: "https://vit.ac.in",
    contact: "+91 416 220 2020",
    admission: "VITEEE",
  },

  {
    id: 3,
    name: "SRM University",
    location: "Chennai",
    fees: "₹2,20,000",
    rating: 4.3,
    placements: "₹10 LPA",
    image: "/images/srm.jpeg",
    courses: "B.Tech, MBA, Medical",
    website: "https://www.srmist.edu.in",
    contact: "+91 44 2741 7000",
    admission: "SRMJEEE",
  },

  {
    id: 4,
    name: "KL University",
    location: "Vijayawada",
    fees: "₹1,50,000",
    rating: 4.2,
    placements: "₹8 LPA",
    image: "/images/klu.jpeg",
    courses: "B.Tech, MBA",
    website: "https://www.kluniversity.in",
    contact: "+91 8645 350200",
    admission: "KL Entrance Exam",
  },

  {
    id: 5,
    name: "GITAM University",
    location: "Visakhapatnam",
    fees: "₹1,70,000",
    rating: 4.1,
    placements: "₹7 LPA",
    image: "/images/gitam.jpeg",
    courses: "Engineering, MBA",
    website: "https://www.gitam.edu",
    contact: "+91 891 2840501",
    admission: "GAT",
  },

  {
    id: 6,
    name: "IIT Madras",
    location: "Chennai",
    fees: "₹2,30,000",
    rating: 4.9,
    placements: "₹22 LPA",
    image: "/images/iit_madras.jpeg",
    courses: "B.Tech, M.Tech",
    website: "https://www.iitm.ac.in",
    contact: "+91 44 2257 8000",
    admission: "JEE Advanced",
  },

  {
    id: 7,
    name: "IIT Bombay",
    location: "Mumbai",
    fees: "₹2,40,000",
    rating: 4.9,
    placements: "₹24 LPA",
    image: "/images/iit_bombay.jpeg",
    courses: "Engineering, MBA",
    website: "https://www.iitb.ac.in",
    contact: "+91 22 2572 2545",
    admission: "JEE Advanced",
  },

  {
    id: 8,
    name: "IIT Delhi",
    location: "Delhi",
    fees: "₹2,35,000",
    rating: 4.8,
    placements: "₹23 LPA",
    image: "/images/iit_delhi.jpeg",
    courses: "Engineering, MBA",
    website: "https://home.iitd.ac.in",
    contact: "+91 11 2659 7135",
    admission: "JEE Advanced",
  },

  {
    id: 9,
    name: "NIT Trichy",
    location: "Tamil Nadu",
    fees: "₹1,60,000",
    rating: 4.6,
    placements: "₹14 LPA",
    image: "/images/nit_trichy.jpeg",
    courses: "B.Tech, M.Tech",
    website: "https://www.nitt.edu",
    contact: "+91 431 2503000",
    admission: "JEE Main",
  },

  {
    id: 10,
    name: "BITS Pilani",
    location: "Rajasthan",
    fees: "₹4,50,000",
    rating: 4.7,
    placements: "₹18 LPA",
    image: "/images/bits.jpeg",
    courses: "Engineering, Pharmacy",
    website: "https://www.bits-pilani.ac.in",
    contact: "+91 1596 245073",
    admission: "BITSAT",
  },

  {
    id: 11,
    name: "Manipal University",
    location: "Manipal",
    fees: "₹3,00,000",
    rating: 4.5,
    placements: "₹15 LPA",
    image: "/images/manipal_university.jpeg",
    courses: "Engineering, Medical",
    website: "https://www.manipal.edu",
    contact: "+91 820 2922400",
    admission: "MET",
  },

  {
    id: 12,
    name: "Amrita University",
    location: "Coimbatore",
    fees: "₹2,10,000",
    rating: 4.2,
    placements: "₹11 LPA",
    image: "/images/amrita_university.jpeg",
    courses: "Engineering, MBA",
    website: "https://www.amrita.edu",
    contact: "+91 422 2685000",
    admission: "AEEE",
  },

  {
    id: 13,
    name: "Osmania University",
    location: "Hyderabad",
    fees: "₹80,000",
    rating: 4.0,
    placements: "₹6 LPA",
    image: "/images/osmania_university.jpeg",
    courses: "Arts, Science",
    website: "https://www.osmania.ac.in",
    contact: "+91 40 2709 8000",
    admission: "TS EAMCET",
  },

  {
    id: 14,
    name: "JNTU Hyderabad",
    location: "Hyderabad",
    fees: "₹90,000",
    rating: 4.1,
    placements: "₹7 LPA",
    image: "/images/jntu.jpeg",
    courses: "Engineering",
    website: "https://jntuh.ac.in",
    contact: "+91 40 2315 8661",
    admission: "TS EAMCET",
  },

  {
    id: 15,
    name: "Andhra University",
    location: "Visakhapatnam",
    fees: "₹70,000",
    rating: 4.0,
    placements: "₹6 LPA",
    image: "/images/au.jpeg",
    courses: "Engineering, Arts",
    website: "https://www.andhrauniversity.edu.in",
    contact: "+91 891 2844000",
    admission: "AP EAMCET",
  },

  {
    id: 16,
    name: "Anna University",
    location: "Chennai",
    fees: "₹1,00,000",
    rating: 4.4,
    placements: "₹13 LPA",
    image: "/images/anna_university.jpeg",
    courses: "Engineering",
    website: "https://www.annauniv.edu",
    contact: "+91 44 2235 7080",
    admission: "TNEA",
  },

  {
    id: 17,
    name: "Delhi University",
    location: "Delhi",
    fees: "₹60,000",
    rating: 4.3,
    placements: "₹9 LPA",
    image: "/images/delhi_university.jpeg",
    courses: "Arts, Commerce",
    website: "https://www.du.ac.in",
    contact: "+91 11 2700 6900",
    admission: "CUET",
  },

  {
    id: 18,
    name: "Lovely Professional University",
    location: "Punjab",
    fees: "₹2,50,000",
    rating: 4.0,
    placements: "₹10 LPA",
    image: "/images/lpu.jpeg",
    courses: "Engineering, MBA",
    website: "https://www.lpu.in",
    contact: "+91 1824 404404",
    admission: "LPUNEST",
  },

  {
    id: 19,
    name: "Chandigarh University",
    location: "Punjab",
    fees: "₹2,20,000",
    rating: 4.1,
    placements: "₹11 LPA",
    image: "/images/cu.jpeg",
    courses: "Engineering, MBA",
    website: "https://www.cuchd.in",
    contact: "+91 160 3051003",
    admission: "CUCET",
  },

  {
    id: 20,
    name: "PES University",
    location: "Bangalore",
    fees: "₹3,20,000",
    rating: 4.5,
    placements: "₹16 LPA",
    image: "/images/pesu.jpeg",
    courses: "Engineering, MBA",
    website: "https://pes.edu",
    contact: "+91 80 2672 6622",
    admission: "PESSAT",
  },

];

export default function CollegeDetails() {

  const params = useParams();

  const college = colleges.find(
    (c) => c.id === Number(params.id)
  );

  if (!college) {

    return (

      <div className="min-h-screen flex justify-center items-center text-4xl font-bold">

        College Not Found

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-blue-50">

      <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">
          College Details
        </h1>

        <Link href="/">

          <button className="bg-white text-blue-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      <div className="max-w-5xl mx-auto p-10">

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          <img
            src={college.image}
            alt={college.name}
            className="w-full h-[400px] object-cover"
          />

          <div className="p-10">

            <h1 className="text-5xl font-bold mb-8 text-blue-700">

              {college.name}

            </h1>

            <div className="space-y-5 text-2xl">

              <p>📍 Location: {college.location}</p>

              <p>💰 Fees: {college.fees}</p>

              <p>⭐ Rating: {college.rating}</p>

              <p>🎯 Placement: {college.placements}</p>

              <p>📘 Courses: {college.courses}</p>

              <p>☎ Contact: {college.contact}</p>

              <p>📝 Admission: {college.admission}</p>

            </div>

            <a
              href={college.website}
              target="_blank"
              className="inline-block mt-10"
            >

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-xl font-semibold">

                Official Website

              </button>

            </a>

          </div>

        </div>

      </div>

    </div>

  );

}