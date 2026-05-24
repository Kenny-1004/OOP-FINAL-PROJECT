import express, { Request, Response } from "express";
import { AuthRequest, verifyToken } from "../auth/AuthToken";
import { StatusCodes } from "http-status-codes";
import { validationResult } from "express-validator";
import { handleGetBooks } from "../controller/books.controller";

const booksRouter = express.Router();

booksRouter.get(
	"/books",
	(req: Request, res: Response) => {
		const result = validationResult(req);

		if (!result.isEmpty()) {
			return res.status(StatusCodes.BAD_REQUEST).json({
				message: "validation error",
				data: result.array(),
			});
		}

		handleGetBooks(req, res);
	},
);

export default booksRouter;
