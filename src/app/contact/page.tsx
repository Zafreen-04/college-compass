"use client";

import Link from "next/link";

const colleges = [

  {
    name: "IIT Hyderabad",
    email: "contact@iith.ac.in",
    phone: "+91 40 2301 6000",
    website: "www.iith.ac.in",
    image: "/images/iit_hyd.jpeg",
  },

  {
    name: "VIT Vellore",
    email: "admissions@vit.ac.in",
    phone: "+91 416 220 2020",
    website: "www.vit.ac.in",
    image: "/images/vit_velore.jpeg",
  },

  {
    name: "SRM University",
    email: "info@srmist.edu.in",
    phone: "+91 44 2745 5510",
    website: "www.srmist.edu.in",
    image: "/images/srm.jpeg",
  },

  {
    name: "KL University",
    email: "info@kluniversity.in",
    phone: "+91 8645 350200",
    website: "www.kluniversity.in",
    image: "/images/klu.jpeg",
  },

  {
    name: "GITAM University",
    email: "admissions@gitam.edu",
    phone: "+91 891 2840501",
    website: "www.gitam.edu",
    image: "/images/gitam.jpeg",
  },

  {
    name: "IIT Madras",
    email: "info@iitm.ac.in",
    phone: "+91 44 2257 8000",
    website: "www.iitm.ac.in",
    image: "/images/iit_madras.jpeg",
  },

  {
    name: "IIT Bombay",
    email: "info@iitb.ac.in",
    phone: "+91 22 2572 2545",
    website: "www.iitb.ac.in",
    image: "/images/iit_bombay.jpeg",
  },

  {
    name: "IIT Delhi",
    email: "info@iitd.ac.in",
    phone: "+91 11 2659 7135",
    website: "www.iitd.ac.in",
    image: "/images/iit_delhi.jpeg",
  },

  {
    name: "NIT Trichy",
    email: "registrar@nitt.edu",
    phone: "+91 431 250 3000",
    website: "www.nitt.edu",
    image: "/images/nit_trichy.jpeg",
  },

  {
    name: "BITS Pilani",
    email: "admissions@bits-pilani.ac.in",
    phone: "+91 1596 242205",
    website: "www.bits-pilani.ac.in",
    image: "/images/bits.jpeg",
  },

  {
    name: "Manipal University",
    email: "admissions@manipal.edu",
    phone: "+91 820 2922208",
    website: "www.manipal.edu",
    image: "/images/manipal_university.jpeg",
  },

  {
    name: "Amrita University",
    email: "admissions@amrita.edu",
    phone: "+91 422 2685000",
    website: "www.amrita.edu",
    image: "/images/amrita_university.jpeg",
  },

  {
    name: "Osmania University",
    email: "registrar@osmania.ac.in",
    phone: "+91 40 2709 8000",
    website: "www.osmania.ac.in",
    image: "/images/osmania_university.jpeg",
  },

  {
    name: "JNTU Hyderabad",
    email: "registrar@jntuh.ac.in",
    phone: "+91 40 2315 8661",
    website: "www.jntuh.ac.in",
    image: "/images/jntu.jpeg",
  },

  {
    name: "Andhra University",
    email: "registrar@andhrauniversity.edu.in",
    phone: "+91 891 2844000",
    website: "www.andhrauniversity.edu.in",
    image: "/images/au.jpeg",
  },

  {
    name: "Anna University",
    email: "info@annauniv.edu",
    phone: "+91 44 2235 7080",
    website: "www.annauniv.edu",
    image: "/images/anna_university.jpeg",
  },

  {
    name: "Delhi University",
    email: "registrar@du.ac.in",
    phone: "+91 11 2766 7799",
    website: "www.du.ac.in",
    image: "/images/delhi_university.jpeg",
  },

  {
    name: "Lovely Professional University",
    email: "admissions@lpu.co.in",
    phone: "+91 1824 517000",
    website: "www.lpu.in",
    image: "/images/lpu.jpeg",
  },

  {
    name: "Chandigarh University",
    email: "info@cumail.in",
    phone: "+91 160 3051003",
    website: "www.cuchd.in",
    image: "/images/cu.jpeg",
  },

  {
    name: "PES University",
    email: "admissions@pes.edu",
    phone: "+91 80 2672 6622",
    website: "www.pes.edu",
    image: "/images/pesu.jpeg",
  },

];

export default function ContactPage() {

  return (

    <div className="min-h-screen bg-blue-50">

      {/* NAVBAR */}
      <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold">

          College Contacts

        </h1>

        <Link href="/">

          <button className="bg-white text-blue-700 px-5 py-2 rounded-xl font-semibold">

            Home

          </button>

        </Link>

      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto p-10">

        <h2 className="text-5xl font-bold text-center mb-14 text-gray-800">

          Contact Information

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

                <p className="text-lg mb-3">

                  📧 {college.email}

                </p>

                <p className="text-lg mb-3">

                  📞 {college.phone}

                </p>

                <p className="text-lg text-blue-700 font-semibold">

                  🌐 {college.website}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}