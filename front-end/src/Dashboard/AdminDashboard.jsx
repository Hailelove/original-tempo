function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-72 bg-primary text-white p-8">
        <h1 className="text-3xl font-black">Registrar</h1>

        <nav className="mt-10 space-y-4">
          <a href="/admin" className="block bg-blue-800 px-5 py-4 rounded-2xl">
            Dashboard
          </a>

          <a
            href="/applications"
            className="block hover:bg-blue-800 px-5 py-4 rounded-2xl"
          >
            Applications
          </a>

          <a
            href="/reports"
            className="block hover:bg-blue-800 px-5 py-4 rounded-2xl"
          >
            Reports
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h1 className="text-4xl font-black text-primary">
          Registrar Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-6 mt-10">
          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <h2 className="text-gray-500">Total Requests</h2>

            <p className="text-4xl font-black mt-4">320</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <h2 className="text-gray-500">Approved</h2>

            <p className="text-4xl font-black mt-4">200</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <h2 className="text-gray-500">Pending</h2>

            <p className="text-4xl font-black mt-4">90</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <h2 className="text-gray-500">Rejected</h2>

            <p className="text-4xl font-black mt-4">30</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
