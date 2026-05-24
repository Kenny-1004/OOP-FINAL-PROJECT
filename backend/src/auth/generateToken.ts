import jwt from "jsonwebtoken";

function generateToken(data: { id: string; name: string }) {
	const payload = {
		sub: data.id,
		name: data.name,
	};

	return jwt.sign(
		payload,
		"a675968f435cb5d08dbf6c0399ca6206fdf79649955077d03574b2a5a7f016a0",
		{ expiresIn: "1h" },
	);
}

export default generateToken
