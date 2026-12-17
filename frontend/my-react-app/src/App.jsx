
import './App.css';

import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Pages
import Profile from './pages/Profile';
import Login from './pages/Login';
import PostDetails from './pages/PostDetails';
import MyPost from './pages/MyPost';
import Settings from './pages/Settings';
import ProtectedRoute from './ProtectedRoute';
import NotFound from './pages/NotFound';

import Posts from './pages/Posts';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import Signup from './pages/Signup';

const App = () => {

    // Authentication states
    const [user, setUser] = useState(null);
    const [isLogin, setIsLogin] = useState(false);
    const [loading, setLoading] = useState(true);

    // Toast and Welcome states
    const [message, setMessage] = useState("");
    const [toastType, setToastType] = useState("success");
    const [showWelcome, setShowWelcome] = useState(false);


    // Check current logged-in user
    useEffect(() => {

        const checkUser = async () => {
            try {
                const response = await fetch(
                    "https://postsphere-h2tl.onrender.com/api/current-user",
                    {
                        credentials: "include"
                    }
                );

                const data = await response.json();

                setIsLogin(data.isLogin);

                if (data.isLogin) {
                    setUser(data.user);
                } else {
                    setUser(null);
                }

            } catch (err) {
                console.log(err.message);
                setIsLogin(false);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkUser();

    }, []);


    // Logout functionality
    const handleLogout = async () => {
        try {
            const response = await fetch(
                "https://postsphere-h2tl.onrender.com/api/logout",
                {
                    method: "POST",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Logout failed");
            }

            setIsLogin(false);
            setUser(null);

            setToastType("success");
            setMessage("Logout successful!");

            setTimeout(() => {
                setMessage("");
            }, 2000);

        } catch (err) {
            console.log(err.message);

            setToastType("error");
            setMessage(err.message);

            setTimeout(() => {
                setMessage("");
            }, 3000);
        }
    };


    return (
        <div className="d-flex flex-column min-vh-100">

            {/* Toast */}
            <Toast
                message={message}
                type={toastType}
            />

            {/* Navbar */}
            <Navbar
                user={user}
                isLogin={isLogin}
                loading={loading}
                handleLogout={handleLogout}
            />


            {/* Welcome Message */}
            {showWelcome && (
                <div className="text-center mt-3">
                    <h5 className="mb-0">
                        Welcome, {user?.username}!
                    </h5>
                </div>
            )}


            {/* All Routes */}
            <main className="flex-grow-1">

                <Routes>

                    {/* Home */}
                    <Route
                        path="/"
                        element={
                            <Posts
                               user={user}
                                onPostDeleted={() => {
                                    setToastType("success");
                                    setMessage("Post deleted successfully!");

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 2000);
                                }}

                                onDeleteError={(errorMessage) => {
                                    setToastType("error");
                                    setMessage(errorMessage);

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 3000);
                                }}
                            />
                        }
                    />


                    {/* Login */}
                    <Route
                        path="/login"
                        element={
                            <Login
                                onLogin={(userData) => {
                                    setIsLogin(true);
                                    setUser(userData);

                                    setToastType("success");
                                    setMessage("Login successful!");

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 3000);

                                    setShowWelcome(true);

                                    setTimeout(() => {
                                        setShowWelcome(false);
                                    }, 5000);
                                }}

                                onLoginError={(errorMessage) => {
                                    setToastType("error");
                                    setMessage(errorMessage);

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 3000);
                                }}
                            />
                        }
                    />


                    {/* Profile */}
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute isLogin={isLogin}>
                                <Profile />
                            </ProtectedRoute>
                        }
                    >

                        <Route path="myposts" element={<MyPost />} />

                        <Route path="settings" element={<Settings />} />

                    </Route>


                    {/* All Posts */}
                    <Route
                        path="/posts"
                        element={
                            <Posts
                            user={user}
                                onPostDeleted={() => {
                                    setToastType("success");
                                    setMessage("Post deleted successfully!");

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 2000);
                                }}

                                onCommentAdded={()=>{
                                    setToastType("success")
                                    setMessage("New Comment Added");
                                    setTimeout(() =>{
                                        setMessage("")
                                    },2000)
                                }}

                                onDeleteError={(errorMessage) => {
                                    setToastType("error");
                                    setMessage(errorMessage);

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 3000);
                                }}

                                onCommentError={(errorMessage)=>{
                                    setToastType("error");
                                    setMessage(errorMessage);
                                    setTimeout(()=>{
                                        setMessage("")
                                    },2000)
                                }}
                            />
                        }
                    />


                    {/* Create Post - Protected */}
                    <Route
                        path="/create"
                        element={
                            <ProtectedRoute isLogin={isLogin}>
                                
                                <CreatePost
                                   user={user}
                                    onPostCreated={() => {
                                        setToastType("success");
                                        setMessage("Post created successfully!");

                                        setTimeout(() => {
                                            setMessage("");
                                        }, 2000);
                                    }}

                                    onPostError={(errorMessage) => {
                                        setToastType("error");
                                        setMessage(errorMessage);

                                        setTimeout(() => {
                                            setMessage("");
                                        }, 3000);
                                    }}
                                />
                            </ProtectedRoute>
                        }
                    />


                    {/* Edit Post */}
                    <Route
                        path="/edit/:id"
                        element={
                            <EditPost
                                onPostUpdated={() => {
                                    setToastType("success");
                                    setMessage("Post updated successfully!");

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 2000);
                                }}

                                onUpdateError={(errorMessage) => {
                                    setToastType("error");
                                    setMessage(errorMessage);

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 3000);
                                }}
                            />
                        }
                    />


                    {/* Signup */}
                    <Route
                        path="/signup"
                        element={
                            <Signup
                                onSignup={(userData) => {
                                    setIsLogin(true);
                                    setUser(userData);

                                    setToastType("success");
                                    setMessage("Account created successfully!");

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 2000);

                                    setShowWelcome(true);

                                    setTimeout(() => {
                                        setShowWelcome(false);
                                    }, 5000);
                                }}

                                onSignupError={(errorMessage) => {
                                    setToastType("error");
                                    setMessage(errorMessage);

                                    setTimeout(() => {
                                        setMessage("");
                                    }, 3000);
                                }}
                            />
                        }
                    />


                    {/* Post Details */}
                    <Route
                        path="/posts/:id"
                        element={<PostDetails />}
                    />


                    {/* 404 Page */}
                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </main>


            {/* Footer */}
            <Footer />

        </div>
    );
};

export default App;
