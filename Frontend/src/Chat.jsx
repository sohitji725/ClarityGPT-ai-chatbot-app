import "./Chat.css";
import { useContext, useState, useEffect } from "react";
import { MyContext } from "./MyContext.jsx"; // Ensure .jsx extension matches your setup
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css"; // Use github-dark for a dark theme

function Chat() {
  const { newChat, prevChats, reply,setNewChat } = useContext(MyContext);
  const [latestReply, setLatestReply] = useState(null);

useEffect(() => {
  if (!reply) return;   // agar reply empty/null hai to kuch mat karo

  setLatestReply("");   // naya reply aaya to reset
  const content = reply.split(" ");
  let idx = 0;

  const interval = setInterval(() => {
    setLatestReply(content.slice(0, idx + 1).join(" "));
    idx++;
    if (idx >= content.length) clearInterval(interval);
  }, 40);

  return () => clearInterval(interval);
}, [reply]);   // dependency me sirf reply rakho

//   useEffect(() => {
//   if (!reply || prevChats?.length) return;

//   const words = reply.split(" ");
//   let idx = 0;

//   const interval = setInterval(() => {
//     setLatestReply(prev => prev + (idx === 0 ? "" : " ") + words[idx]);
//     idx++;

//     if (idx >= words.length) clearInterval(interval);
//   }, 40); // adjust speed here

//   return () => clearInterval(interval);
// }, [reply]);

  return (
    <>
      {newChat && <h1>Start a New Chat!</h1>}
      <div className="chats">
        {/* {prevChats &&
          prevChats?.map((chat, idx) => (
            <div
              className={chat.role === "user" ? "userDiv" : "gptDiv"}
              key={idx}
            >
              {chat.role === "user" ? (
                <p className="userMessage">{chat.content}</p>
              ) : (
                <ReactMarkdown
                  rehypePlugins={[rehypeHighlight]} // Corrected prop name
                >
                  {chat.content}
                </ReactMarkdown>
              )}
            </div>
          ))}

        {prevChats.length > 0 && latestReply !== null && (
          <div className="gptDiv" key="typing">
            <ReactMarkdown
              rehypePlugins={[rehypeHighlight]} // Corrected prop name
            >
              {latestReply}
            </ReactMarkdown>
          </div>
        )} */}
        <div className="chats">
  {prevChats &&
    prevChats.map((chat, idx) => {
      // agar last GPT message hai aur typing effect chal raha hai, to skip kar do
      if (chat.role === "assistant" && idx === prevChats.length - 1 && latestReply !== null) {
        return null;
      }

      return (
        <div
          className={chat.role === "user" ? "userDiv" : "gptDiv"}
          key={idx}
        >
          {chat.role === "user" ? (
            <p className="userMessage">{chat.content}</p>
          ) : (
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
              {chat.content}
            </ReactMarkdown>
          )}
        </div>
      );
    })}

  {/* Typing effect ke liye last reply */}
  {latestReply !== null && (
    <div className="gptDiv" key="typing">
      <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
        {latestReply}
      </ReactMarkdown>
    </div>
  )}
</div>

      </div>
    </>
  );
}

export default Chat;
