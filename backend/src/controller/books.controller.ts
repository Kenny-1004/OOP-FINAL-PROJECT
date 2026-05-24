import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { getBooksProvider } from "../provider/books.provider";
import { BookDocument } from "../schema/book.schema";

// interface BOOKRESPONSE {
// 	title: string;
// 	author: string;
// 	totalPages: number;
// 	description: string;
// 	category: string;
// 	content: string;
// 	available: number;
// 	total: number;
// }
export async function handleGetBooks(req: Request, res: Response) {
	try {
		const response = await getBooksProvider();

		return res.status(StatusCodes.OK).json({
			data: response,
		});
	} catch (err: any) {
		if (err.message === "NO_BOOKS_FOUND") {
			return res.status(StatusCodes.NOT_FOUND).json({
				message: "no books available",
			});
		}

		return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
			message: "unable to process your request at the moment",
		});
	}
}
