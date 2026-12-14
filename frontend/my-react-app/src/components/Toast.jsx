const Toast = ({ message, type = "success" }) => {
    if (!message) {
        return null;
    }

    return (
        <div className={`app-toast ${type}`}>
            {message}
        </div>
    );
};

export default Toast;