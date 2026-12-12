import Post from "../models/post.model.js";
import User from "../models/user.model.js";
import Comment from "../models/comment.model.js";
import Like from "../models/like.model.js";

/**
 * @method POST
 * @route /api/posts
 * @description Create a new post
 * @access Private
 */

export const createPost = async (req, res) => {
  const user = req.user;
  const caption = req.body.caption;
  const files = req.files;

  // console.log(user)
  // console.log(caption)
  // console.log(files)

  const media = files.map((file) => ({
    url: `/uploads/${file.filename}`,
    mediaType: file.mimetype.startsWith("image") ? "image" : "video",
  }));

  const newPost = await Post.create({
    user: user.id,
    caption: caption,
    media: media,
  });

  return res.status(201).json({
    message: "Post created Successfully",
    data: {
      newPost,
    },
  });
};

/**
 * @method GET
 * @route /api/posts
 * @description Get all posts of the logged in user
 * @access Private
 */

export const getPosts = async (req, res) => {
  const user = req.user; // user attached by the middleware
  const posts = await Post.find({ user: user.id });

  if (!posts || posts.length === 0) {
    return res.status(404).json({
      message: "No posts found for the user",
    });
  }

  return res.status(200).json({
    message: "Posts fetched successfully",
    data: {
      userPosts: posts,
    },
  });
};

/**
 * @method GET
 * @route /api/posts/:userId
 * @description get all posts of a user by id
 * @access Public
 */

export const getPostById = async (req, res) => {
  const { userId } = req.params;
  const posts = await Post.find({ user: userId }).populate(
    "user",
    "username email",
  );

  return res.status(200).json({
    message: "Posts fetched successfully",
    totalPosts: posts.length,
    data: {
      posts,
    },
  });
};

// Comment and like section -------------------------------------------------

/**
 * @method POST
 * @route /api/posts/comment/:postId
 * @description Add a comment to a post
 * @access Protected
 */
export const addComment = async (req, res) => {
  const user = req.user;
  const postId = req.params.postId;
  const { comment } = req.body;

  const post = await Post.findById(postId);
  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }
  const newComment = await Comment.create({
    user: user.id,
    post: postId,
    comment: comment,
  });

  return res.status(201).json({
    message: "Comment added successfully",
    data: {
      newComment,
    },
  });
};

/**
 * @method POST
 * @route /api/posts/comment/:postId/:commentId
 * @description Add a reply to a comment
 * @access Protected
 */

export const addReplyToComment = async (req, res) => {
  const user = req.user;
  const postId = req.params.postId;
  const parentCommentId = req.params.commentId;
  const reply = req.body.comment;

  const post = await Post.findById(postId);
  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }
  // check whether the parent comment exists and exists on the same post
  const parentComment = await Comment.findOne({
    _id: parentCommentId,
    post: postId,
  });

  if (!parentComment) {
    return res.status(404).json({
      message: "Parent comment not found ",
    });
  }

  const newreply = await Comment.create({
    user: user.id,
    post: postId,
    parentComment: parentCommentId,
    comment: reply,
  });

  return res.status(201).json({
    message: "Reply added",
    data: {
      newreply,
    },
  });
};

/**
 * @method GET
 * @route /api/posts/comment/:postId
 * @description Get all the comments under a post without their replies initially
 * @access Protected
 */

export const getComments = async (req, res) => {
  const postId = req.params.postId;

  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }
  const comments = await Comment.find({
    post: postId,
    parentComment: null,
  });

  return res.status(200).json({
    message: "Comments fetched",
    data: {
      comments,
    },
  });
};

/**
 * @method GET
 * @route /posts/comment/:postId/:commentId
 * @description Get all the replies of a particular comment on a particular post
 * @access Protected
 */

export const getReplies = async (req, res) => {
  const postId = req.params.postId;
  const parentCommentId = req.params.commentId;

  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  const parentComment = await Comment.findById(parentCommentId);

  if (!parentComment) {
    return res.status(404).json({
      message: "Parent coment not found",
    });
  }

  const replies = await Comment.find({
    post:postId,
    parentComment: parentCommentId,
  });

  return res.status(200).json({
    message: "Replies fetched ",
    data: {
      replies,
    },
  });
};

/**
 * @method POST
 * @route /api/posts/like/:postId
 * @description like a specific post 
 * @access Private
 */

export const likePost = async (req,res)=>{
    const postId = req.params.postId;
    const user = req.user;

    const post = await Post.findById(postId);

    if(!post)
    {
        return res.status(404).json({
            message:"Post not found"
        })
    }

    const isAlreadyLiked = await Like.findOne({
        user:user.id,
        post:postId
    })

    if(isAlreadyLiked)
    {
        await Like.findByIdAndDelete(isAlreadyLiked._id)

        return res.status(200).json({
            message:"post unliked successfully",
            data:{
                likeId: isAlreadyLiked._id,
                isLiked:false
            }
        })
    }

    const like = await Like.create({
        user:user.id,
        post:postId
    })

    return res.status(200).json({
        message:"Post liked successfully",
        data:{
            likeId:like.id,
            isLiked:true
        }
    })
}



