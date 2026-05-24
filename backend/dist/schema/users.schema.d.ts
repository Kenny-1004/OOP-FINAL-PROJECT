import { HydratedDocument, InferSchemaType, Schema } from "mongoose";
export type UserRole = "admin" | "student" | "librarian";
declare const userSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
}, import("mongoose").Document<unknown, {}, {
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type User = InferSchemaType<typeof userSchema>;
export type UserDocument = HydratedDocument<User>;
export declare const UserDB: import("mongoose").Model<{
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
}, {}, import("mongoose").DefaultSchemaOptions> & {
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    name: string;
    password: string;
    role: "admin" | "student" | "librarian";
}>;
export {};
//# sourceMappingURL=users.schema.d.ts.map