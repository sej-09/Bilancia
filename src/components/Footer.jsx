export default function Footer() {
  return (
    <footer className="bg-white py-10 mt-20 border-t">
      <div className="text-center text-gray-600">
        <h4 className="text-xl font-semibold text-primary mb-2">
          Bilancia
        </h4>
        <p className="mb-4">
          Balance your money beautifully.
        </p>
        <p className="text-sm">
          © {new Date().getFullYear()} Bilancia. Built by Sejal.
        </p>
      </div>
    </footer>
  );
}