
const Post = require("../models/post.js");
const wrapAsync = require("../utils/wrapAsync.js");

const isOwner = wrapAsync(async (req, res, next) => {

    let { id } = req.params;

    let post = await Post.findById(id);

    if (!post) {
        return res.status(404).json({
            error: "Post not found!"
        });
    }

    if (!post.owner || !post.owner.equals(req.user._id)) {
        return res.status(403).json({
            error: "You are not the owner!"
        });
    }

    req.post = post;

    next();
});

module.exports = isOwner;

