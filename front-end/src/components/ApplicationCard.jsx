import { FileText, Clock } from "lucide-react";

function ApplicationCard() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-soft hover:-translate-y-2 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="bg-blue-100 p-4 rounded-2xl">
          <FileText className="text-primary" />
        </div>

        <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
          Pending
        </span>
      </div>

      <h2 className="mt-6 text-2xl font-bold">Original Degree</h2>

      <p className="text-gray-500 mt-2">Request submitted successfully.</p>

      <div className="mt-6 flex items-center gap-2 text-gray-500">
        <Clock size={18} />2 days ago
      </div>
    </div>
  );
}

export default ApplicationCard;
