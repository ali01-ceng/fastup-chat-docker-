import React, { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [listening, setListening] = useState(false);

  let recognition;
  if ("webkitSpeechRecognition" in window) {
    recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage(transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };
  } else {
    alert("Your browser does not support Speech Recognition API");
  }

  const startListening = () => {
    if (recognition) {
      setListening(true);
      recognition.start();
    }
  };

  const sendMessage = async () => {
    if (!message) return;

    const userMessage = message;
    setMessage("");

    try {
      const response = await fetch("http://localhost:4000/chat", {  // <-- backend port 4000
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      console.log("Backend reply:", data);

      const replyText = data.reply ? data.reply.trim().substring(0, 200) : "";

      setChatHistory(prev => [
        ...prev,
        { sender: "User", text: userMessage },
        { sender: "AI", text: replyText }
      ]);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f0f2f5",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#333" }}>FastUp Chat</h1>

      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={startListening}
          disabled={listening}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px 15px",
            marginRight: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: listening ? "not-allowed" : "pointer"
          }}
        >
          {listening ? "Listening..." : "Start Speaking"}
        </button>

        <button
          onClick={clearChat}
          style={{
            backgroundColor: "#f44336",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Clear Chat
        </button>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <strong>Message:</strong> {message}
      </div>

      <button
        onClick={sendMessage}
        style={{
          backgroundColor: "#008CBA",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        Send to Chat
      </button>

      <div style={{
        maxHeight: "400px",
        overflowY: "auto",
        border: "1px solid #ccc",
        padding: "10px",
        backgroundColor: "white",
        borderRadius: "8px"
      }}>
        {chatHistory.map((chat, index) => (
          <div key={index} style={{
            textAlign: chat.sender === "User" ? "right" : "left",
            backgroundColor: chat.sender === "User" ? "#d1e7dd" : "#f8d7da",
            padding: "8px 12px",
            margin: "5px 0",
            borderRadius: "10px",
            wordBreak: "break-word"
          }}>
            <strong>{chat.sender}: </strong>{chat.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
