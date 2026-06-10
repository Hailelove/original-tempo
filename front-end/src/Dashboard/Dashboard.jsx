import ApplicationCard from "../components/ApplicationCard";
import Sidebar from "./Sidebar";

function Dashboard() {
  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-4xl font-black text-primary">Student Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <ApplicationCard />
          <ApplicationCard />
          <ApplicationCard />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
