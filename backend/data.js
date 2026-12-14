let allPosts = new Post({
      username,
      content,
    });

    await newPost.save();