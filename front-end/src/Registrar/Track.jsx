function Track() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-soft">
          <h1 className="text-4xl font-black text-primary">
            Track Application
          </h1>

          <div className="flex gap-4 mt-8">
            <input
              type="text"
              placeholder="Application ID"
              className="flex-1 px-5 py-4 rounded-2xl border outline-none"
            />

            <button className="bg-primary text-white px-8 rounded-2xl font-bold">
              Search
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-soft mt-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Original Degree</h2>

              <p className="text-gray-500 mt-2">Submitted 2 days ago</p>
            </div>

            <span className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full font-semibold">
              Under Review
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Track;
