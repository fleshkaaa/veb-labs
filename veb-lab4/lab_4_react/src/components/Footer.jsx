import { useState, useEffect } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState(null);

  useEffect(() => {
    const info = {
      platform: navigator.platform || 'Невідома ОС',
      userAgent: navigator.userAgent,
    };

    localStorage.setItem('reactSystemInfo', JSON.stringify(info));
    const saved = JSON.parse(localStorage.getItem('reactSystemInfo'));
    setSysInfo(saved);
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-400 text-center py-6 px-4 mt-10 border-t border-slate-800">
      <p className="text-sm">
        &copy; 2026 Гудаш Максим. Лабораторна робота №4 •{' '}
        <a
          href="https://github.com/fleshkaaa/veb-labs"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:text-blue-300 underline font-medium"
        >
          GitHub Репозиторій
        </a>
      </p>

      {sysInfo && (
        <div className="mt-3 text-xs text-slate-500 max-w-3xl mx-auto break-words">
          <p><strong>ОС (localStorage):</strong> {sysInfo.platform}</p>
          <p><strong>Браузер (localStorage):</strong> {sysInfo.userAgent}</p>
        </div>
      )}
    </footer>
  );
}

export default Footer;
