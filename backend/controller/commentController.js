const commentModel = require('../schemas/commentModel');
const blogModel = require('../schemas/blogModel');

// Add a comment
exports.addComment = async (req, res) => {
  try {
    console.log('Request body:', req.body);
    console.log('Request params:', req.params);
    console.log('User:', req.user);
    
    const { text } = req.body;
    const { blogId } = req.params;
    
    if (!req.user || !req.userId) {
      console.error('User not authenticated');
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Comment text is required',
      });
    }

    // Check if blog exists
    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    const comment = new commentModel({
      blogId,
      userId: req.userId,
      username: req.user.name || 'Anonymous',
      text: text.trim(),
    });

    const savedComment = await comment.save();
    
    // Add comment to blog's comments array
    await blogModel.findByIdAndUpdate(
      blogId,
      { $push: { comments: savedComment._id } },
      { new: true, useFindAndModify: false }
    );

    console.log('Comment created successfully:', savedComment);
    
    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      comment: savedComment,
    });
  } catch (error) {
    console.error('Error in addComment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add comment',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    });
  }
};

// Get comments for a blog
exports.getComments = async (req, res) => {
  try {
    const { blogId } = req.params;
    
    if (!blogId) {
      return res.status(400).json({
        success: false,
        message: 'Blog ID is required',
      });
    }

    const comments = await commentModel
      .find({ blogId })
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    console.error('Error in getComments:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch comments',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
    });
  }
};
