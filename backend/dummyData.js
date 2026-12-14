
const mongoose = require("mongoose");
const Post = require("./models/post.js");

main()
    .then(() => {
        console.log("MongoDB connected");

        return initDB();
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/postManagement");
}

const samplePosts = [
    {
        username: "rahul_dev",
        content: "Just completed learning Node.js basics. Now moving towards Express.js!"
    },
    {
        username: "code_master",
        content: "Consistency is more important than motivation. Keep coding every day."
    },
    {
        username: "asif_dev",
        content: "Today I learned MongoDB using Mongoose schema and models."
    },
    {
        username: "web_developer",
        content: "Building my first full-stack MERN application."
    },
    {
        username: "javascript_lover",
        content: "JavaScript promises and async await are becoming easier."
    },
    {
        username: "tech_guy",
        content: "Debugging is part of becoming a better developer."
    },
    {
        username: "node_ninja",
        content: "Today I practiced GET, POST, PUT and DELETE methods."
    },
    {
        username: "react_coder",
        content: "React components make frontend development reusable."
    },
    {
        username: "mongodb_user",
        content: "MongoDB stores data in BSON documents."
    },
    {
        username: "fullstack_learner",
        content: "My goal is to become a professional full-stack developer."
    }
];

const initDB = async () => {
    await Post.insertMany(samplePosts);
    console.log("Dummy data inserted successfully!");
    mongoose.connection.close();
};
