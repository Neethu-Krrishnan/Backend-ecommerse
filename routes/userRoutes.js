
const express = require("express");
const { body, validationResult } = require("express-validator");
const { registerUser } = require("../controllers/userController");
const loginUser = require('../controllers/login');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const {
    getProfile,
    updateProfile
} = require("../controllers/profileController");
const userRouter = express.Router();

userRouter.post(
    "/register",
    [
        body("name").trim().escape(),
        body("email").trim().normalizeEmail(),
        body("password").isLength({ min: 8 })
    ],
    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    },
    registerUser
);
userRouter.post('/login', loginUser);

// Admin only
userRouter.get('/admin', authMiddleware, roleMiddleware('admin'), (req, res) => {
    res.json({
        success: true,
        message: 'Welcome Admin'
    });
});

// User only
userRouter.get('/user', authMiddleware, roleMiddleware('user'), (req, res) => {
    res.json({
        success: true,
        message: 'Welcome User'
    });
});

// Guest only
userRouter.get('/guest', authMiddleware, roleMiddleware('guest'), (req, res) => {
    res.json({
        success: true,
        message: 'Welcome Guest'
    });
});
// Get User Profile
userRouter.get('/profile', authMiddleware, getProfile);

// Update User Profile
userRouter.put('/profile', authMiddleware, updateProfile);

module.exports =  userRouter;
