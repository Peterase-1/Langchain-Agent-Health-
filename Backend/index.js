import express from 'express';
import dotenv from 'dotenv';
import chatRouter from './routes/chatRoutes.js';
dotenv.config();


const app = express();

app.use(express.json());
const PORT = process.env.PORT || 5000;

app.get('/',(req,res)=>{
  res.send("Backend running")
})


app.use('/api',chatRouter);
app.listen(PORT,()=>{
  console.log(`server running on port ${PORT}`)
})