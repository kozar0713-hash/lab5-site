function Contacts() {
  return (
    <section id="contacts" className="bg-white rounded-xl shadow-md p-6 border border-slate-200 mb-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b-2 border-blue-100 pb-2">
        Контакти
      </h2>

      <address className="not-italic space-y-2 text-slate-700">
        <p>
          <span className="font-medium">Email:</span>{' '}
          <a href="mailto:kozardmytro@example.com" className="text-blue-600 hover:underline">
            kozardmytro@example.com
          </a>
        </p>
        <p>
          <span className="font-medium">Телефон:</span>{' '}
          <a href="tel:+380670000000" className="text-blue-600 hover:underline">
            +380 67 000 55 88
          </a>
        </p>
        <p>
          <span className="font-medium">GitHub:</span>{' '}
          <a href="https://github.com" target="_blank" rel="noopener" className="text-blue-600 hover:underline">
            github.com/kozardmytro
          </a>
        </p>
      </address>
    </section>
  );
}

export default Contacts;