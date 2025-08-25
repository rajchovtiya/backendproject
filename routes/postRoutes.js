const express = require('express');
const Post = require('../models/Post');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const post = await Post.create({ postData: req.body.postData, user: req.user.id });
  await User.findByIdAndUpdate(req.user.id, { $push: { posts: post._id } });
  res.json(post);
});

router.get('/', async (req, res) => {
  const posts = await Post.find().populate('user').sort({ date: -1 });
  res.json(posts);
});

module.exports = router;
