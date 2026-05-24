import { useMemo } from "react";
import { Button } from "../my-components/Button.tsx";
import Stamp from "../my-components/Stamp.tsx";
import { BookOpen, Download } from "lucide-react";
import Cookie from "js-cookie";
import { AlertDialogSmall } from "./AlertDialog.tsx";

interface BookProps {
	_id: string;
	title: string;
	author: string;
	totalPages: number;
	description: string;
	category: string;
	content?: string;
	available: number;
	total: number;
	index: number;
}

function BookCard({
	title,
	author,
	totalPages,
	description,
	category,
	available,
	total,
	_id,
}: BookProps) {
	const colors = [
		"bg-red-900",
		"bg-blue-900",
		"bg-green-900",
		"bg-yellow-900",
		"bg-purple-900",
		"bg-pink-900",
		"bg-indigo-900",
		"bg-cyan-900",
	];

	const token = Cookie.get("token");

	const randomColor = useMemo(
		() => colors[Math.floor(Math.random() * colors.length)],
		[],
	);
	return (
		<article className="border rounded-md">
			<div className={`${randomColor} h-30 rounded-t-md grid`}>
				<h1 className="place-self-center text-white text-3xl">
					{title.charAt(0).toUpperCase()}
				</h1>
			</div>
			<div className="m-3 poppins-regular grid gap-2">
				<div>
					<h1 className="text-sm">Title: {title}</h1>
					<p className="text-[12px] text-zinc-400">
						Author: {author}
					</p>
					<p className="text-[12px] text-zinc-600 mt-3">
						Description: {description}
					</p>
				</div>
				<Stamp>{category}</Stamp>

				<p className="text-[12px]">Code: {_id}</p>

				<div className="flex items-center justify-between">
					<p
						className={`${available < 1 ? "text-red-500" : "text-green-500"} text-xs`}
					>
						{available} of {total} copies
					</p>

					<p className="text-xs">Total pages: {totalPages}</p>
				</div>

				<div className="mt-5">
					<Button buttonVariant="secondary" className=" text-xs ">
						<div className="flex gap-2 items-center">
							<Download size={15} />
							<p>Download PDF</p>
						</div>
					</Button>
					{token ? (
						<AlertDialogDamn title={title} author={author} />
					) : (
						<AlertDialogSmall title={title} author={author} />
					)}
				</div>
			</div>
		</article>
	);
}

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { CircleAlert, LogIn } from "lucide-react";
import { toast } from "sonner";

interface DialogProps {
	title: string;
	author: string;
}

export function AlertDialogDamn({ title, author }: DialogProps) {
	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button className="text-xs mt-2 w-full bg-[#002366]">
					<div className="flex gap-2 items-center">
						<BookOpen size={15} />
						<p>Place hold</p>
					</div>
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent size="sm">
				<AlertDialogHeader>
					<AlertDialogTitle>
						<div>
							<h1>Title: {title}</h1>
							<p>Author: {author}</p>
						</div>
					</AlertDialogTitle>
					<CircleAlert className="mt-5 text-blue-800" />
					<h1 className="poppins-regular">
						Are you sure you want to place a hold on this book?
					</h1>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction
						onClick={() => {
							toast.success(`Book: ${title} is in hold`, {position: 'top-right'});
						}}
					>
						<LogIn /> Yes, place hold.
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

export default BookCard;
