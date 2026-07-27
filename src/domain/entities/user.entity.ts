import { BaseEntity } from "./base.entity.js";

export class User extends BaseEntity {
	constructor(
		public readonly name: string,
		public readonly email: string,
		public readonly password: string
	) {
		super();
	}

	static create(props: { name: string; email: string; password: string }) {
		return new User(props.name, props.email, props.password);
	}
}
