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
import { Button } from "@/components/ui/button";
import { BookOpen, CircleAlert, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";


interface DialogProps {
	title: string;
	author: string;
}

export function AlertDialogSmall({ title, author }: DialogProps) {
    const navigate = useNavigate()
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
                    <CircleAlert className="mt-5 text-blue-800"/>
					<h1 className="poppins-regular">Sign in required</h1>
					<AlertDialogDescription>
						You must sign in via the University CAS to place a hold
						or join a waitlist. Your student account will be
						verified automatically.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => navigate("/login")}>
                    <LogIn /> Login
                    </AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
