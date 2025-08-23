import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { useContext, useEffect } from "react";
import { useState } from "react";
import { MyContext } from "./MyContext.jsx";
import { ScaleLoader } from "react-spinners";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL; 

function ChatWindow() {
  const { prompt, setPrompt, reply, setReply, currThreadId, setCurrThreadId,prevChats, setPrevChats } =
    useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [isOpen,setisOpen] = useState(false)
  const getReply = async () => {
    setLoading(true);
    // setNewChat(false)
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Use JSON.stringify to convert the object to a string
        message: prompt,
        threadId: currThreadId,
      }),
    };
    try {
      const response = await fetch("http://localhost:8080/api/chat", options); // Add options to fetch
      // if (!response.ok) {
      //   throw new Error("Network response was not ok");
      // }

      const res = await response.json(); // Parse the JSON response
      console.log(res);
      setReply(res.reply); // Assuming the API returns a reply field
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  // append new chat to prevChats
useEffect(()=>{
  if(prompt && reply){
    setPrevChats(prevChats =>
      [...prevChats, 
    { role: "user",  content: prompt  },
      { role: "assistant", content: reply }]
    )
  }
  setPrompt("")
},[reply])


  return (

    <div className="chatWindow">
      <div className="navbar">
        <span>
          ClarityGPT <i className="fa-solid fa-angle-down"></i>{" "}
        </span>
        <div className="userIconDiv" onClick={()=>setisOpen(!isOpen)} >
          <span className="userIcon">
            <i className="fa-solid fa-user"></i>
          </span>
        </div>
      </div>
{
  isOpen && (
            <div className="dropdown">
            <div className="dropDownItem"><i class="fa-solid fa-gear"></i>Setting</div>

<div className="dropDownItem"><i class="fa-solid fa-arrow-up-right-from-square"></i>Upgrade Plan</div>
<div className="dropDownItem"><i class="fa-solid fa-right-from-bracket"></i>LogOut</div>

            </div>

  )
}
      <Chat />
      <ScaleLoader color="#fff" loading={loading}></ScaleLoader>

      <div className="chatInput">
        <div className="userInput">
          <input
            type="text"
            placeholder="Ask anything"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? getReply() : "")}
          />
          <div id="submit" onClick={getReply}>
            {" "}
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>

        {/* Footer note */}
        <p className="info">
          SignnGPT can make mistakes. Check important info. Cookie Preferences.
        </p>
      </div>
    </div>
  );
}

export default ChatWindow;
