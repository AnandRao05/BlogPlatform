const Comment = require('../models/Comment');

exports.addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const comment = new Comment({
      content,
      author: req.user.id,
      post: req.params.postId
    });
    await comment.save();
    
    const populatedComment = await comment.populate('author', 'username');
    res.status(201).json(populatedComment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
