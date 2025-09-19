import React, { useContext } from 'react';
import { Appcotext } from '../ContexApp/AppContex';
import Spinner from './Spinner';

const Blogs = () => {
  const { loding, post } = useContext(Appcotext);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {loding ? (
        <Spinner />
      ) : post.length === 0 ? (
        <p className="text-center text-gray-400">No posts found.</p>
      ) : (
        post.map((post, index) => (
          <div
            key={index}
            className="mb-6 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-md text-white"
          >
            <h2 className="text-2xl font-bold text-cyan-400 mb-2">{post.title}</h2>
            <p className="text-sm text-gray-300 mb-1">
              By {post.author} | {post.category} | {post.date}
            </p>
            <p className="text-gray-100">{post.content}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Blogs;
