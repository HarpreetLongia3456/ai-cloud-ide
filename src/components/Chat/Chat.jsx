import { useState } from "react";

import "./Chat.css";

export default function Chat() {

  const [messages,
    setMessages] =
    useState([]);

  const [input,
    setInput] =
    useState("");

  const sendMessage = () => {

    if (!input.trim()) return;

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    const newMessage = {

      user: user.name,

      text: input,

    };

    setMessages([
      ...messages,
      newMessage,
    ]);

    setInput("");
  };

  return (

    <div className="chat-container">

      <h2 className="chat-title">
        💬 Team Chat
      </h2>

      <div className="chat-messages">

        {messages.map(
          (msg, index) => (

            <div
              key={index}
              className="chat-message"
            >

              <strong>
                {msg.user}:
              </strong>

              {" "}
              {msg.text}

            </div>

          )
        )}

      </div>

      <div className="chat-input-section">

        <input
          type="text"
          placeholder="Type message..."
          value={input}
          onChange={(e) =>
            setInput(
              e.target.value
            )
          }
        />

        <button
          onClick={sendMessage}
        >
          Send
        </button>

      </div>

    </div>
  );
}