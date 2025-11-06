const API_URL = "http://localhost:3001/messages";

const chatService = {
  getMessages: async () => {
    const res = await fetch(API_URL);
    return res.json();
  },
  sendMessage: async (msg) => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msg),
    });
  },
};

export default chatService;
