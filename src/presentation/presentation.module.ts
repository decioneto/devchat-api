import { Module } from "@nestjs/common";
import { UserController } from "./controllers/user.controller.js";
import { PrismaModule } from "../infrastructure/prisma/prisma.module.js";
import { CreateUserUseCase } from "../application/use-cases/user/create-user.use-case.js";

@Module({
	imports: [PrismaModule],
	controllers: [UserController],
	providers: [CreateUserUseCase],
})
export class PresentationModule {}
