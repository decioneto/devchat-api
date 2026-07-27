import { Inject, Injectable } from "@nestjs/common";
import {
	type IUserRepository,
	USER_REPOSITORY,
} from "../../../domain/repositories/user.repository.interface.js";
import { CreateUserDTO } from "../../dtos/create-user.dto.js";
import { UserAlreadyExistsError } from "../../../domain/exceptions/user-already-exists.error.js";
import bcrypt from "bcryptjs";

@Injectable()
export class CreateUserUseCase {
	constructor(
		@Inject(USER_REPOSITORY)
		private readonly userRepository: IUserRepository
	) {}

	async execute(dto: CreateUserDTO): Promise<string> {
		const usuarioExiste = await this.userRepository.findByEmail(dto.email);

		if (usuarioExiste && usuarioExiste.email === dto.email) {
			throw new UserAlreadyExistsError(dto.email);
		}

		const hashedPassword = await this.hashPassword(dto.password);

		const { id } = await this.userRepository.create({
			name: dto.name,
			email: dto.email,
			password: hashedPassword,
		});
		return id;
	}

	private async hashPassword(password: string): Promise<string> {
		const salt = await bcrypt.genSalt();
		return bcrypt.hash(password, salt);
	}
}
