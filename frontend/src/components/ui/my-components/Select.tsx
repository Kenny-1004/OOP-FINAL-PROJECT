import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export function SelectDemo() {
	return (
		<Select>
			<SelectTrigger className="w-full max-w-48">
				<SelectValue placeholder="Select role" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Roles</SelectLabel>
					<SelectItem value="apple">Student</SelectItem>
					<SelectItem value="banana">Librarian</SelectItem>
					<SelectItem value="blueberry">Admin</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
