
const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const postManagement = new Schema({

    username: {
        type: String,
        required: true,
    },

    content: {
        type: String,
        required: true,
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Store IDs of users who liked this post
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    comments: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment"
    }
]

});

const Post = mongoose.model("Post", postManagement);

module.exports = Post;
