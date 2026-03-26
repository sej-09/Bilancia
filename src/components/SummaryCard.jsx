export default function SummaryCard({ title, amount }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className="text-2xl font-semibold text-primary mt-2">
        {amount}
      </p>
    </div>
  );
}