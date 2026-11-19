import { useState, useEffect } from 'react';

const VARIANT_NUMBER = 6;

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Помилка завантаження відгуків:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="md:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 transition">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b-2 border-blue-500 pb-2 mb-4">
        Відгуки попередніх роботодавців
      </h2>

      {loading ? (
        <p className="text-slate-500 dark:text-slate-400">Завантаження відгуків...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-lg border-l-4 border-blue-500"
            >
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                {comment.name}
              </h3>
              <p className="text-xs text-blue-600 dark:text-blue-400 mb-2">
                {comment.email}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {comment.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;