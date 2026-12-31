import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 60000); // 1 хвилина
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full">
        <h3 className="text-xl font-semibold text-blue-700 mb-4">Зворотний зв’язок</h3>
        <form action="https://formspree.io/f/maejkyqv" method="POST" className="space-y-3">
          <input name="name" placeholder="Ім’я" required className="w-full border rounded px-3 py-2" />
          <input name="email" type="email" placeholder="Email" required className="w-full border rounded px-3 py-2" />
          <input name="phone" placeholder="Телефон" className="w-full border rounded px-3 py-2" />
          <textarea name="message" placeholder="Повідомлення" required className="w-full border rounded px-3 py-2 h-24" />
          <div className="flex gap-3">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Надіслати</button>
            <button type="button" onClick={() => setIsOpen(false)} className="border px-4 py-2 rounded">Закрити</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;