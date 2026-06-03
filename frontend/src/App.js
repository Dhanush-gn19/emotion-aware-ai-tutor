import { useState } from "react";
import axios from "axios";

function App() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {

    if (message.trim() === "") return;

    // Add user message
    const userMessage = {
      sender: "user",
      text: message
    };

    setChat((prev) => [...prev, userMessage]);

    try {

      // Send to backend
      const response = await axios.post(
        "http://127.0.0.1:8000/chat",
        {
          message: message
        }
      );

      // Add AI response
      const aiMessage = {
        sender: "ai",
        text: response.data.response
      };

      setChat((prev) => [...prev, aiMessage]);

    } catch (error) {

      console.log(error);

      setChat((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Error connecting to AI backend."
        }
      ]);
    }

    setMessage("");
  };

  return (
    <div style={{
      backgroundColor: "#0f172a",
      height: "100vh",
      color: "white",
      display: "flex",
      flexDirection: "column",
      padding: "20px",
      fontFamily: "Arial"
    }}>

      <h1 style={{ textAlign: "center" }}>
        Emotion-Aware AI Tutor
      </h1>

      <div style={{
        flex: 1,
        overflowY: "auto",
        marginTop: "20px",
        padding: "10px",
        border: "1px solid #334155",
        borderRadius: "10px"
      }}>

        {chat.map((msg, index) => (
          <div
            key={index}
            style={{
              marginBottom: "10px",
              textAlign: msg.sender === "user" ? "right" : "left"
            }}
          >
            <span style={{
              backgroundColor:
                msg.sender === "user" ? "#38bdf8" : "#1e293b",
              padding: "10px",
              borderRadius: "10px",
              display: "inline-block",
              maxWidth: "70%"
            }}>
              {msg.text}
            </span>
          </div>
        ))}

      </div>

      <div style={{
        display: "flex",
        marginTop: "20px"
      }}>

        <input
          type="text"
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            outline: "none"
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#38bdf8",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default App;