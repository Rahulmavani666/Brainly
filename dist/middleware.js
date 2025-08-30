"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authmiddleware = void 0;
const config_1 = require("./config");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authmiddleware = (req, res, next) => {
    const headers = req.headers['authorization'];
    const decoded = jsonwebtoken_1.default.verify(headers, config_1.JWT_SECRET);
    if (decoded) {
        req.userId = decoded.id;
        next();
    }
    else {
        res.status(403).json({
            message: "Unauthorized"
        });
    }
};
exports.authmiddleware = authmiddleware;
//# sourceMappingURL=middleware.js.map