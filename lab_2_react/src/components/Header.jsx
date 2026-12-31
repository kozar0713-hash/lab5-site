function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-8 px-6 rounded-2xl shadow-lg mb-8">
      <div className="flex flex-col sm:flex-row items-center gap-6 max-w-4xl mx-auto">
        <img
          src="/photo.svg"
          alt="Фото Козара Дмитра"
          className="w-28 h-28 rounded-full border-4 border-white/70 shadow-md"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold">Козар Дмитро Мар’янович</h1>
          <p className="mt-1 text-lg opacity-90">
            Студент спеціальності «Кібербезпека» · Junior
          </p>
        </div>
      </div>

      <nav className="mt-6 flex flex-wrap justify-center gap-3">
        <a href="#about" className="px-4 py-1.5 rounded-full border border-white/40 hover:bg-white hover:text-blue-800 transition">Про мене</a>
        <a href="#experience" className="px-4 py-1.5 rounded-full border border-white/40 hover:bg-white hover:text-blue-800 transition">Досвід</a>
        <a href="#education" className="px-4 py-1.5 rounded-full border border-white/40 hover:bg-white hover:text-blue-800 transition">Освіта</a>
        <a href="#skills" className="px-4 py-1.5 rounded-full border border-white/40 hover:bg-white hover:text-blue-800 transition">Навички</a>
        <a href="#contacts" className="px-4 py-1.5 rounded-full border border-white/40 hover:bg-white hover:text-blue-800 transition">Контакти</a>
      </nav>
    </header>
  );
}

export default Header;