const express = require("express");
const multer = require("multer");

const {
  registerController,
  loginController,
  authController,
  postBlogController,
  getAllBlogsForUserController,
  deleteBlogController,
  updateBlogController,
  getAllBlogsController,
  updatesLikesController,
  fixBlogsController,
} = require("../controller/userController");

const {
  addComment,
  getComments,
} = require("../controller/commentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post("/register", registerController);

router.post("/login", loginController);

router.post("/getuserdata", authMiddleware, authController);

router.post("/postblog", upload.single('photo'), authMiddleware, postBlogController);

router.get('/getallblogs', authMiddleware, getAllBlogsForUserController)

router.delete('/deleteblog/:blogid', authMiddleware, deleteBlogController)

router.patch('/updateblog/:blogid',upload.single('photo'), authMiddleware, updateBlogController)

router.get('/getblogs', getAllBlogsController);

router.post('/updatelikes/:blogid', updatesLikesController);

// Temporary route to fix blogs
router.post('/fixblogs', authMiddleware, fixBlogsController);

// Comment routes
router.post('/blog/:blogId/comment', authMiddleware, addComment);
router.get('/blog/:blogId/comments', getComments);

router.get('/test_home', (req, res) => {
  res.status(200).send({
    success: true,
    message: "test message"
  });
});

module.exports = router;
