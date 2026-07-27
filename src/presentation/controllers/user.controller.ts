import { CreateUserDTO } from "../../application/dtos/create-user.dto.js";
import { CreateUserUseCase } from "../../application/use-cases/user/create-user.use-case.js";
import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";

@Controller("users")
export class UserController {
	constructor(private readonly createUser: CreateUserUseCase) {}

	@Post()
	@HttpCode(HttpStatus.CREATED)
	async create(@Body() dto: CreateUserDTO) {
		return this.createUser.execute(dto);
	}
}
