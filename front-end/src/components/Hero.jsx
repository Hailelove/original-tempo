function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-sky-500 opacity-95"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-white">
          <h1 className="text-5xl md:text-6xl font-black leading-tight">
            Online Original Degree
            <span className="block text-sky-300">Request System</span>
          </h1>

          <p className="mt-6 text-lg text-blue-100 leading-relaxed">
            Fast, secure and modern platform for requesting original degree,
            tempo and transcript online.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-white text-primary px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-soft">
              Apply Now
            </button>

            <button className="border border-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-primary transition-all">
              Track Status
            </button>
          </div>
        </div>

        <div className="glass rounded-3xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            Student Login
          </h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Student ID"
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-200"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-200"
            />

            <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold hover:bg-blue-800 transition-all">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Hero;
