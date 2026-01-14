const express = require("express");
const authController = require("./controllers/authController");
const jwtMiddleware = require("./middelwares/jwtMiddleware.js");
const bookController = require("./controllers/bookController");
const multerConfig = require("./middelwares/multerMiddleware.js");
const userController = require("./controllers/userController.js");
const jwtAdminMiddleware = require("./middelwares/jwtAdminMiddleware");
const jobController = require("./controllers/jobController");
const applicationController = require("./controllers/applicationController");
const resumeMulterMiddleware=require("./middelwares/resumeMulter")
const purchaseController=require("./controllers/purchaseController")

const router = new express.Router();

router.post("/registerUser", authController.registerUser);
router.post("/loginUser", authController.loginUser);
router.post("/googleLogin", authController.googleLoginApi);
router.post(
  "/addBook",
  jwtMiddleware,
  multerConfig.array("uploadedImages"),
  bookController.AddBookController
);
router.get(
  "/getAllBookData",
  jwtMiddleware,
  bookController.getAllBookController
);
router.get("/getLimitedBooks", bookController.getlimitedBooks);
router.get(
  "/getSingleBookdata/:id",
  jwtMiddleware,
  bookController.getSingleBook
);
router.get("/userDetails", jwtMiddleware, userController.getUserDatail);
router.patch(
  "/:id/updateProfile",
  jwtMiddleware,
  multerConfig.single("proPic"),
  userController.updateprofile
);
router.get("/getAllUsers", jwtAdminMiddleware, userController.getAllUsers);
router.post("/addJob", jwtAdminMiddleware, jobController.addJob);
router.get("/getAllJobs", jobController.getJobs);
router.delete("/:id/deletJob", jwtAdminMiddleware, jobController.deleteJob);
router.post("/applyJob", resumeMulterMiddleware.single("resume"), applicationController.applyJob);
router.get("/getAllApplication", jwtAdminMiddleware,applicationController.getAllApplication);
router.post('/buyBook',jwtMiddleware,purchaseController.buyBook)
module.exports = router;
