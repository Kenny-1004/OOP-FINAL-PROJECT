"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.USER_ROLES = exports.userValidation = void 0;
const express_validator_1 = require("express-validator");
const USER_ROLES = ["admin", "student", "librarian"];
exports.USER_ROLES = USER_ROLES;
const userValidation = [
    (0, express_validator_1.body)("name")
        .exists({ checkFalsy: true })
        .withMessage("name is required")
        .isString()
        .withMessage("name must be a string")
        .trim(),
    (0, express_validator_1.body)("password")
        .exists({ checkFalsy: true })
        .withMessage("password is required")
        .isString()
        .withMessage("password must be a string")
        .isLength({ min: 6 })
        .withMessage("password must be at least 6 characters"),
    (0, express_validator_1.body)("role")
        .optional()
        .isIn([...USER_ROLES])
        .withMessage("role must be admin, student, or librarian"),
];
exports.userValidation = userValidation;
//# sourceMappingURL=users.validation.js.map