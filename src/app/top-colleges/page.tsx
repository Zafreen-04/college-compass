export default function TopCollegesPage() {
  const colleges = [
    "IIT Bombay",
    "IIT Delhi",
    "IIT Madras",
    "BITS Pilani",
    "NIT Trichy",
    "VIT Vellore",
    "IISc Bangalore",
    "Delhi University",
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-5xl font-bold text-blue-700 mb-10 text-center">
        Top Ranked Colleges
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {colleges.map((college, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >
            <h2 className="text-2xl font-bold">
              #{index + 1} {college}
            </h2>
          </div>
        ))}
      </div>
    </main>
  );
}