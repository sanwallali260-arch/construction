export default function ProjectsPage() {
  const projects = [
    {
      title: "Riverside Apartments",
      location: "Lahore",
      img: "/project1.jpg",
      summary: "20-unit residential complex with modern amenities."
    },
    {
      title: "Greenfield Mall",
      location: "Karachi",
      img: "/project2.jpg",
      summary: "Two-floor retail mall with integrated parking."
    },
    {
      title: "Central Office Tower",
      location: "Islamabad",
      img: "/project3.jpg",
      summary: "Premium office tower with sustainable features."
    },
  ];

  return (
    <section>
      <h2 className="text-3xl font-semibold mb-6">Selected Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.title} className="bg-white rounded-lg shadow overflow-hidden">
            <img src={p.img} alt={p.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.location}</p>
              <p className="mt-2 text-gray-600 text-sm">{p.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
