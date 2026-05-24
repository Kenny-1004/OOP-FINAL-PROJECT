import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import cors from "cors";
import morgan from "morgan";
import { StatusCodes } from "http-status-codes";
import mongoose from "mongoose";
import responseFormatter from "./middleware/responseFormatter";
import userRouter from "./routes/users.router";
import booksRouter from "./routes/books.router";

const app = express();
const PORT = 5006;

app.use(cors());
app.use(express.json());

// morgan accessLog
let accessLogStream = fs.createWriteStream(
	path.join(__dirname, "..", "access.log"),
	{
		flags: "a",
	},
);
app.use(morgan("combined", { stream: accessLogStream }));
app.use(morgan("dev"));

// responseFormatter
app.use(responseFormatter);

// routes
app.use(userRouter);
app.use(booksRouter)

// not found route
app.use((req: Request, res: Response) => {
	res.status(StatusCodes.NOT_FOUND).json({
		message: "the route that your trying to access does not exist",
	});
});

async function bootstrap() {
	try {
		mongoose.connect("mongodb://localhost:27017/", { dbName: "smartLib" });
		console.log("MongoDB connected!");
		app.listen(PORT, () => {
			console.log("App listening on port", PORT);
		});
	} catch (err: any) {
		console.error(err);
		process.exit(1);
	}
}

bootstrap();
