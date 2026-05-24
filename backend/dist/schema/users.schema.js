"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDB = void 0;
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        enum: ["admin", "student", "librarian"],
        default: "student",
    },
});
exports.UserDB = (0, mongoose_1.model)("users", userSchema);
//# sourceMappingURL=users.schema.js.map