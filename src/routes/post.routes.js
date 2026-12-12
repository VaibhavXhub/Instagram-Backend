import {Router} from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import * as postControllers from "../controllers/post.controller.js"
// all the apis with the path /api/post will be handled here 
import multer from "multer";
const router= Router();

// all these routes need to be protected the user needs to be logged in to post and hence middle ware is required here

const storage = multer.diskStorage({
    destination:function(req,file,cb)
    {
        cb(null,"public/uploads")
    },
    filename:function(req,file,cb)
    {
    const uniqueSuffix = Date.now() + "-" +Math.round(Math.random()*1e9);
    cb(null,uniqueSuffix + "-" +file.originalname)
    }
})

const upload = multer({storage:storage})


/**
 * @method POST
 * @route /api/posts
 * @description Create a new post
 * @access Private
 */
router.post("/",authenticate,upload.array("files",10),postControllers.createPost)

/**
 * @method GET
 * @route /api/posts
 * @description Get all posts of the logged in user 
 * @access Protected
 */

router.get("/",authenticate,postControllers.getPosts)

/**
 * @method GET
 * @route /api/posts/:userId
 * @description Get post of a specific user by userId
 * @access Protected
 */

router.get("/:userId",authenticate,postControllers.getPostById)

/**
 * @method POST
 * @route /api/posts/comment/:postId
 * @description Add a comment to a post
 * @access Protected
 */

router.post("/comment/:postId",authenticate,postControllers.addComment)

/**
 * @method POST
 * @route /api/posts/comment/:postId/:commentId
 * @description add comment reply 
 * @access Private
 */

router.post("/comment/:postId/:commentId",authenticate,postControllers.addReplyToComment)

/**
 * @method GET
 * @route /api/posts/comment/:postId
 * @description Get all the comments under a post without their replies initially 
 * @access Protected
 */

router.get("/comment/:postId",authenticate,postControllers.getComments)


/**
 * @method GET
 * @route /api/posts/comment/:postId/:commentId
 * @description fetch all the replies under a parent comment 
 * @access Private
 */

 router.get("/comment/:postId/:commentId",authenticate,postControllers.getReplies)

/**
 * @method POST
 * @route /api/posts/like/:postId
 * @description like a specific post 
 * @access Private
 */

router.post("/like/:postId",authenticate,postControllers.likePost)
export default router;