let posts = [
    { id: 1, title: 'Post 1', content: 'Content 1' },
    { id: 2, title: 'Post 2', content: 'Content 2' },
    { id: 3, title: 'Post 3', content: 'Content 3' },
];

// @desc Get all posts
// @route GET /api/posts
// @access Public
export const getAllPosts = (req, res, next) => {
    const limit = parseInt(req.query.limit);
    if(!isNaN(limit) && limit > 0) {
        return res.status(200).json(posts.slice(0, limit));
    } 
    res.status(200).json(posts);
}

// @desc Get a single post by id
// @route GET /api/posts/:id
// @access Public
export const getPost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(post => post.id === id);

    if(!post) {
        const error = new Error('Post not found');
        error.status = 404;
        return next(error);
    }

    res.status(200).json(post);
}

// @desc create a new post
// @route POST /api/posts
// @access Public
export const createPost = (req, res, next) => {
    const title = req.body.title;

    if(!title) {
        const error = new Error('Title is required');
        error.status = 400;
        return next(error);
    }

    const post = { 
        id: posts.length + 1, 
        title,  
    };

    posts.push(post);
    res.status(201).json({message: 'Post created successfully', post: post});
}

// @desc update post
// @route PUT /api/posts/:id
// @access Public
export const updatePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(post => post.id === id);

    if(!post) {
        const error = new Error('Post not found');
        error.status = 404;
        return next(error);
    }

    const title = req.body.title;
    if(!title) {
        const error = new Error('Title is required');
        error.status = 400;
        return next(error);
    }

    post.title = title;
    res.status(200).json({message: 'Post updated successfully', post: post});
}

// @desc delete post
// @route DELETE /api/posts/:id
// @access Public
export const deletePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find(post => post.id === id);

    if(!post) {
        const error = new Error('Post not found');
        error.status = 404;
        return next(error);
    }

    posts = posts.filter(post => post.id !== id);
    res.status(200).json({message: 'Post deleted successfully', post: post});
}