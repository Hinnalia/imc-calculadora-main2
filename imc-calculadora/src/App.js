import React, { useState } from "react";
import { FaGlobe, FaCalculator } from "react-icons/fa";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

function IMC() {
  const [language, setLanguage] = useState("PT");
  const [system, setSystem] = useState("metric");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const texts = {
    PT: {
      title: "Calculadora de IMC",
      weight: system === "metric" ? "Peso (kg)" : "Peso (lb)",
      height: system === "metric" ? "Altura (m)" : "Altura (in)",
      calc: "Calcular",
      result: "Seu IMC é:",
      metric: "Métrico",
      imperial: "Imperial",
      categories: [
        { max: 18.5, text: "Abaixo do peso", color: "text-yellow-500" },
        { max: 24.9, text: "Normal", color: "text-green-500" },
        { max: 29.9, text: "Sobrepeso", color: "text-orange-500" },
        { max: Infinity, text: "Obesidade", color: "text-red-500" },
      ],
    },
    ENG: {
      title: "BMI Calculator",
      weight: system === "metric" ? "Weight (kg)" : "Weight (lb)",
      height: system === "metric" ? "Height (m)" : "Height (in)",
      calc: "Calculate",
      result: "Your BMI is:",
      metric: "Metric",
      imperial: "Imperial",
      categories: [
        { max: 18.5, text: "Underweight", color: "text-yellow-500" },
        { max: 24.9, text: "Normal", color: "text-green-500" },
        { max: 29.9, text: "Overweight", color: "text-orange-500" },
        { max: Infinity, text: "Obesity", color: "text-red-500" },
      ],
    },
  };

  const handleCalculate = () => {
    if (!weight || !height) return;

    let bmiValue = 0;
    if (system === "metric") {
      bmiValue = weight / (height * height);
    } else {
      bmiValue = (weight / (height * height)) * 703;
    }

    const roundedBmi = bmiValue.toFixed(2);
    setBmi(roundedBmi);
    const cat = texts[language].categories.find((c) => roundedBmi <= c.max);
    setCategory(cat);
  };

  const toggleLanguage = () => {
    setLanguage(language === "PT" ? "ENG" : "PT");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-200 to-blue-400 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold flex items-center gap-3 text-blue-600">
            <FaCalculator /> {texts[language].title}
          </h1>
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-3 py-2 border border-blue-500 rounded-lg text-blue-500 font-semibold hover:bg-blue-500 hover:text-white transition"
          >
            <FaGlobe /> {language === "PT" ? "ENG" : "PT-BR"}
          </button>
        </div>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setSystem("metric")}
            className={`px-5 py-2 rounded-lg font-semibold transition ${
              system === "metric"
                ? "bg-blue-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {texts[language].metric}
          </button>
          <button
            onClick={() => setSystem("imperial")}
            className={`px-5 py-2 rounded-lg font-semibold transition ${
              system === "imperial"
                ? "bg-blue-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {texts[language].imperial}
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={texts[language].weight}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder={texts[language].height}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-500 text-white py-3 rounded-lg font-bold text-lg shadow-md hover:bg-blue-600 transition"
        >
          {texts[language].calc}
        </button>

        {bmi && (
          <div className="mt-8 text-center">
            <p className="text-lg font-semibold">{texts[language].result}</p>
            <p className={`text-4xl font-extrabold mt-2 ${category.color}`}>
              {bmi}
            </p>
            <p className="text-xl font-semibold mt-1">{category.text}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/imc" element={<IMC />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}