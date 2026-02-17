import { FaTimes } from "react-icons/fa";

const UserBadgeItem = ({ user, handleFunction }) => {
    return (
        <div
            className="px-2 py-1 rounded-lg m-1 mb-2 bg-purple-600 text-white cursor-pointer flex items-center text-sm"
            onClick={handleFunction}
        >
            {user.name}
            <FaTimes className="ml-2" />
        </div>
    );
};

export default UserBadgeItem;
