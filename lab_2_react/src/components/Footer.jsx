import { useState, useEffect } from 'react';

function Footer() {
  const [systemInfo, setSystemInfo] = useState('');

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
    };
    localStorage.setItem('systemInfo', JSON.stringify(info));
    const saved = localStorage.getItem('systemInfo');
    if (saved) setSystemInfo(JSON.parse(saved));
  }, []);

  return (
    <footer className="bg-gray-100 text-gray-600 text-center py-6 mt-10 rounded-xl shadow">
      <p className="text-sm">
        © 2026 Козар Дмитро. Резюме створено в межах лабораторної роботи з дисципліни «Технології веб-програмування».
      </p>
      {systemInfo && (
        <p className="text-xs mt-2 opacity-70">
          Платформа: {systemInfo.platform} | Мова: {systemInfo.language}
        </p>
      )}
    </footer>
  );
}

export default Footer;