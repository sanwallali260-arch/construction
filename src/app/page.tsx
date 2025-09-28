export default function HomePage() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold text-slate-800 mb-4">StoneBridge Construction</h2>
          <p className="text-gray-600 mb-6">
            We deliver high-quality residential and commercial construction projects
            on time and on budget. From design and planning to build and handover —
            we manage the process with safety and precision.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <li className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold">Design & Planning</h4>
              <p className="text-sm text-gray-500">Architectural & structural planning.</p>
            </li>
            <li className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold">General Contracting</h4>
              <p className="text-sm text-gray-500">End-to-end project delivery.</p>
            </li>
            <li className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold">Renovation</h4>
              <p className="text-sm text-gray-500">Modernization & retrofit works.</p>
            </li>
          </ul>
        </div>

        <div>
          <img src="/hero.jpg" alt="Construction site" className="w-full h-64 object-cover rounded-lg shadow" />
        </div>
      </div>

      <section className="mt-12">
        <h3 className="text-2xl font-semibold mb-4">Why choose us</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-semibold mb-2">Experienced Team</h4>
            <p className="text-gray-600 text-sm">Licensed engineers, architects and certified builders.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-semibold mb-2">Quality Materials</h4>
            <p className="text-gray-600 text-sm">We use certified materials and trusted suppliers.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-semibold mb-2">Safety First</h4>
            <p className="text-gray-600 text-sm">Strict on-site safety protocols and training.</p>
          </div>
        </div>
      </section>
    </section>
  );
}
