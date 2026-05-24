import { Button } from "../my-components/Button.tsx";
import { LogIn, User } from "lucide-react";
import bookImage from "../../../assets/stack-of-books.png";
import { useNavStore, type NavType } from "@/hooks/navbar.hook.tsx";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import Cookie from "js-cookie";

const navItems = [
	{
		title: "Catalog",
		value: "catalog",
	},
	{
		title: "My Loans",
		value: "loans",
	},
	{
		title: "Study Rooms",
		value: "rooms",
	},
	{
		title: "Digital Resources",
		value: "digital",
	},
];
function NavBar() {
	const { activeNav, setActiveNav } = useNavStore();
	const navigate = useNavigate();
	const token = Cookie.get("token");
	const userName = Cookie.get("name");
	return (
		<div className="w-full border-b border-zinc-300">
			<div className="max-w-[1480px] m-auto p-2">
				<div>
					<div className="flex justify-between items-center p-5 border-b border-zinc-300">
						<div className="flex items-center gap-3">
							<img className="size-13" src={bookImage} alt="" />
							<h1 className="poppins-semibold">SmartLib</h1>
						</div>

				
						<div>
							{token ? (
								<AlertDialogSmall />
							) : (
								<Button onClick={() => navigate("/login")}>
									<div className="flex gap-2 items-center">
										<LogIn size={15} /> <p>Sign in</p>
									</div>
								</Button>
							)}
						</div>
					</div>

					<div className="p-2">
						<ul className="flex gap-5 items-center">
							{navItems.map(({ title, value }, index) => (
								<motion.li
									onClick={() =>
										setActiveNav(value as NavType)
									}
									whileHover={{ scale: 1.1 }}
									key={`damn-${index}`}
									className={`${value === activeNav && "underline underline-offset-22 text-blue-900"}`}
								>
									<p>{title}</p>
								</motion.li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { BookOpen, CircleAlert } from "lucide-react";

interface DialogProps {
	title: string;
	author: string;
}

export function AlertDialogSmall() {
	const navigate = useNavigate();
	const userName = Cookie.get("name");
	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button>
					<div className="flex gap-2 items-center">
						<User size={15} /> <p>{userName}</p>
					</div>
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent size="sm">
				<AlertDialogHeader>
					<AlertDialogTitle>
						Are you sure you want to log out?
					</AlertDialogTitle>
					<CircleAlert className="mt-5 text-blue-800" />
					<h1 className="poppins-regular">
						You will have to login again after signing out
					</h1>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						onClick={() => {
							Cookie.remove("name");
							Cookie.remove("token");
							Cookie.remove("userId");
							navigate("/login")
						}}
					>
						<LogIn /> Yes Log out
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

export default NavBar;
