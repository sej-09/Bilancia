import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";

export default function Dashboard() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />

      <div className="px-12 py-10">

        {/* Page Title */}
        <h2 className="text-3xl font-semibold text-primary mb-8">
          Dashboard Overview
        </h2>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <SummaryCard title="Total Income" amount="₹45,000" />
          <SummaryCard title="Total Expense" amount="₹25,000" />
          <SummaryCard title="Balance" amount="₹20,000" />
        </div>

        {/* Charts Placeholder */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold text-primary mb-4">
              Expense Breakdown
            </h3>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Pie Chart Coming Soon
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold text-primary mb-4">
              Monthly Overview
            </h3>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Bar Chart Coming Soon
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}