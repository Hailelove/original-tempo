import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-black text-primary">
            University Services
          </h2>

          <p className="text-gray-500 mt-4">
            Apply online for academic documents.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-3xl p-8 shadow-soft hover:-translate-y-2 transition-all">
            <h3 className="text-2xl font-bold">Original Degree</h3>

            <p className="mt-4 text-gray-500">
              Request original degree online.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-soft hover:-translate-y-2 transition-all">
            <h3 className="text-2xl font-bold">Tempo Certificate</h3>

            <p className="mt-4 text-gray-500">
              Secure temporary certificate request.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-soft hover:-translate-y-2 transition-all">
            <h3 className="text-2xl font-bold">Transcript</h3>

            <p className="mt-4 text-gray-500">
              Fast transcript processing system.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
