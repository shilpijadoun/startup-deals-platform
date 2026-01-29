const express = require("express");
const router = express.Router();
const { signup, login, getUserInfo } = require("../controllers/user.controller");
const authMiddleware = require('../middlewares/auth.middleware');
const { adminStats } = require('../controllers/admin.controller.js');
router.post("/signup", signup);
router.post("/login", login);



router.get("/auth/me", authMiddleware, getUserInfo)
router.get('/admin/stats', adminStats)

module.exports = router;


