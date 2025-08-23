import express from "express";
import Thread from "../models/thread.js";
const router = express.Router();
import getOpenAIAPIResponse from "../utils/openai.js"

//test
router.post("/test", async(req,res) =>{
try {
const thread = new Thread({
    threadId: "XYZ 2",
    title: "how to become programmer "
});
const response = await thread.save();
res.send(response);

} catch (error) {
    console.log("error", error)
    res.status(500).json({error: "faild to save "})
}
});


//get all threads

router.get("/thread", async(req,res) =>{
    try {
        
    const threads = await Thread.find().sort({updatedAt: -1});// decending order of most recent chats
    res.json(threads)
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "failed to fetch threads"})
    }
});

router.get("/thread/:threadId", async(req,res) =>{
    const {threadId} = req.params;
    try {
        const thread = await Thread.findOne({threadId});

        if(!thread){
            res.status(400).json({error: "thread not found"})
        }
                res.json(thread.messages);

    } catch (error) {
         console.log(error);
        res.status(500).json({error: "failed to fetch threads"})
    }
});

router.delete("/thread/:threadId", async(req,res)=>{
  const {threadId} = req.params
    try {
        const deletedthread = await Thread.findOneAndDelete({threadId})
if(!deletedthread){
    res.status(404).json({
        error: "thread not found"
    });

}

res.status(200).json({success: "thread deleted successfully"})
    } catch (error) {
                 console.log(error);
        res.status(500).json({error: "failed to fetch threads"})
    }
})

router.post("/chat", async (req, res) => {
  const { threadId, message } = req.body;

  if (!threadId || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    let thread = await Thread.findOne({ threadId });

    if (!thread) {
       // create new thread
      thread = new Thread({
        threadId,
        title: message, // using first message as title
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      });
    } 
    else{
      thread.messages.push({
        role: "user",
        content: message
      })
    }

  const assistantReply = await getOpenAIAPIResponse(message);
   thread.messages.push({
        role: "assistant",
        content: assistantReply,
      });
      thread.updatedAt = new Date();
   await thread.save();
    res.status(200).json({reply: assistantReply});

  } catch (err) {
    console.log("error", err);
    res.status(500).json({ error: "Failed to save message" });
  }
});

export default router;