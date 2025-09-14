import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Brain, CheckCircle2, XCircle } from "lucide-react";

export default function App() {
  const [open, setOpen] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);

  const playSound = (type) => {
    let audio;
    if (type === "click") audio = new Audio("/sounds/click.mp3");
    if (type === "success") audio = new Audio("/sounds/success.mp3");
    if (type === "error") audio = new Audio("/sounds/error.mp3");
    if (audio) audio.play();
  };

  const toggle = (section) => {
    playSound("click");
    setOpen(open === section ? null : section);
  };

  const checkQuiz = (answer) => {
    if (answer === "razão") {
      setQuizAnswer("correto");
      playSound("success");
    } else {
      setQuizAnswer("incorreto");
      playSound("error");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-center mb-6"
      >
        Filosofia de Immanuel Kant
      </motion.h1>

      <div className="grid gap-4">
        {/* Teoria do Conhecimento */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 bg-white shadow rounded-2xl cursor-pointer"
          onClick={() => toggle("conhecimento")}
        >
          <h2 className="flex items-center gap-2 font-semibold text-lg">
            <BookOpen size={20} /> Teoria do Conhecimento
          </h2>
          {open === "conhecimento" && (
            <p className="mt-2 text-gray-700">
              Kant afirma que o conhecimento surge da síntese entre a
              sensibilidade (experiência) e o entendimento (conceitos).
            </p>
          )}
        </motion.div>

        {/* Ética */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 bg-white shadow rounded-2xl cursor-pointer"
          onClick={() => toggle("etica")}
        >
          <h2 className="flex items-center gap-2 font-semibold text-lg">
            <Brain size={20} /> Ética do Dever
          </h2>
          {open === "etica" && (
            <p className="mt-2 text-gray-700">
              Para Kant, a moralidade está no agir por dever, obedecendo ao
              imperativo categórico: “Age apenas segundo uma máxima tal que
              possas ao mesmo tempo querer que ela se torne lei universal”.
            </p>
          )}
        </motion.div>

        {/* Quiz */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 bg-white shadow rounded-2xl"
        >
          <h2 className="flex items-center gap-2 font-semibold text-lg">
            <CheckCircle2 size={20} /> Quiz Kantiano
          </h2>
          <p className="mt-2 text-gray-700">
            Para Kant, o que guia o conhecimento: a experiência ou a razão?
          </p>
          <div className="flex gap-2 mt-2">
            <button
              className="px-3 py-1 bg-blue-500 text-white rounded-xl"
              onClick={() => checkQuiz("experiência")}
            >
              Experiência
            </button>
            <button
              className="px-3 py-1 bg-green-500 text-white rounded-xl"
              onClick={() => checkQuiz("razão")}
            >
              Razão
            </button>
          </div>
          {quizAnswer && (
            <p
              className={`mt-2 font-semibold ${
                quizAnswer === "correto" ? "text-green-600" : "text-red-600"
              }`}
            >
              {quizAnswer === "correto" ? "✔ Resposta correta!" : "✘ Tente novamente."}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}