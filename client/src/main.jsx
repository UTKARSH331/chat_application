import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ChakraProvider } from "@chakra-ui/react"; // Wait, user asked for Tailwind. I'll stick to Tailwind.
import { BrowserRouter } from "react-router-dom";
import ChatProvider from "./Context/ChatProvider";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <ChatProvider>
            <App />
        </ChatProvider>
    </BrowserRouter>
);
