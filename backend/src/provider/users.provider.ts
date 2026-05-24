import generateToken from "../auth/generateToken";
import { VALIDATED_DTO } from "../controller/users";
import { UserDB, UserDocument } from "../schema/users.schema";

interface LoginResponse {
	user: UserDocument;
	token: string;
}

export async function usersProvider(
	data: VALIDATED_DTO,
): Promise<LoginResponse> {
	const findUser = await UserDB.findOne({
		role: data.role,
	});

	if (!findUser) {
		throw new Error("INVALID_CREDENTIALS");
	}

	if (findUser.name !== data.name || findUser.password !== data.password) {
		throw new Error("INVALID_CREDENTIALS");
	}
	const token = generateToken({ id: findUser.id, name: findUser.name });

	return { user: findUser, token: token };
}
