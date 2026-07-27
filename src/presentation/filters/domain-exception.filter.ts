import {
	ExceptionFilter,
	Catch,
	ArgumentsHost,
	HttpStatus,
} from "@nestjs/common";
import { Response } from "express";
import { DomainError } from "../../domain/exceptions/domain.error.js";
import { UserAlreadyExistsError } from "../../domain/exceptions/user-already-exists.error.js";

@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter {
	catch(exception: DomainError, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();

		let status: number;
		let errorType: string;

		switch (true) {
			case exception instanceof UserAlreadyExistsError:
				status = HttpStatus.CONFLICT;
				errorType = "Conflict";
				break;
			default:
				status = HttpStatus.BAD_REQUEST;
				errorType = "Bad Request";
		}

		response.status(status).json({
			statusCode: status,
			message: exception.message,
			error: errorType,
		});
	}
}
