import { DomainError } from "./domain.error.js";

export class UserAlreadyExistsError extends DomainError {
	constructor(email: string) {
		super(`Usuário com o email ${email} já existe.`);
		this.name = "UserAlreadyExistsError";
	}
}
