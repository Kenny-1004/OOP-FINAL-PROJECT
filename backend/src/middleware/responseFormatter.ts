import { NextFunction, Request, Response } from "express";

interface ResponseInterface {
	status: string;
	statusCode: number;
	message?: string;
	error?: unknown;
	data?: object | string | number;
}

function responseFormatter(req: Request, res: Response, next: NextFunction) {
	const originalJson = res.json.bind(res);

	res.json = (data: ResponseInterface) => {
		const safeValue = data ?? {};
		return originalJson({
			status:
				res.statusCode >= 200 && res.statusCode < 300
					? "success"
					: "error",
			statusCode: res.statusCode,
			message: safeValue.message ?? "none",
			error: safeValue.error ?? "none",
			data: safeValue.data ?? "none",
		});
	};
	next();
}

export default responseFormatter;
