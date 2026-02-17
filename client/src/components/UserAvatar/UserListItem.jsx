const UserListItem = ({ user, handleFunction }) => {
    return (
        <div
            onClick={handleFunction}
            className="cursor-pointer bg-gray-200 hover:bg-blue-500 hover:text-white w-full flex items-center text-black px-3 py-2 mb-2 rounded-lg transition"
        >
            <img
                src={user.pic}
                alt={user.name}
                className="mr-2 w-8 h-8 rounded-full cursor-pointer"
            />
            <div>
                <div className="text-sm font-semibold">{user.name}</div>
                <div className="text-xs">
                    <b>Email : </b>
                    {user.email}
                </div>
            </div>
        </div>
    );
};

export default UserListItem;
