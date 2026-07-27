import { Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service.js";
import { PrismaUserRepository } from "./repositories/user.repository.js";
import { USER_REPOSITORY } from "../../domain/repositories/user.repository.interface.js";

@Module({
	providers: [
		PrismaService,
		{
			provide: USER_REPOSITORY,
			useClass: PrismaUserRepository,
		},
	],
	exports: [PrismaService, USER_REPOSITORY],
})
export class PrismaModule {}
