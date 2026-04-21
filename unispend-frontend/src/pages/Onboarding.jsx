import React, { useState } from 'react';

const Onboarding = ({ onNext }) => {
  const [currentStep, setCurrentStep] = useState(0);

  // Contenu des trois premiers écrans du prototype
  const steps = [
    {
      icon: "📊",
      title: "Visualisez toutes vos dépenses en un seul endroit",
      description: "Obtenez une vue d'ensemble claire de vos finances avec des graphiques intuitifs."
    },
    {
      icon: "⏱️",
      title: "Transactions en temps réel",
      description: "Suivez vos mouvements d'argent instantanément depuis toutes vos institutions financières."
    },
    {
      icon: "🛡️",
      title: "Sécurisé — Transparent — Simple",
      description: "Visualisez toutes vos dépenses en un seul endroit et maîtrisez votre budget."
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onNext(); // Appelé sur le dernier écran (bouton "Commencer")
    }
  };

  return (
    <div className="min-h-screen bg-[#1e3a8a] flex flex-col items-center justify-center p-6 text-white text-center transition-all duration-500">
      
      {/* Icône/Logo dynamique selon l'étape */}
      <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center text-4xl mb-10 shadow-2xl border border-white/10 animate-pulse">
        {steps[currentStep].icon}
      </div>
      
      {/* Texte dynamique */}
      <div className="min-h-[160px]"> 
        <h1 className="text-3xl font-black mb-4 tracking-tight px-4 leading-tight">
          {steps[currentStep].title}
        </h1>
        <p className="opacity-70 max-w-xs mx-auto mb-16 font-medium leading-relaxed">
          {steps[currentStep].description}
        </p>
      </div>

      {/* Bouton - Change de texte sur le dernier écran */}
      <button 
        onClick={handleNext}
        className="w-full max-w-xs bg-blue-500 hover:bg-blue-400 py-5 rounded-[2rem] font-black text-lg shadow-xl transition-all active:scale-95"
      >
        {currentStep === steps.length - 1 ? "Commencer" : "Suivant"}
      </button>

      {/* Indicateurs de progression dynamiques */}
      <div className="flex gap-2 mt-12">
        {steps.map((_, index) => (
          <div 
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentStep ? "w-8 bg-white" : "w-2 bg-white/30"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Onboarding;