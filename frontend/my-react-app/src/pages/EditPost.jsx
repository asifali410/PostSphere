
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditPost = ({ onPostUpdated , onUpdateError}) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [content, setContent] = useState("");

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(
                    `https://postsphere-h2tl.onrender.com/api/posts/${id}`,
                    {
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    setPost(data);
                    setContent(data.content);
                } else {
                    alert(data.error || "Post not found");
                }
            } catch (error) {
                console.log("Error:", error);
            }
        };

        fetchPost();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `https://postsphere-h2tl.onrender.com/api/posts/${id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ content })
                }
            );

            const data = await response.json();

            if (response.ok) {
                onPostUpdated?.();
                navigate("/posts");
            } else {
                onUpdateError(data.error || "Failed to update post");
            }
        } catch (error) {
            console.log("Update Error:", error);
        }
    };

    if (!post) {
        return <p className="text-center mt-5">Loading...</p>;
    }

    return (
        <div className="container mt-4">
            <div className="create-post-container">

                <h2 className="mb-4">Edit Post</h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Username</label>

                        <input
                            type="text"
                            className="form-control"
                            value={post.username || ""}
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
                        disabled={!content.trim()}
                    >
                        Update Post
                    </button>

                </form>
            </div>
        </div>
    );
};

export default EditPost;
