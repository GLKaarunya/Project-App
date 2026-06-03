function Button({ children, type = "button", onClick, className = "" }) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`w-full bg-green-700 text-white py-2 rounded-md hover:bg-blue-600 transition ${className}`}
        >
            {children}
        </button>
    );
}

export default Button;
