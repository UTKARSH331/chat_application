import { useEffect, useState } from "react";
import { ChatState } from "../Context/ChatProvider";
import axios from "axios";
import { FaPlus } from "react-icons/fa";
import GroupChatModal from "./miscellaneous/GroupChatModal"; // Need to create
import { getSender } from "../config/ChatLogics"; // Need to create

const MyChats = ({ fetchAgain }) => {
    const [loggedUser, setLoggedUser] = useState();
    const { selectedChat, setSelectedChat, user, chats, setChats } = ChatState();

    const fetchChats = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.get("/api/chat", config);
            setChats(data);
        } catch (error) {
            alert("Failed to Load the chats");
        }
    };

    useEffect(() => {
        setLoggedUser(JSON.parse(localStorage.getItem("userInfo")));
        fetchChats();
    }, [fetchAgain]);

    return (
        <div
            className={`${selectedChat ? "hidden md:flex" : "flex"
                } flex-col items-center p-3 bg-white dark:bg-gray-800 w-full md:w-[31%] rounded-lg border border-gray-200 dark:border-gray-700 h-full`}
        >
            <div className="pb-3 px-3 text-2xl font-sans flex w-full justify-between items-center text-gray-800 dark:text-white">
                My Chats
                <GroupChatModal>
                    <button className="flex items-center gap-2 text-sm bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                        New Group <FaPlus />
                    </button>
                </GroupChatModal>
            </div>
            <div className="flex flex-col p-3 bg-gray-100 dark:bg-gray-900 w-full h-full rounded-lg overflow-y-hidden">
                {chats ? (
                    <div className="overflow-y-scroll scrollbar-hide">
                        {chats.map((chat) => (
                            <div
                                onClick={() => setSelectedChat(chat)}
                                className={`cursor-pointer px-4 py-3 rounded-lg mb-2 transition ${selectedChat === chat
                                        ? "bg-blue-500 text-white"
                                        : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                                    }`}
                                key={chat._id}
                            >
                                <div className="font-semibold">
                                    {!chat.isGroupChat
                                        ? getSender(loggedUser, chat.users)
                                        : chat.chatName}
                                </div>
                                {chat.latestMessage && (
                                    <div className="text-xs mt-1">
                                        <b>{chat.latestMessage.sender.name} : </b>
                                        {chat.latestMessage.content.length > 50
                                            ? chat.latestMessage.content.substring(0, 51) + "..."
                                            : chat.latestMessage.content}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div>Loading Chats...</div>
                )}
            </div>
        </div>
    );
};

export default MyChats;
