import { useState } from "react";
import image from "../assets/stack-of-books.png";
import {
	BookOpen,
	Building2,
	GraduationCap,
	LogIn,
	Shield,
	KeyRound,
	Lock,
} from "lucide-react";
import Input from "@/components/ui/my-components/Input.tsx";
import { Button } from "@/components/ui/my-components/Button.tsx";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

function Login() {
	return (
		<div className="w-full h-screen grid grid-cols-9 text-white">
			<SideArticle />
			<div className="col-span-4">
				<FormLogin />
			</div>
		</div>
	);
}

const loginSchema = z.object({
	name: z
		.string()
		.trim()
		.min(3, "name must contain atleast 3 characters")
		.nonempty(),
	password: z
		.string()
		.trim()
		.nonempty("password is required")
		.min(4, "password must contain atleast 4 characters")
		.regex(/^\S+$/, "No spaces allowed"),
});

export type Login = z.infer<typeof loginSchema>;

const demoAccounts = [
	{
		title: "Student",
		icon: GraduationCap,
		name: "Kent",
		password: "damn1234",
	},
	{
		title: "Librarian",
		icon: KeyRound,
		name: "Pat",
		password: "damn1234",
	},
	{
		title: "Admin",
		icon: Lock,
		name: "Admin",
		password: "damn1234",
	},
];

import Cookie from "js-cookie";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

function FormLogin() {
	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			name: "",
			password: "",
		},
	});

	const [role, setRole] = useState<"student" | "librarian" | "admin">(
		"admin",
	);

	interface LoginMutateProps {
		name: string;
		password: string;
		role: "student" | "librarian" | "admin";
	}

	interface ResponsePromise {
		status: string;
		statusCode: number;
		message: string;
		data: {
			user: {
				_id: string;
				name: string;
				password: string;
				role: "student" | "librarian" | "admin";
			};
			token: string;
		};
	}

	const { mutate } = useMutation({
		mutationFn: async ({
			name,
			password,
			role,
		}: LoginMutateProps): Promise<ResponsePromise> => {
			const response = await fetch("http://localhost:5006/auth/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					name: name,
					password: password,
					role: role.toLowerCase(),
				}),
			});

			const responseData = await response.json();

			if (!response.ok) {
				throw responseData;
			}

			return responseData;
		},
    });
    const navigate = useNavigate()

	const handleLogin = (data: Login) => {
		mutate(
			{ name: data.name, password: data.password, role: role },
			{
				onSuccess: (data) => {
                    Cookie.set("token", data.data.token);
                    Cookie.set("name", data.data.user.name)
					Cookie.set("userId", data.data.user._id)
					toast.success("Successfully logged in", { position: "top-right" });
					if (data.data.user.role === "student") {
						navigate("/")
					} else if (data.data.user.role === "librarian") {
						navigate("/library")
					} else if (data.data.user.role === 'admin') { 
						navigate("/admin")
					}
				},
                onError: (data) => { toast.error(data.message, {position: "top-right"})},
			},
		);
	};

	const handleDemoAccount = (name: string, password: string) => {
		setValue("name", name);
		setValue("password", password);
	};

	return (
		<form onSubmit={handleSubmit(handleLogin)} className="p-40 text-black">
			<div>
				<h1 className="poppins-semibold text-2xl">
					Sign in to SmartLib
				</h1>
				<p className="text-black/55">
					Authenticate via your University CAS credentials
				</p>
			</div>
			<div className="border border-blue-400 rounded-lg py-2 px-5 flex items-center gap-2 mt-5">
				<Shield className="text-blue-600" />
				<p className="text-xs text-blue-600 ">
					This form uses your University Central Authentication
					Service (CAS) credentials. Your password is never stored by
					SmartLib.
				</p>
			</div>
			<div className="grid gap-5 mt-5">
				<div className="grid gap-2">
					<h1>University Name Login</h1>
					<p className="text-black/50 text-xs">Use your name</p>
					<Input
						{...register("name")}
						error={errors.name ? true : false}
						errorMessage={errors.name?.message}
						placeholder="Your Username"
						className="placeholder:text-sm"
					/>
				</div>
				<div className="grid gap-2">
					<div className="flex items-center justify-between">
						<h1 className="text-sm">CAS Password</h1>
						<p className="text-xs text-blue-600">
							Forgot password?
						</p>
					</div>
					<Input
						error={errors.password ? true : false}
						errorMessage={errors.password?.message}
						{...register("password")}
						placeholder="Your CAS password"
						className="placeholder:text-sm"
					/>
				</div>
			</div>

			<div className="mt-5 grid gap-2">
				<h1 className="text-sm">Select role</h1>
				<Select onValueChange={(e: any) => setRole(e)}>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Select role" />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							<SelectLabel>Roles</SelectLabel>
							<SelectItem value="student">Student</SelectItem>
							<SelectItem value="librarian">Librarian</SelectItem>
							<SelectItem value="admin">Admin</SelectItem>
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>
			<Button type="submit" className="mt-5 w-full">
				<div className="flex items-center gap-2">
					<LogIn size={13} />
					<p className="text-sm">Sign in via University CAS</p>
				</div>
			</Button>

			{/* Demo Accounts */}
			<div className="mt-8">
				<p className="text-black/55 text-xs font-medium mb-3">
					Demo Accounts:
				</p>
				<div className="grid gap-2">
					{demoAccounts.map((account, index) => {
						const IconComponent = account.icon;
						return (
							<button
								key={index}
								type="button"
								onClick={() =>
									handleDemoAccount(
										account.name,
										account.password,
									)
								}
								className="border border-gray-300 rounded-lg py-3 px-3 text-xs text-black hover:bg-gray-100 transition-colors flex items-center gap-3"
							>
								<div className="bg-blue-100 p-2 rounded-md">
									<IconComponent
										size={16}
										className="text-blue-600"
									/>
								</div>
								<div className="text-left flex-1">
									<p className="font-medium text-sm">
										{account.title}
									</p>
									<p className="text-black/50">
										{account.name}
									</p>
								</div>
							</button>
						);
					})}
				</div>
			</div>
		</form>
	);
}

function SideArticle() {
	return (
		<div className="bg-[#002366] p-30 flex flex-col justify-between col-span-5">
			<div className="flex items-center gap-5">
				<img className="size-13" src={image} alt="" />
				<div>
					<h1 className="poppins-semibold text-2xl">SmartLib</h1>
					<p>National University Library System</p>
				</div>
			</div>
			<div className="">
				<h1 className="text-4xl poppins-semibold w-120">
					Your university library, modernized.
				</h1>
				<p className="text-zinc-400 mt-5 w-120">
					Search thousands of physical books and digital resources,
					reserve study rooms, and manage your loans — all from one
					place.
				</p>
				<div className="mt-5 grid gap-5">
					<div className="flex items-center gap-2">
						<div className="bg-white/30 p-1 rounded-md">
							<BookOpen size={15} className="" />
						</div>
						<p>
							42,000+ catalog items including e-books and research
							papers
						</p>
					</div>
					<div className="flex items-center gap-2">
						<div className="bg-white/30 p-1 rounded-md">
							<GraduationCap size={15} className="" />
						</div>
						<p>Self-checkout with QR codes at all kiosk stations</p>
					</div>
					<div className="flex items-center gap-2">
						<div className="bg-white/30 p-1 rounded-md">
							<Building2 size={15} className="" />
						</div>
						<p>
							18 smart study rooms bookable up to 7 days in
							advance
						</p>
					</div>
				</div>
			</div>
			<div>
				<p className="text-white/40 text-sm">
					© 2026 National University Library Services · Powered by
					SmartLib
				</p>
			</div>
		</div>
	);
}

export default Login;

// import React from "react";
// import image from "../assets/stack-of-books.png";
// import {
// 	BookOpen,
// 	Building2,
// 	GraduationCap,
// 	LogIn,
// 	Shield,
// } from "lucide-react";
// import Input from "@/components/ui/my-components/Input.tsx";
// import { Button } from "@/components/ui/my-components/Button.tsx";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";

// function Login() {
// 	return (
// 		<div className="w-full h-screen grid grid-cols-9 text-white">
// 			<SideArticle />
// 			<div className="col-span-4">
// 				<FormLogin />
// 			</div>
// 		</div>
// 	);
// }

// const loginSchema = z.object({
// 	name: z.string().trim().min(4, "name must contain atleast 4 characters").nonempty(),
// 	password: z
// 		.string()
// 		.trim()
// 		.nonempty("password is required")
// 		.min(4, "password must contain atleast 4 characters")
// 		.regex(/^\S+$/, "No spaces allowed"),
// });

// export type Login = z.infer<typeof loginSchema>;

// function FormLogin() {

//     const {
// 		register,
// 		handleSubmit,
// 		reset,
// 		formState: { errors },
// 	} = useForm({
// 		resolver: zodResolver(loginSchema),
// 		defaultValues: {
// 			name: "",
// 			password: "",
// 		},
//     });

//     const handleLogin = () => {

//     }
// 	return (
// 		<form onSubmit={handleSubmit(handleLogin)} className="p-40 text-black">
// 			<div>
// 				<h1 className="poppins-semibold text-2xl">
// 					Sign in to SmartLib
// 				</h1>
// 				<p className="text-black/55">
// 					Authenticate via your University CAS credentials
// 				</p>
// 			</div>
// 			<div className="border border-blue-400 rounded-lg py-2 px-5 flex items-center gap-2 mt-5">
// 				<Shield className="text-blue-600" />
// 				<p className="text-xs text-blue-600 ">
// 					This form uses your University Central Authentication
// 					Service (CAS) credentials. Your password is never stored by
// 					SmartLib.
// 				</p>
// 			</div>
// 			<div className="grid gap-5 mt-5">
// 				<div className="grid gap-2">
// 					<h1>University Name Login</h1>
// 					<p className="text-black/50 text-xs">Use your name</p>
//                     <Input
//                         {...register("name")}
//                         error={errors.name ? true : false}
//                         errorMessage={errors.name?.message}
// 						placeholder="Your Username"
// 						className="placeholder:text-sm"
// 					/>
// 				</div>
// 				<div className="grid gap-2">
// 					<div className="flex items-center justify-between">
// 						<h1>CAS Password</h1>
// 						<p className="text-xs text-blue-600">
// 							Forgot password?
// 						</p>
// 					</div>
//                     <Input
//                         error={errors.password ? true : false}
//                         errorMessage={errors.password?.message}
//                         {...register("password")}
// 						placeholder="Your CAS password"
// 						className="placeholder:text-sm"
// 					/>
// 				</div>
// 			</div>
// 			<Button type="submit" className="mt-5">
// 				<div className="flex items-center gap-2">
// 					<LogIn size={13} />
// 					<p className="text-sm">Sign in via University CAS</p>
// 				</div>
// 			</Button>
// 		</form>
// 	);
// }

// function SideArticle() {
// 	return (
// 		<div className="bg-[#002366] p-30 flex flex-col justify-between col-span-5">
// 			<div className="flex items-center gap-5">
// 				<img className="size-13" src={image} alt="" />
// 				<div>
// 					<h1 className="poppins-semibold text-2xl">SmartLib</h1>
// 					<p>National University Library System</p>
// 				</div>
// 			</div>
// 			<div className="">
// 				<h1 className="text-4xl poppins-semibold w-120">
// 					Your university library, modernized.
// 				</h1>
// 				<p className="text-zinc-400 mt-5 w-120">
// 					Search thousands of physical books and digital resources,
// 					reserve study rooms, and manage your loans — all from one
// 					place.
// 				</p>
// 				<div className="mt-5 grid gap-5">
// 					<div className="flex items-center gap-2">
// 						<div className="bg-white/30 p-1 rounded-md">
// 							<BookOpen size={15} className="" />
// 						</div>
// 						<p>
// 							42,000+ catalog items including e-books and research
// 							papers
// 						</p>
// 					</div>
// 					<div className="flex items-center gap-2">
// 						<div className="bg-white/30 p-1 rounded-md">
// 							<GraduationCap size={15} className="" />
// 						</div>
// 						<p>Self-checkout with QR codes at all kiosk stations</p>
// 					</div>
// 					<div className="flex items-center gap-2">
// 						<div className="bg-white/30 p-1 rounded-md">
// 							<Building2 size={15} className="" />
// 						</div>
// 						<p>
// 							18 smart study rooms bookable up to 7 days in
// 							advance
// 						</p>
// 					</div>
// 				</div>
// 			</div>
// 			<div>
// 				<p className="text-white/40 text-sm">
// 					© 2026 National University Library Services · Powered by
// 					SmartLib
// 				</p>
// 			</div>
// 		</div>
// 	);
// }

// export default Login;
