import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { io } from "socket.io-client"
import "../Chat_css/Chat.css"


const socket = io("http://localhost:5000")

function Dashboard() {

  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (!user) {
      navigate("/")
    }
  }, [user, navigate])

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data])
    })
  }, [])

  const sendMessage = () => {
    if (message.trim() === "") return

    socket.emit("sendMessage", {
      user: user.username,
      text: message
    })

    setMessage("")
  }

  const logout = () => {
    localStorage.removeItem("user")
    navigate("/")
  }

  return (

   
    <div className="chat-container">

    <h2>Chat Room</h2>
  

    <div className="messages">
         <button onClick={logout} className="login" >Log out</button>
      {messages.map((msg, index) => (
        <div key={index} className="message">
          <b>{msg.user}:</b> {msg.text}
        </div>
      ))}
    </div>

    <div className="input-box">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message"
      />
      <button onClick={sendMessage}>Send</button>
    </div>

  </div>
)

}

export default Dashboard
