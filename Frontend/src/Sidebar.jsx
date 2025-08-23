import "./Sidebar.css";
import logo from "./assets/images.png";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL; 
// agar CRA use kar rahe ho to: process.env.REACT_APP_API_BASE_URL

function Sidebar() {
  const {
    allThreads,
    setAllThreads,
    setReply,
    currThreadId,
    setNewChat,
    setPrompt,
    setPrevChats,
    setCurrThreadId,
  } = useContext(MyContext);

  const getAllThreads = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/thread`);
      const res = await response.json();
      const filteredData = res.map((thread) => ({
        threadId: thread.threadId,
        title: thread.title,
      }));
      setAllThreads(filteredData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  };

  const changeThread = async (newThreadId) => {
    setCurrThreadId(newThreadId);

    try {
      const response = await fetch(`${API_BASE_URL}/api/thread/${newThreadId}`);
      const res = await response.json();
      console.log(res);
      setPrevChats(res);
      setNewChat(false);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteThread = async (threadId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/thread/${threadId}`, {
        method: "DELETE",
      });
      const res = await response.json();
      console.log(res);

      setAllThreads((prev) =>
        prev.filter((thread) => thread.threadId !== threadId)
      );

      if (threadId === currThreadId) {
        createNewChat();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="sidebar">
      {/* Logo */}
      <button onClick={createNewChat}>
        <img src={logo} alt="Logo" className="logo" />
        <span>
          <i className="fa-solid fa-pen-to-square"></i>
        </span>
      </button>
      <ul className="history">
        {allThreads?.map((thread, idx) => (
          <li
            onClick={() => changeThread(thread.threadId)}
            className={thread.threadId === currThreadId ? "highlighted" : ""}
            key={idx}
          >
            {thread.title}
            <i
              onClick={(e) => {
                e.stopPropagation();
                deleteThread(thread.threadId);
              }}
              className="fa-solid fa-trash"
            ></i>
          </li>
        ))}
      </ul>
      <div className="sign">By ApnaCollege</div>
    </section>
  );
}

export default Sidebar;
