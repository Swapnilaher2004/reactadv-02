import { createContext, useState } from "react";
import { baseurl } from "../Baseurl";

export const Appcotext = createContext();

export default function AppcontextProvider({ children }) {
  const [loding, setloding] = useState(false);
  const [post, setpost] = useState([]);
  const [page, setpage] = useState(1);
  const [totalpages, settotalpages] = useState(null);

  async function fetchBlogsPost(page = 1) {
    setloding(true);
    let url = `${baseurl}?page=${page}`;

    try {
      const result = await fetch(url);
      const data = await result.json();
      setpage(data.page);
      setpost(data.posts);
      settotalpages(data.totalPages);
    } catch (error) {
      console.log("Error occurred in the API");
      setpage(1);
      setpost([]);
      settotalpages(null);
    }
    setloding(false);
  }

  function handlePageChange(page) {
    setpage(page);
    fetchBlogsPost(page);
  }

  const value = {
    loding,
    setloding,
    post,
    setpost,
    page,
    setpage,
    totalpages,
    settotalpages,
    handlePageChange,
    fetchBlogsPost,
  };

  return <Appcotext.Provider value={value}>{children}</Appcotext.Provider>;
}
