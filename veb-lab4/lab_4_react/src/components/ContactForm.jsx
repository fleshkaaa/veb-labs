import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000); // 1 хвилина (60000 мс)

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-6 rounded-xl shadow-2xl w-full max-w-md relative border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-4 text-2xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          aria-label="Закрити"
        >
          &times;
        </button>

        <h2 className="text-xl font-bold mb-1">Зворотний зв'язок</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Залиште свої контакти, і я зв'яжуся з вами.
        </p>

        <form
          action="https://formspree.io/f/xbgokwnk"
          method="POST"
          className="space-y-3"
        >
          <div>
            <label className="block text-sm font-medium mb-1">Ім'я</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Ваше ім'я"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="example@mail.com"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Номер телефону</label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="+380..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Повідомлення</label>
            <textarea
              name="message"
              rows="3"
              required
              placeholder="Ваш текст..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition cursor-pointer"
          >
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;