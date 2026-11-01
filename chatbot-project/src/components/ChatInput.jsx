import dayjs from "dayjs";
import { useState } from "react";
import { Chatbot } from "supersimpledev";
import loadingSpinner from "../assets/loadingSpinner.gif";
import "./ChatInput.css";

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");

  function saveInputText(event) {
    setInputText(event.target.value);
  }
  async function sendMessage() {
    if (inputText.trim() === "") return;

    const newChatMessage = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
      {
        message: <img src={loadingSpinner} className="loading-spinner" />,
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ];

    setChatMessages(newChatMessage);

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessage.slice(0, newChatMessage.length - 1),
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ]);

    setInputText("");
  }

  function clearButton() {
    setChatMessages([]);
  }

  const keyEvent = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };
  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        onKeyDown={keyEvent}
        className="chat-input"
      />
      <button onClick={sendMessage} className="send-button">
        Send
      </button>
      <button onClick={clearButton} className="clear-button">
        Clear
      </button>
    </div>
  );
}
