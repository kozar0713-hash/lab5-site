function Education() {
  return (
    <section id="education" className="bg-white rounded-xl shadow-md p-6 border border-slate-200 mb-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b-2 border-blue-100 pb-2">
        Освіта
      </h2>

      <article>
        <h3 className="text-lg font-semibold">Національний університет «Львівська політехніка»</h3>
        <p className="text-sm text-slate-500 mt-1">
          Бакалавр, спеціальність 125 «Кібербезпека», група КБ-21з · 2 курс
        </p>

        <p className="mt-4 font-medium">Ключові дисципліни:</p>
        <ol className="mt-2 list-decimal list-inside text-slate-700 text-sm space-y-1">
          <li>Комп’ютерні мережі та їх захист</li>
          <li>Бази даних та знань</li>
          <li>Кібербезпека IoT-середовища</li>
          <li>Технології веб-програмування</li>
        </ol>
      </article>

      <article className="mt-6">
        <h3 className="text-lg font-semibold">Онлайн-курси</h3>
        <ul className="mt-2 list-disc list-inside text-slate-700 text-sm space-y-1">
          <li>
            <a href="https://prometheus.org.ua" target="_blank" rel="noopener" className="text-blue-600 hover:underline">
              Prometheus
            </a>{' '}
            – «Безпека в Інтернеті під час війни: практичний курс»
          </li>
          <li>Cisco Networking Academy – Introduction to Cybersecurity</li>
        </ul>
      </article>
    </section>
  );
}

export default Education;