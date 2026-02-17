import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ChatState } from "../Context/ChatProvider";
import ProfileModal from "./ProfileModal";
import UserListItem from "../UserAvatar/UserListItem"; // Need to create
import { FaSearch, FaBell, FaChevronDown } from "react-icons/fa"; // Using react-icons

const SideDrawer = () => {
    const [search, setSearch] = useState("");
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingChat, setLoadingChat] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const {
        user,
        setSelectedChat,
        chats,
        setChats,
        notification,
        setNotification,
    } = ChatState();
    const navigate = useNavigate();

    const logoutHandler = () => {
        localStorage.removeItem("userInfo");
        navigate("/");
    };

    const handleSearch = async () => {
        if (!search) {
            alert("Please enter something in search");
            return;
        }

        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.get(`/api/user?search=${search}`, config);
            setLoading(false);
            setSearchResult(data);
        } catch (error) {
            alert("Error Failed to Load the Search Results");
            setLoading(false);
        }
    };

    const accessChat = async (userId) => {
        try {
            setLoadingChat(true);
            const config = {
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post(`/api/chat`, { userId }, config);

            if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
            setSelectedChat(data);
            setLoadingChat(false);
            setIsSearchOpen(false);
        } catch (error) {
            alert("Error fetching the chat");
            setLoadingChat(false);
        }
    };

    return (
        <>
            <div className="flex justify-between items-center bg-white dark:bg-gray-800 w-full p-2 border-b-4 border-gray-200 dark:border-gray-700">
                <button
                    className="flex items-center px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                >
                    <FaSearch className="text-gray-500 dark:text-gray-300" />
                    <span className="hidden md:inline ml-2 text-gray-700 dark:text-gray-200">
                        Search User
                    </span>
                </button>

                <h2 className="text-2xl font-sans text-gray-800 dark:text-white">
                    Antigravity Chat
                </h2>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <FaBell className="text-2xl text-gray-600 dark:text-gray-300 cursor-pointer" />
                        {notification.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                                {notification.length}
                            </span>
                        )}
                    </div>
                    <div className="relative group">
                        <button className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-md">
                            <img
                                src={user.pic}
                                alt={user.name}
                                className="w-8 h-8 rounded-full"
                            />
                            <FaChevronDown className="text-sm text-gray-600 dark:text-gray-300" />
                        </button>
                        {/* Dropdown Menu */}
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
                            <ProfileModal user={user}>
                                <button className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left">
                                    My Profile
                                </button>
                            </ProfileModal>
                            <button
                                onClick={logoutHandler}
                                className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {isSearchOpen && (
                <div className="fixed inset-0 z-40 flex">
                    <div
                        className="fixed inset-0 bg-black opacity-50"
                        onClick={() => setIsSearchOpen(false)}
                    ></div>
                    <div className="relative z-50 w-72 bg-white dark:bg-gray-800 h-full shadow-xl p-4 overflow-y-auto">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                            Search Users
                        </h3>
                        <div className="flex gap-2 mb-4">
                            <input
                                placeholder="Search by name or email"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none"
                            />
                            <button
                                onClick={handleSearch}
                                className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600"
                            >
                                Go
                            </button>
                        </div>
                        {loading ? (
                            <div>Loading...</div>
                        ) : (
                            searchResult?.map((user) => (
                                <UserListItem
                                    key={user._id}
                                    user={user}
                                    handleFunction={() => accessChat(user._id)}
                                />
                            ))
                        )}
                        {loadingChat && <div className="mt-2 text-center">Loading chat...</div>}
                    </div>
                </div>
            )}
        </>
    );
};

export default SideDrawer;
