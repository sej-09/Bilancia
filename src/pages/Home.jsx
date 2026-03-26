import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-accent/20">

      {/* Navbar */}
      <div className="flex justify-between items-center px-12 py-6">
        <h1 className="relative text-4xl md:text-5xl font-bold tracking-wide text-primary"style={{ fontFamily: "Playfair Display" }}>
            Bilancia
            <span className="absolute left-0 -bottom-2 w-full h-1 bg-accent rounded-full"></span>
        </h1>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-600 hover:text-primary">
            Home
          </Link>
          <Link
            to="/login"
            className="border border-primary px-4 py-2 rounded-xl text-primary hover:bg-primary hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-primary text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 pt-24">

        <h2 className="text-5xl md:text-6xl font-bold text-primary leading-tight max-w-3xl">
          Balance your money <br />
          without the chaos.
        </h2>

        <p className="mt-6 text-gray-600 max-w-xl text-lg">
          Bilancia helps you track income, control expenses,
          and visualize your financial growth — beautifully and effortlessly.
        </p>

        <div className="flex gap-6 mt-10">
          <Link
            to="/signup"
            className="bg-primary text-white px-8 py-3 rounded-2xl shadow-md hover:scale-105 transition"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-primary text-primary px-8 py-3 rounded-2xl hover:bg-primary hover:text-white transition"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-32 px-12">
        <h3 className="text-3xl font-semibold text-center text-primary mb-16">
          Designed for clarity and balance
        </h3>

        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h4 className="text-xl font-semibold text-primary mb-4">
              Visual Insights
            </h4>
            <p className="text-gray-600">
              Understand your spending with interactive charts and monthly comparisons.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h4 className="text-xl font-semibold text-primary mb-4">
              Smart Tracking
            </h4>
            <p className="text-gray-600">
              Log income and expenses effortlessly with clean categorization.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <h4 className="text-xl font-semibold text-primary mb-4">
              Savings Goals
            </h4>
            <p className="text-gray-600">
              Set targets and monitor your financial progress in real time.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-32 bg-primary text-white py-20 text-center">
        <h3 className="text-3xl font-semibold mb-6">
          Ready to take control of your money?
        </h3>

        <Link
          to="/signup"
          className="bg-white text-primary px-8 py-3 rounded-2xl font-medium hover:opacity-90 transition"
        >
          Create Your Account
        </Link>
      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}