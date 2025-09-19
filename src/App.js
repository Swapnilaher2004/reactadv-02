import './App.css';
import Header from './component/Header';
import Blogs from './component/Blogs';
import Pagination from './component/Pagination';
import { useContext, useEffect } from 'react';
import { Appcotext } from './ContexApp/AppContex';

function App() {
  const { fetchBlogsPost } = useContext(Appcotext);

  useEffect(() => {
    fetchBlogsPost();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <Header />
      <Blogs />
      <Pagination />
    </div>
  );
}

export default App;
