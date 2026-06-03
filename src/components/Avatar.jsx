function Avatar({ name, src, size = 40 }) {
    return (
        <div
            className="bg-gray-300 rounded-full overflow-hidden flex items-center justify-center"
            style={{ width: size, height: size }}
        >
            {src ? (
                <img
                    src={src}
                    alt="profile"
                    className="w-full h-full object-cover"
                />
            ) : (
                <span className="font-bold text-gray-700">
                    {name[0].toUpperCase()}
                </span>
            )}
        </div>
    );
}

export default Avatar;