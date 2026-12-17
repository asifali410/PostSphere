
import { useState } from "react";
import { Link } from "react-router-dom";

const PostCard = ({ post, onDelete, user, onLike, onCommentAdded, onCommentError }) => {

    const [commentText, setCommentText] = useState("");
    const [showComments, setShowComments] = useState(false);

    // Check whether current user liked this post
    const isLiked = post.likes?.some(
        (id) => id === user?._id
    );

    // Add Comment
    const handleComment = async () => {

        try {
            const response = await fetch(
                `https://postsphere-h2tl.onrender.com/api/posts/${post._id}/comments`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        text: commentText
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Failed to add comment"
                );
            }

            setCommentText("");
            onCommentAdded("")

        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="card thread-post-card mb-3">

            <div className="card-body p-4">

                {/* User Details */}
                <div className="d-flex justify-content-between align-items-center mb-3">

                    <div className="d-flex align-items-center gap-2">

                        {/* User Avatar */}
                        <i className="bi bi-person-circle fs-3 text-secondary"></i>

                        {/* Username */}
                        <h5 className="mb-0 thread-username">
                            {post.username}
                        </h5>

                    </div>

                    <span className="thread-post-label">
                        Post
                    </span>

                </div>

                {/* Post Content */}
                <p className="thread-post-content mb-4 post-content">
                    {post.content}
                </p>

                {/* Like Button */}
                <div className="d-flex align-items-center gap-2 mb-3">

                    <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => onLike(post._id)}
                        disabled={!user}
                    >
                        {isLiked ? "❤️" : "🤍"}
                    </button>

                    <span>
                        {post.likes?.length || 0} Likes
                    </span>

                </div>

                <hr className="thread-divider" />

                {/* Comment Input */}
                <div className="mt-3 mb-3">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Write a comment..."
                        value={commentText}
                        onChange={(e) =>
                            setCommentText(e.target.value)
                        }
                        disabled={!user}
                    />

                    <button
                        className="btn btn-primary btn-sm mt-2"
                        onClick={handleComment}
                        disabled={!user || !commentText.trim()}
                    >
                        Comment
                    </button>

                </div>

                {/* Display Comments */}
                {post.comments?.length > 0 && (

                    <div className="comments-section mt-3">

                        {/* Comments Toggle */}
                        <button
                            className="comments-toggle"
                            onClick={() => setShowComments(!showComments)}
                        >

                            <span>
                                💬 {post.comments.length} Comments
                            </span>

                            <span>
                                {showComments ? "▲" : "▼"}
                            </span>

                        </button>

                        {/* Comments List */}
                        {showComments && (

                            <div className="comments-container mt-2">

                                {post.comments.map((comment) => (

                                    <div
                                        key={comment._id}
                                        className="comment-item"
                                    >

                                        <strong>
                                            @{comment.user?.username || "Unknown"}
                                        </strong>

                                        <p className="mb-0">
                                            {comment.text}
                                        </p>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                )}

                <hr className="thread-divider" />

                {/* Action Buttons */}
                <div className="d-flex gap-2">

                    <Link
                        to={`/edit/${post._id}`}
                        className="btn btn-outline-light btn-sm"
                    >
                        Edit
                    </Link>

                    <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => onDelete(post._id)}
                    >
                        Delete
                    </button>

                </div>

            </div>
        </div>
    );
};

export default PostCard;
