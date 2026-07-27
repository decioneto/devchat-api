import { IUserRepository } from "../../../domain/repositories/user.repository.interface.js";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service.js";
import { User } from "../../../domain/entities/user.entity.js";

@Injectable()
export class PrismaUserRepository implements IUserRepository {
	constructor(private readonly prisma: PrismaService) {}

	async findByEmail(email: string): Promise<{ email?: string }> {
		const user = await this.prisma.user.findFirst({
			where: {
				email: email,
			},
		});

		return {
			email: user?.email,
		};
	}

	async create(user: User): Promise<{ id: string }> {
		const data = await this.prisma.user.create({
			data: {
				email: user.email,
				name: user.name,
				password: user.password,
			},
		});

		return {
			id: data.id,
		};
	}
}
