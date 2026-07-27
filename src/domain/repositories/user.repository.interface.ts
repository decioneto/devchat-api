import { User } from "../entities/user.entity.js";

export interface IUserRepository {
	findByEmail(email: string): Promise<{ email?: string }>;
	create(user: User): Promise<{ id: string }>;
}

export const USER_REPOSITORY = Symbol("IUserRepository");
