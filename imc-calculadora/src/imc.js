import { useState } from "react";

export function IMC() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcular() {
    if (!peso || !altura) return;
    const imc = (peso / (altura * altura)).toFixed(2);
    setResultado(imc);
  }

  return (
    <div className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Calculadora IMC</h2>
      <div className="flex flex-col gap-4 max-w-sm mx-auto">
        <input type="number" placeholder="Peso (kg)" className="border p-2 rounded" onChange={(e) => setPeso(e.target.value)} />
        <input type="number" placeholder="Altura (m)" className="border p-2 rounded" onChange={(e) => setAltura(e.target.value)} />
        <button onClick={calcular} className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">Calcular IMC</button>
      </div>
      {resultado && (<p className="mt-6 text-xl">Seu IMC é: <strong>{resultado}</strong></p>)}
    </div>
  );
}