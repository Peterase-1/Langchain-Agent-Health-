import { handleHealthQuery } from "../agent/healthAgent.js";

export const chatController = async(req,res)=>{
  // Check if req.body exists before destructuring
  if (!req.body) {
    return res.status(400).json({message: "Request body is required"});
  }
  
  const {message} = req.body;
  
  if(!message){
    return res.status(400).json({message:"message is Required"});
  }

  try {
    const answer = await handleHealthQuery(message);
    return res.status(200).json({reply:answer});
  } catch (error) {
    console.error("Error in chatController:", error);
    
    // Handle specific OpenAI quota error
    if (error.message && error.message.includes('quota')) {
      return res.status(429).json({
        message: "Service temporarily unavailable due to usage limits. Please try again later."
      });
    }
    
    return res.status(500).json({message: "Internal server error"});
  }
}