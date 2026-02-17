import React, { useState } from "react";
import { FaEye } from "react-icons/fa";

// Simple Modal implementation since we don't have Chakra UI
const ProfileModal = ({ user, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    return (
        <>
            <span onClick={openModal}>{children}</span>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96 shadow-xl relative text-center">
                        <button
                            onClick={closeModal}
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                        >
                            ✕
                        </button>
                        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                            {user.name}
                        </h2>
                        <img
                            className="w-32 h-32 rounded-full mx-auto mb-4"
                            src={user.pic}
                            alt={user.name}
                        />
                        <p className="text-gray-600 dark:text-gray-300 text-lg">
                            Email: {user.email}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProfileModal;
