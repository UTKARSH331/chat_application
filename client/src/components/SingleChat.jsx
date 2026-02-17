import { useEffect, useState } from "react";
import { ChatState } from "../Context/ChatProvider";
import { getSender, getSenderFull } from "../config/ChatLogics";
import ProfileModal from "./miscellaneous/ProfileModal";
// import UpdateGroupChatModal from "./miscellaneous/UpdateGroupChatModal"; // To be implemented later for full feature
import ScrollableChat from "./ScrollableChat";
import axios from "axios";
import io from "socket.io-client";
import { FaArrowLeft } from "react-icons/fa";
import "./styles.css";

const ENDPOINT = "http://localhost:5000"; // Should be in .env
var socket, selectedChatCompare;

const SingleChat = ({ fetchAgain, setFetchAgain }) => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [newMessage, setNewMessage] = useState("");
    const [socketConnected, setSocketConnected] = useState(false);
    const [typing, setTyping] = useState(false);
    const [isTyping, setIsTyping] = useState(false);

    const { user, selectedChat, setSelectedChat, notification, setNotification } =
        ChatState();

    const fetchMessages = async () => {
        if (!selectedChat) return;

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            setLoading(true);

            const { data } = await axios.get(
                `/api/message/${selectedChat._id}`,
                config
            );
            setMessages(data);
            setLoading(false);

            socket.emit("join chat", selectedChat._id);
        } catch (error) {
            alert("Failed to Load the Messages");
        }
    };

    const sendMessage = async (event) => {
        if (event.key === "Enter" && newMessage) {
            socket.emit("stop typing", selectedChat._id);
            try {
                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${user.token}`,
                    },
                };

                const { data } = await axios.post(
                    "/api/message",
                    {
                        content: newMessage,
                        chatId: selectedChat._id,
                    },
                    config
                );

                setNewMessage("");
                socket.emit("new message", data);
                setMessages([...messages, data]);
            } catch (error) {
                alert("Failed to send the Message");
            }
        }
    };

    useEffect(() => {
        socket = io(ENDPOINT);
        socket.emit("setup", user);
        socket.on("connected", () => setSocketConnected(true));
        socket.on("typing", () => setIsTyping(true));
        socket.on("stop typing", () => setIsTyping(false));
    }, []);

    useEffect(() => {
        fetchMessages();
        selectedChatCompare = selectedChat;
    }, [selectedChat]);

    useEffect(() => {
        socket.on("message recieved", (newMessageRecieved) => {
            if (
                !selectedChatCompare || // if chat is not selected or doesn't match current chat
                selectedChatCompare._id !== newMessageRecieved.chat._id
            ) {
                if (!notification.includes(newMessageRecieved)) {
                    setNotification([newMessageRecieved, ...notification]);
                    setFetchAgain(!fetchAgain);
                }
            } else {
                setMessages([...messages, newMessageRecieved]);
            }
        });
    });

    const typingHandler = (e) => {
        setNewMessage(e.target.value);

        // Typing Indicator Logic
        if (!socketConnected) return;

        if (!typing) {
            setTyping(true);
            socket.emit("typing", selectedChat._id);
        }
        let lastTypingTime = new Date().getTime();
        var timerLength = 3000;
        setTimeout(() => {
            var timeNow = new Date().getTime();
            var timeDiff = timeNow - lastTypingTime;
            if (timeDiff >= timerLength && typing) {
                socket.emit("stop typing", selectedChat._id);
                setTyping(false);
            }
        }, timerLength);
    };

    return (
        <>
            {selectedChat ? (
                <>
                    <div className="text-xl md:text-2xl pb-3 px-2 w-full font-sans flex justify-between items-center text-gray-800 dark:text-white">
                        <button
                            className="md:hidden flex items-center pr-2"
                            onClick={() => setSelectedChat("")}
                        >
                            <FaArrowLeft />
                        </button>
                        {!selectedChat.isGroupChat ? (
                            <>
                                {getSender(user, selectedChat.users)}
                                <ProfileModal user={getSenderFull(user, selectedChat.users)}>
                                    <button className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                                        <FaEye className="text-gray-600 dark:text-gray-300" />
                                    </button>
                                </ProfileModal>
                            </>
                        ) : (
                            // <>{selectedChat.chatName.toUpperCase()}</>
                            <>
                                {selectedChat.chatName.toUpperCase()}
                                {/* <UpdateGroupChatModal ... />  Future implementation */}
                            </>
                        )}
                    </div>
                    <div className="flex flex-col justify-end p-3 bg-gray-100 dark:bg-gray-900 w-full h-full rounded-lg overflow-y-hidden relative">
                        {loading ? (
                            <div className="self-center m-auto text-xl">
                                Loading Messages...
                            </div>
                        ) : (
                            <div className="messages flex flex-col overflow-y-scroll scrollbar-hide">
                                <ScrollableChat messages={messages} />
                            </div>
                        )}

                        <div className="mt-3" onKeyDown={sendMessage}>
                            {isTyping ? <div>Loading...</div> : <></>}
                            <input
                                className="w-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white p-2 rounded-md focus:outline-none"
                                placeholder="Enter a message.."
                                value={newMessage}
                                onChange={typingHandler}
                            />
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex items-center justify-center h-full">
                    <p className="text-3xl pb-3 font-sans text-gray-400">
                        Click on a user to start chatting
                    </p>
                </div>
            )}
        </>
    );
};

export default SingleChat;
