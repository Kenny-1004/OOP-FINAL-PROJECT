import { body } from "express-validator";

const USER_ROLES = ["admin", "student", "librarian"] as const;

const userValidation = [
	body("name")
		.exists({ checkFalsy: true })
		.withMessage("name is required")
		.isString()
		.withMessage("name must be a string")
		.trim(),
	body("password")
		.exists({ checkFalsy: true })
		.withMessage("password is required")
		.isString()
		.withMessage("password must be a string")
		.isLength({ min: 6 })
		.withMessage("password must be at least 6 characters"),
	body("role")
		.optional()
		.isIn([...USER_ROLES])
		.withMessage("role must be admin, student, or librarian"),
];

export { userValidation, USER_ROLES };