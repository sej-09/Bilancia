export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-6 bg-white shadow-sm">
      <h1 className="text-2xl font-semibold text-primary">
        Bilancia
      </h1>

      <button className="bg-primary text-white px-4 py-2 rounded-xl">
        Logout
      </button>
    </div>
  );
}