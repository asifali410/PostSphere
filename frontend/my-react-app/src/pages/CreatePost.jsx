
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatePost = ({ onPostCreated, onPostError, user }) => {
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "https://postsphere-h2tl.onrender.com/api/posts",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ content })
                }
            );

            const data = await response.json();

            if (response.ok) {
                onPostCreated();
                navigate("/posts");
            } else {
                onPostError(data.error || "Failed to create post");
            }

        } catch (err) {
            onPostError(err.message || "Something went wrong");
        }
    };

    return (
        <div className="container mt-4">
            <div className="create-post-container">

                <h2 className="mb-4">Create New Post</h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Username</label>

                        <input
                            type="text"
                            className="form-control"
                            value={user?.username || ""}
                            readOnly
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Your Post</label>

                        <textarea
                            className="form-control create-post-textarea"
                            placeholder="What's on your mind?"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows="7"
                            required
                        />
                    </div>

                    <button
                        className="btn btn-success"
                        type="submit"
                        disabled={!content.trim() || !user}
                    >
                        Create Post
                    </button>

                </form>
            </div>
        </div>
    );
};

export default CreatePost;
