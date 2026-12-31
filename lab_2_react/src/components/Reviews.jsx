import { useState, useEffect } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/10/comments')
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="reviews" className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-100">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4 pb-2 border-b">Відгуки</h2>
      <div className="space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="font-medium text-gray-800">{comment.name}</p>
            <p className="text-sm text-gray-500">{comment.email}</p>
            <p className="mt-1 text-gray-700">{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;