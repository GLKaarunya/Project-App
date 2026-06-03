function Input({ label, name, ...rest }) {
    return (
        <div className="flex flex-col">
            <label className="text-sm mb-1">{label}</label>

            <input
                name={name}
                {...rest}
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
        </div>
    );
}

export default Input;