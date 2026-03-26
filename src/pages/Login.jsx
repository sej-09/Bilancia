export default function Login() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-96">
        <h2 className="text-2xl font-semibold text-primary mb-6 text-center">
          Login to Bilancia
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 border rounded-lg"
        />

        <button className="w-full bg-primary text-white p-3 rounded-lg">
          Login
        </button>
      </div>
    </div>
  );
}