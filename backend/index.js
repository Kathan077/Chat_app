const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const http = require("http") 

const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app)

const io =new Server(server,{
  cors:{
    origin:"http://localhost:5173",
    method:["GET","POST"]
  }
})

app.use(cors());
app.use(express.json());


connectDB();



app.use("/api/auth", authRoutes);


io.on("connection",(socket)=>{
  console.log("user connection ",socket.id)




  socket.on("sendMessage",(data)=>{
    io.emit("receiveMessage",data)

})
socket.on("disconnect",(data)=>{
    io.emit("User disconnected")

})

})





server.listen(5000, () => {
  console.log("kkk server");
});
