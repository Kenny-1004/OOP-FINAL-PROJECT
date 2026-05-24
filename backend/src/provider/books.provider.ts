import { BookDB, BookDocument } from "../schema/book.schema";

export interface BOOKRESPONSE {
	title: string;
	author: string;
	totalPages: number;
	description: string;
	category: string;
	content: string;
	available: number;
	total: number;
}

export async function getBooksProvider(): Promise<BookDocument[]> {
	const response = await BookDB.find();

	if (response.length < 1) { 
		throw new Error("NO_BOOKS_FOUND")
	}

	return response;
}
