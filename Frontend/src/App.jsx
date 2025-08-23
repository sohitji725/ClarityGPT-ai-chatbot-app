import "./App.css";
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import { MyContext } from "./MyContext.jsx";
import { useEffect, useState } from "react";
import {v1 as uuidv1} from "uuid";


  function App() {
  useEffect(() => {
    fetch("https://claritygpt-ai-chatbot-app-server.onrender.com")
      
  }, []);
  // values you want to share globally
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1)
  const [prevChats,setPrevChats]  = useState([]) // stores all chats of curr threads
  const [newChat,setNewChat] = useState(true)
  const [allThreads, setAllThreads] = useState([])

  const providerValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    prevChats,
    setPrevChats,
    newChat, 
    setNewChat,
    allThreads,
    setAllThreads
  };

  return (
    <div className="app">
      <MyContext.Provider value={providerValues}>
        <Sidebar />
        <ChatWindow />
      </MyContext.Provider>
    </div>
  );
}

export default App;
