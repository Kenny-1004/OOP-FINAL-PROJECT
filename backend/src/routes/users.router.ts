import express, { Request, Response } from "express";
import { validationResult } from "express-validator";
import { StatusCodes } from "http-status-codes";
import { handleLoginUser } from "../controller/users";
import { userValidation } from "../validation/users.validation";
import { UserDB } from "../schema/users.schema";

const userRouter = express.Router();

userRouter.post(
	"/auth/login",
	userValidation,
	async (req: Request, res: Response) => {
		const result = validationResult(req);

		if (!result.isEmpty()) {
			return res.status(StatusCodes.BAD_REQUEST).json({
				message: "validation error",
				data: result.array(),
			});
		}

		handleLoginUser(req, res);
	},
);

userRouter.post("/auth/createUser", async (req: Request, res: Response) => {
	const newUser = new UserDB({
		name: req.body.name,
		role: req.body.role,
		password: req.body.password,
	});

	const savedUser = await newUser.save();

	res.status(StatusCodes.OK).json({ data: savedUser });
});

export default userRouter;
