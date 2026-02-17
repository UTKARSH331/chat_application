import { Route, Routes } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import ChatPage from "./Pages/ChatPage";
import "./App.css";

function App() {
    return (
        <div className="App min-h-screen bg-gray-900 text-white font-sans">
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/chats" element={<ChatPage />} />
            </Routes>
        </div>
    );
}

export default App;
