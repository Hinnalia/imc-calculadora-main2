export function Navbar() {
  return (
    <nav className="w-full bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Saúde+ IMC</h1>
      <ul className="flex gap-6 text-lg">
        <li><a href="/" className="hover:underline">Home</a></li>
        <li><a href="/imc" className="hover:underline">IMC</a></li>
      </ul>
    </nav>
  );
}