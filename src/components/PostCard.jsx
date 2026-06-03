import Avatar from "./Avatar";

function PostCard({ user, content, avatar }) {
    return (
        <div className="bg-white p-4 rounded-lg shadow border border-gray-200 hover:shadow-md transition">

            <div className="flex items-center gap-3 mb-3">

                <Avatar name={user} src={avatar} />

                <h3 className="font-semibold text-gray-900 text-sm">
                    {user}
                </h3>

            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
                {content}
            </p>

        </div>
    );
}

export default PostCard;