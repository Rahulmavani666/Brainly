"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("./db");
const config_1 = require("./config");
const middleware_1 = require("./middleware");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.post("/api/v1/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    // store in db
    try {
        await db_1.UserModel.create({
            username: username,
            password: password
        });
        res.json({ message: "user created" });
    }
    catch (err) {
        res.status(500).json({ message: "user already exists" });
    }
});
app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    // check from db
    const existingUser = await db_1.UserModel.findOne({
        username: username,
        password: password
    });
    if (existingUser) {
        const token = jsonwebtoken_1.default.sign({
            id: existingUser._id,
        }, config_1.JWT_SECRET);
        res.json({
            token: token
        });
    }
    else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});
app.post("/api/v1/content", middleware_1.authmiddleware, async (req, res) => {
    const title = req.body.title;
    const link = req.body.link;
    const type = req.body.type;
    await db_1.ContentModel.create({
        title: title,
        link: link,
        type: type,
        userId: req.userId,
        tags: []
    });
    return res.json({ message: "Content created" });
});
app.get("/api/v1/content", middleware_1.authmiddleware, async (req, res) => {
    const userId = req.userId;
    const contents = await db_1.ContentModel.find({
        userId: userId
    }).populate("userId", "username");
    res.json({
        contents
    });
});
app.delete("/api/v1/content", middleware_1.authmiddleware, async (req, res) => {
    const contentId = req.body.contentId;
    await db_1.ContentModel.deleteOne({
        _id: contentId,
        userId: req.userId
    });
    res.json({ message: "Content deleted" });
});
app.post("/api/v1/brain/share", (req, res) => {
});
app.get("/api/v1/brain/:shareLink", (req, res) => {
});
app.listen(3007, () => {
    console.log("Server started on port 3000");
});
//# sourceMappingURL=index.js.map