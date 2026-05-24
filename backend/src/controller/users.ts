import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { UserDB } from "../schema/users.schema";
import { matchedData } from "express-validator";
import { usersProvider } from "../provider/users.provider";

export interface VALIDATED_DTO {
	name: string;
	role: "admin" | "student" | "librarian";
	password: string;
}

export async function handleLoginUser(req: Request, res: Response) {
	const validatedData = matchedData(req) as VALIDATED_DTO;
	try {
		const response = usersProvider(validatedData);

		res.status(StatusCodes.OK).json({
			message: "DAMNNNNN niGGA",
			data: await response,
		});
	} catch (err: any) {
		if (err.message === "INVALID_CREDENTIALS") {
			return res.status(StatusCodes.BAD_REQUEST).json({
				message: "Invalid credentials please try again",
			});
		}
		return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
			message: "unable to process your request at the moment",
		});
	}
}
