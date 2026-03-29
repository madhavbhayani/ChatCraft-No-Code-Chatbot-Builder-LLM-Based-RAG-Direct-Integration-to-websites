import React from "react";
import { ChatCraftBot } from "chatcraft-bot/react";

function App() {
  return (
    <div>
      {/* Your website content goes here */}

      <ChatCraftBot
        projectId="6584f4de-68c1-48cc-a86f-7b9b6b83faa0"
        apiBase="http://localhost:8080/api/v1"
      />
    </div>
  );
}

export default App;