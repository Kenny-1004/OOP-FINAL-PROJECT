import { HydratedDocument, InferSchemaType, model, Schema } from "mongoose";

export type UserRole = "admin" | "student" | "librarian";

const userSchema = new Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	password: {
		type: String,
		required: true,
	},
	role: {
		type: String,
		required: true,
		enum: ["admin", "student", "librarian"],
		default: "student",
	},
}, {timestamps: true});

export type User = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<User>;

export const UserDB = model<User>("users", userSchema);
