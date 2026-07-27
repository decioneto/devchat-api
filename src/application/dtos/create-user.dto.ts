import {
	IsEmail,
	IsNotEmpty,
	IsString,
	IsStrongPassword,
	MinLength,
} from "class-validator";

export class CreateUserDTO {
	@IsString()
	@IsNotEmpty()
	@MinLength(2)
	name: string;

	@IsEmail()
	@IsNotEmpty()
	email: string;

	@IsString()
	@IsNotEmpty()
	@IsStrongPassword(
		{
			minLength: 8,
			minLowercase: 1,
			minUppercase: 1,
			minNumbers: 1,
		},
		{
			message:
				"Password must be 8+ chars long and contain upper, lower, and numbers.",
		}
	)
	password: string;
}
