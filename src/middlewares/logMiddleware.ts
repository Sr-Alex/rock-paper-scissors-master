import type { NextFunction, Request, Response } from "express";

function LogMiddleware(req: Request, res: Response, next: NextFunction) {
	console.log(
		`Request Method: ${req.method}; Path: ${req.url}; at ${new Date().toISOString()}`,
	);

	next();

	console.log(
		`Response status: ${res.statusCode}; at ${new Date().toISOString()}`,
	);
}

export default LogMiddleware;
