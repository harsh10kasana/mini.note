const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

const authController = require('../controllers/auth.controller');

router.post('/register', authController.registerUser);

router.post('/login', authController.loginUser);

router.post('/logout', authMiddleware.authenticateUser, authController.logoutUser);

router.get('/me', authMiddleware.authenticateUser, authController.getMe);


module.exports = router;