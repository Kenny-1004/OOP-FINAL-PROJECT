"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_validator_1 = require("express-validator");
const http_status_codes_1 = require("http-status-codes");
const users_1 = require("../controller/users");
const users_validation_1 = require("../validation/users.validation");
const userRouter = express_1.default.Router();
userRouter.post("/auth/login", users_validation_1.userValidation, (req, res) => {
    const result = (0, express_validator_1.validationResult)(req);
    if (!result.isEmpty()) {
        return res.status(http_status_codes_1.StatusCodes.BAD_REQUEST).json({
            message: "validation error",
        });
    }
    return (0, users_1.handleLoginUser)(req, res);
});
exports.default = userRouter;
//# sourceMappingURL=users.router.js.map