function About() {
  return (
    <section id="about" className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
      <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b-2 border-blue-100 pb-2">
        Про мене
      </h2>
      <p className="text-slate-700 leading-relaxed">
        Студент 2 курсу заочної форми навчання Національного університету «Львівська політехніка» за спеціальністю 125 «Кібербезпека». Цікавлюся захистом комп’ютерних мереж, безпекою вебзастосунків і баз даних. Маю практичний досвід налаштування мереж Cisco, роботи з MySQL та створення вебсайтів на HTML, CSS, JavaScript і PHP.
      </p>
      <p className="text-slate-700 leading-relaxed mt-3">
        Шукаю позицію <em className="font-semibold text-blue-800">Junior SOC Analyst</em> або подібну, де зможу застосувати знання з мережевої безпеки.
      </p>
    </section>
  );
}

export default About;