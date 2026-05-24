import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import jwt from "jsonwebtoken";

export interface JwtPayload {
	sub: string;
	exp: number;
	iat: number;
}

export interface AuthRequest extends Request {
	user?: JwtPayload;
}

export async function verifyToken(
	req: AuthRequest,
	res: Response,
	next: NextFunction,
) {
	const authHeader = req.headers.authorization;
	const token = authHeader && authHeader.split(" ")[1];

	if (!token) {
		return res.status(StatusCodes.UNAUTHORIZED).json({
			message: "you are not authorized to perform this request",
		});
	}

	try {
		const decoded = jwt.verify(
			token,
			"a675968f435cb5d08dbf6c0399ca6206fdf79649955077d03574b2a5a7f016a0",
		) as JwtPayload;
		req.user = decoded;
		next();
	} catch (err: any) {
		if (err.message === "TokenExpiredError") {
			return res.status(StatusCodes.UNAUTHORIZED).json({
				message: "token expired",
			});
		}

		return res.status(StatusCodes.FORBIDDEN).json({
			message: "invalid token",
		});
	}
}
