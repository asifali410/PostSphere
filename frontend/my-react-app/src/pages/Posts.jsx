
import { useState, useEffect } from "react";
import PostCard from "../components/PostCard";

const Posts = ({ onPostDeleted, onDeleteError, user, onCommentAdded,onCommentError }) => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // GET: Fetch all posts
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch(
                    "https://postsphere-h2tl.onrender.com/api/posts"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch posts");
                }

                const data = await response.json();
                setPosts(data);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    // DELETE: Delete a post
    const handleDelete = async (id) => {
        try {
            const response = await fetch(
                `https://postsphere-h2tl.onrender.com/api/posts/${id}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Failed to delete post"
                );
            }

            setPosts((prevPosts) =>
                prevPosts.filter((post) => post._id !== id)
            );

            onPostDeleted?.();

        } catch (err) {
            onDeleteError?.(
                err.message || "Something went wrong"
            );
        }
    };

    if (loading) {
        return (
            <div className="container text-center mt-5">
                <div className="spinner-border text-primary">
                </div>
                <p className="mt-2">Loading posts...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-4">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    const handleLike = async (id) => {

    const response = await fetch(
        `https://postsphere-h2tl.onrender.com/api/posts/${id}/like`,
        {
            method: "POST",
            credentials: "include"
        }
    );

    const data = await response.json();

    if (response.ok) {

        setPosts(posts.map((post) => {

            if (post._id === id) {

                let updatedLikes;

                if (data.liked) {
                    updatedLikes = [...post.likes, user._id];
                } else {
                    updatedLikes = post.likes.filter(
                        (id) => id !== user._id
                    );
                }

                return {
                    ...post,
                    likes: updatedLikes
                };
            }

            return post;

        }));

    }
};

    return (
        <div className="container mt-4 mb-5">

            <h2 className="text-center fw-bold mb-4">
                All Posts
            </h2>

            {posts.length === 0 ? (
                <div className="alert alert-info text-center">
                    No posts available.
                </div>
            ) : (
                <div className="row justify-content-center">

                    <div className="col-md-8 col-lg-7">

                        {posts.map((post) => (
                            <PostCard
                                key={post._id}
                                post={post}
                                user={user}
                                onDelete={handleDelete}
                                onLike={handleLike}
                                onCommentAdded={onCommentAdded}
                                onCommentError={onCommentError}
                            />
                        ))}

                    </div>

                </div>
            )}

        </div>
    );
};

export default Posts;
