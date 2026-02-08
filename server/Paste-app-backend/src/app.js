const express = require("express");
const pasteRoutes=require('./routes/pastes.route');
const authRoutes=require('./routes/auth.route');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authMiddleware = require('./middlewares/auth.middleware');


const app = express();


app.use(cors({
    origin: 'https://pastes-chi.vercel.app/',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRoutes)
app.use("/api/pastes",authMiddleware.authenticateUser,pasteRoutes)


module.exports = app;
