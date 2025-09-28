export default function ServicesPage() {
  const services = [
    {
      title: "Residential Construction",
      desc: "Custom homes, multi-family buildings, and site management."
    },
    {
      title: "Commercial Construction",
      desc: "Retail, offices, and light-industrial buildings."
    },
    {
      title: "Project Management",
      desc: "Full project oversight from scheduling to closeout."
    },
    {
      title: "Renovation & Retrofit",
      desc: "Interior & exterior upgrades, energy efficiency retrofits."
    },
  ];

  return (
    <section>
      <h2 className="text-3xl font-semibold mb-6">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s) => (
          <article key={s.title} className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-medium mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
