require("dotenv").config();

const express = require("express")
const app = express();
const path = require("path");
const port = process.env.PORT || 3000;

const mongoose = require("mongoose")
const Post = require("./models/post.js")
const methodOverride = require("method-override");
const wrapAsync = require("./utils/wrapAsync.js")
const expressError = require("./utils/expressError.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const Comment = require("./models/comment.js");
const { default: passportLocalMongoose } = require("passport-local-mongoose");

const flash = require("connect-flash");
const isLoggedIn = require("./middleware/isLoggedIn.js")
const isOwner = require("./middleware/isOwner.js");
const validatePost = require("./middleware/validatePost.js")
const cors = require("cors");
const MongoStore = require("connect-mongo").default;

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Enable PATCH and DELETE requests
app.use(methodOverride("_method"));

// View Engine Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Register middleware
app.use(cookieParser());



//react send data in json and make it available to req.body
app.use(express.json());

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// Render proxy configuration
app.set("trust proxy", 1);




// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Database Connected!");
  })
  .catch((err) => {
    console.log("Database Connection Error:", err);
  });

//adding session and cookie
  


// Session configuration
app.use(session({
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL,
        collectionName: "sessions"
    }),

    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    }
}));



  app.use(flash());

  //connecting authentication

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
})

app.use((req, res, next) => {
    res.locals.user = req.user;
    next();
});






//   // Create session
// app.get("/create-session", (req, res) => {

//     req.session.username = "asif";
//     req.session.role = "user";

//     res.send("Session created!");

// });


// // Read session
// app.get("/get-session", (req, res) => {

//     console.log(req.session.username);
//     console.log(req.session.role);

//     res.send("Session fetched!");

// });


// // Destroy session
// app.get("/delete-session", (req, res) => {

//     req.session.destroy((err) => {

//         if (err) {
//             return res.send("Error!");
//         }

//         res.clearCookie("connect.sid");

//         res.send("Session destroyed!");

//     });

// });

//   app.get("/setCookie",(req,res)=>{
//     res.cookie("username","asif")
//     res.send("cookie stored successfully")
//   })

//   app.get("/getCookie", (req, res) => {

//     console.log(req.cookies);

//     res.send("Check your terminal");

// });

// app.get("/deleteCookie", (req, res) => {

//     res.clearCookie("username");

//     res.send("Cookie deleted!");

// });

// app.get("/signup",(req,res) =>{
//     res.render("signUp.ejs")
// })

// app.post("/signup", async (req, res) => {
//     const { username, email, password } = req.body;

//     const newUser = new User({
//         username,
//         email
//     });

//     await User.register(newUser, password);
//     console.log(newUser);

//     // res.send("User registered successfully!");
//     req.flash("success","Welcome, You Registered Successfully")
//     res.redirect("/posts")
// });


app.post("/api/signup", async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        if (!username?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                error: "All fields are required!"
            });
        }

        const newUser = new User({
            username,
            email
        });

        const registeredUser = await User.register(
            newUser,
            password
        );

        // Automatically login after signup
        req.logIn(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            res.status(201).json({
                message: "Signup successful!",
                isLogin: true,
                user: {
                    id: registeredUser._id,
                    username: registeredUser.username,
                    email: registeredUser.email
                }
            });
        });

    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
});


// app.get("/login",(req,res) =>{
//     res.render("login.ejs")
// })

// app.post("/login",
//     passport.authenticate("local", {
//         failureRedirect: "/login"
//     }),
//     (req, res) => {
//         req.flash("success","login successfully")
//         res.redirect("/posts")
//     }
// );

// React Login API
app.post("/api/login", (req, res, next) => {

    passport.authenticate("local", (err, user, info) => {

        if (err) {
            return res.status(500).json({
                error: "Something went wrong"
            });
        }

        if (!user) {
            return res.status(401).json({
                error: "Invalid username or password"
            });
        }

        req.logIn(user, (err) => {

            if (err) {
                return res.status(500).json({
                    error: "Login failed"
                });
            }

            res.json({
                message: "Login successful!",
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email
                }
            });

        });

    })(req, res, next);

});

app.get("/api/current-user", (req, res) => {
    if (req.isAuthenticated()) {
        return res.json({
            isLogin: true,
            user: {
                id: req.user._id,
                username: req.user.username,
                email: req.user.email
            }
        });
    }

    res.json({ isLogin: false });
});

// app.get("/logout", (req, res, next) => {
//     req.logout((err) => {
//         if (err) {
//             return next(err);
//         }
//         req.flash("success","you logged out!")
//         res.redirect("/login");
//     });
// });


app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.session.destroy((err) => {
            if (err) {
                return next(err);
            }

            res.clearCookie("connect.sid");

            res.json({
                message: "Logout successful!"
            });
        });
    });
});
// app.get("/test" ,(req,res,next) =>{
//     // res.send("route is working!")
//     let err = new Error("somethinf went wrong!")
//     next(err);
// })

app.get("/addDummyData" , async (req,res)=>{
    let samplePost = new Post ({
        username : "asif",
        content : "enjoying wedding"
    })

     await samplePost.save()
    res.send(" dummy data add successfuly")
  
})

// GET ALL POSTS WITH COMMENTS
app.get("/api/posts", async (req, res) => {

    let posts = await Post.find()
        .populate({
            path: "comments",
            populate: {
                path: "user",
                select: "username"
            }
        });

    res.json(posts);
});


// LIKE / UNLIKE POST
app.post("/api/posts/:id/like", isLoggedIn, wrapAsync(async (req, res) => {

    // 1. Get post ID from URL
    const { id } = req.params;

    // 2. Get currently logged-in user's ID
    const userId = req.user._id;

    // 3. Find the post in MongoDB
    const post = await Post.findById(id);

    // 4. Check if post exists
    if (!post) {
        return res.status(404).json({
            error: "Post not found"
        });
    }

    // 5. Check if user already liked this post
    const alreadyLiked = post.likes.some(
        (likeId) => likeId.equals(userId)
    );

    let updatedPost;

    if (alreadyLiked) {

        // 6. Unlike: Remove user's ID
        updatedPost = await Post.findByIdAndUpdate(
            id,
            { $pull: { likes: userId } },
            { new: true }
        );

    } else {

        // 7. Like: Add user's ID
        updatedPost = await Post.findByIdAndUpdate(
            id,
            { $addToSet: { likes: userId } },
            { new: true }
        );

    }

    // 8. Send response to frontend
    res.json({
        message: alreadyLiked
            ? "Post unliked successfully!"
            : "Post liked successfully!",

        liked: !alreadyLiked,
        likesCount: updatedPost.likes.length
    });

}));

app.post("/api/posts/:id/comments", isLoggedIn, wrapAsync(async (req, res) => {

    const { id } = req.params;
    const { text } = req.body;

    // Check empty comment
    if (!text || !text.trim()) {
        return res.status(400).json({
            error: "Comment cannot be empty"
        });
    }

    // Find post
    const post = await Post.findById(id);

    if (!post) {
        return res.status(404).json({
            error: "Post not found"
        });
    }

    // Create new comment
    const newComment = new Comment({
        user: req.user._id,
        text: text.trim()
    });

    await newComment.save();

    // Store comment ID in Post
    post.comments.push(newComment._id);

    await post.save();

    res.status(201).json({
        message: "Comment added successfully!",
        comment: newComment
    });

}));

// //new post (get form)
// app.get("/posts/new",isLoggedIn,async(req,res) =>{
//     res.render("new.ejs")
// })



// //new Post (Post Route)
// app.post("/api/posts", isLoggedIn,wrapAsync(async(req,res) =>{
//     let { username,content} = req.body;

//     if (!username?.trim() || !content?.trim()) {
//         return res.status(400).json({
//             error: "username and content required"
//         })
    
//     }

//      let newPost  = new Post ({
//         username,
//         content,
//         owner: req.user._id
//      })
      
//      await newPost.save()
//      res.status(201).json({
//         message : "New Post Added",
//         post : newPost
//      });
// }))

//creating new post 
app.post("/api/posts", isLoggedIn,validatePost, wrapAsync(async(req, res) => {

    let { content } = req.body;

    if (!content?.trim()) {
        return res.status(400).json({
            error: "Post content is required"
        });
    }

    let newPost = new Post({
        username: req.user.username,
        content,
        owner: req.user._id
    });

    await newPost.save();

    res.status(201).json({
        message: "New Post Added",
        post: newPost
    });

}));

//show singal post
app.get("/posts/:id",async(req,res) =>{
    let { id } = req.params;
    let post = await Post.findById(id)
    res.render("show.ejs",  { post })
})
 
// //edit post (GET ROUTE)
// app.get("/posts/:id/edit",isLoggedIn,isOwner,async(req,res) =>{
//     let { id } = req.params;
//     let post = await Post.findById(id);
    
//     res.render("edit.ejs" , { post })
// })

//PATCH ROUTE (upadte post)
// app.patch("/posts/:id",async(req,res) =>{
//     let { id } = req.params;
//     let { content } = req.body;
//     let updatedPost =  await Post.findByIdAndUpdate(id , { content },  { returnDocument: "after" })
//     console.log(updatedPost)
//     req.flash("success","Post updated!")
//     res.redirect("/posts");
// })

app.get("/api/posts/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;

    let post = await Post.findById(id);

    if (!post) {
        return res.status(404).json({
            error: "Post not found"
        });
    }

    res.json(post);
}));


//PATCH ROUTE (upadte post)
app.patch("/api/posts/:id", isLoggedIn, isOwner,validatePost, wrapAsync(async (req, res) => {

    let { content } = req.body;

    req.post.content = content;

    await req.post.save();

    res.json({
        message: "Post updated successfully!",
        post: req.post
    });

}));


app.delete("/api/posts/:id", isLoggedIn, isOwner, wrapAsync(async (req, res) => {

    await req.post.deleteOne();

    res.json({
        message: "Post deleted successfully!"
    });

}));

app.use((req,res,next) =>{
   next(
     new expressError(404,"Page Not Found!")
   )
})


app.use((err, req, res, next) => {
    let { statusCode = 500 , message = "something went wrong!"} = err;
    res.status(statusCode).send(message);
});



app.listen( port ,()=>{
    console.log(`app is listing on port ${port}`)
})