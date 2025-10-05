import express from 'express';
import {getAllPosts, getPost, createPost, updatePost, deletePost} from '../controllers/postsController.js';
const router = express.Router();

// GET all posts
router.get('/', getAllPosts);

// GET a single post
router.get('/:id', getPost);

// POST a new post
router.post('/', createPost);

// PUT update a post
router.put('/:id', updatePost);

// DELETE a post
router.delete('/:id', deletePost);
export default router;