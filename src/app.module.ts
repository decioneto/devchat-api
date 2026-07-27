import { Module } from "@nestjs/common";
import { PrismaModule } from "./infrastructure/prisma/prisma.module.js";
import { PresentationModule } from "./presentation/presentation.module.js";
import { ConfigModule } from "@nestjs/config";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		PresentationModule,
	],
})
export class AppModule {}
