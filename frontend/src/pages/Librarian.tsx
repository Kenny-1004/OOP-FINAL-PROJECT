"use client";

import { useState } from "react";
import {
	BookOpen,
	Users,
	Calendar,
	AlertTriangle,
	BarChart3,
	LayoutDashboard,
	Bell,
	ChevronRight,
	TrendingUp,
	Clock,
	CheckCircle2,
	Search,
	BookMarked,
	DollarSign,
	Layers,
	LogOut,
	BookPlus,
	Pencil,
	Trash2,
	Plus,
	X,
	Hash,
	Tag,
	User,
	Library,
} from "lucide-react";

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarRail,
	SidebarSeparator,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

// ─── Types ────────────────────────────────────────────────────────────────────
type Loan = {
	id: string;
	studentId: string;
	book: string;
	dueDate: string;
	returnDate: string | null;
	overdueDays: number;
	fine: number;
	finePaid: boolean;
	notified: boolean;
};
type Student = {
	id: string;
	name: string;
	email: string;
	avatar: string;
	course: string;
};
type Book = {
	id: string;
	title: string;
	author: string;
	isbn: string;
	category: string;
	copies: number;
	available: number;
	addedDate: string;
};
type Reservation = {
	id: string;
	studentId: string;
	book: string;
	requestDate: string;
	status: "pending" | "ready" | "cancelled";
	pickup: string;
};
type RoomReservation = {
	id: string;
	studentId: string;
	room: string;
	date: string;
	startTime: string;
	endTime: string;
	status: "confirmed" | "pending" | "cancelled";
	purpose: string;
};
type NavPage =
	| "dashboard"
	| "students"
	| "reservations"
	| "fines"
	| "reports"
	| "books";

// ─── Seed Data ────────────────────────────────────────────────────────────────
const STUDENTS: Student[] = [
	{
		id: "S001",
		name: "Maria Santos",
		email: "m.santos@school.edu",
		avatar: "MS",
		course: "BS Computer Science",
	},
	{
		id: "S002",
		name: "Juan dela Cruz",
		email: "j.delacruz@school.edu",
		avatar: "JD",
		course: "BS Chemistry",
	},
	{
		id: "S003",
		name: "Ana Reyes",
		email: "a.reyes@school.edu",
		avatar: "AR",
		course: "BS Economics",
	},
	{
		id: "S004",
		name: "Carlos Mendoza",
		email: "c.mendoza@school.edu",
		avatar: "CM",
		course: "BA History",
	},
	{
		id: "S005",
		name: "Liza Flores",
		email: "l.flores@school.edu",
		avatar: "LF",
		course: "BS Information Tech",
	},
	{
		id: "S006",
		name: "Paolo Garcia",
		email: "p.garcia@school.edu",
		avatar: "PG",
		course: "BS Physics",
	},
];

const INITIAL_LOANS: Loan[] = [
	{
		id: "L001",
		studentId: "S001",
		book: "Introduction to Algorithms",
		dueDate: "2025-05-10",
		returnDate: null,
		overdueDays: 14,
		fine: 70,
		finePaid: false,
		notified: false,
	},
	{
		id: "L002",
		studentId: "S002",
		book: "Organic Chemistry Vol. 3",
		dueDate: "2025-05-08",
		returnDate: null,
		overdueDays: 16,
		fine: 80,
		finePaid: false,
		notified: true,
	},
	{
		id: "L003",
		studentId: "S003",
		book: "Principles of Economics",
		dueDate: "2025-05-15",
		returnDate: null,
		overdueDays: 9,
		fine: 45,
		finePaid: false,
		notified: false,
	},
	{
		id: "L004",
		studentId: "S004",
		book: "World History: A Global Perspective",
		dueDate: "2025-05-12",
		returnDate: null,
		overdueDays: 12,
		fine: 60,
		finePaid: true,
		notified: true,
	},
	{
		id: "L005",
		studentId: "S005",
		book: "Data Structures and Algorithms",
		dueDate: "2025-05-18",
		returnDate: null,
		overdueDays: 6,
		fine: 30,
		finePaid: false,
		notified: false,
	},
	{
		id: "L006",
		studentId: "S001",
		book: "Calculus: Early Transcendentals",
		dueDate: "2025-05-20",
		returnDate: null,
		overdueDays: 0,
		fine: 0,
		finePaid: false,
		notified: false,
	},
	{
		id: "L007",
		studentId: "S006",
		book: "Introduction to Psychology",
		dueDate: "2025-05-22",
		returnDate: null,
		overdueDays: 0,
		fine: 0,
		finePaid: false,
		notified: false,
	},
];

const INITIAL_BOOKS: Book[] = [
	{
		id: "B001",
		title: "Introduction to Algorithms",
		author: "Cormen, Leiserson, Rivest",
		isbn: "978-0262033848",
		category: "Computer Science",
		copies: 4,
		available: 2,
		addedDate: "2023-01-15",
	},
	{
		id: "B002",
		title: "Organic Chemistry Vol. 3",
		author: "Paula Bruice",
		isbn: "978-0134042282",
		category: "Chemistry",
		copies: 3,
		available: 1,
		addedDate: "2023-02-10",
	},
	{
		id: "B003",
		title: "Principles of Economics",
		author: "N. Gregory Mankiw",
		isbn: "978-0357038314",
		category: "Economics",
		copies: 5,
		available: 3,
		addedDate: "2023-01-20",
	},
	{
		id: "B004",
		title: "World History: A Global Perspective",
		author: "Peter Stearns",
		isbn: "978-0321432131",
		category: "History",
		copies: 2,
		available: 0,
		addedDate: "2023-03-05",
	},
	{
		id: "B005",
		title: "Data Structures and Algorithms",
		author: "Michael Goodrich",
		isbn: "978-1118771334",
		category: "Computer Science",
		copies: 6,
		available: 4,
		addedDate: "2023-01-28",
	},
	{
		id: "B006",
		title: "Calculus: Early Transcendentals",
		author: "James Stewart",
		isbn: "978-1285741550",
		category: "Mathematics",
		copies: 4,
		available: 2,
		addedDate: "2023-04-12",
	},
	{
		id: "B007",
		title: "Noli Me Tangere",
		author: "José Rizal",
		isbn: "978-9712720086",
		category: "Literature",
		copies: 8,
		available: 7,
		addedDate: "2023-01-05",
	},
	{
		id: "B008",
		title: "Sapiens: A Brief History",
		author: "Yuval Noah Harari",
		isbn: "978-0062316097",
		category: "History",
		copies: 3,
		available: 2,
		addedDate: "2023-05-18",
	},
];

const BOOK_CATEGORIES = [
	"Computer Science",
	"Chemistry",
	"Economics",
	"History",
	"Mathematics",
	"Literature",
	"Physics",
	"Psychology",
	"Engineering",
	"Business",
	"Arts",
	"Other",
];

const INITIAL_RESERVATIONS: Reservation[] = [
	{
		id: "R001",
		studentId: "S003",
		book: "Noli Me Tangere",
		requestDate: "2025-05-20",
		status: "pending",
		pickup: "2025-05-25",
	},
	{
		id: "R002",
		studentId: "S005",
		book: "The Great Gatsby",
		requestDate: "2025-05-21",
		status: "ready",
		pickup: "2025-05-24",
	},
	{
		id: "R003",
		studentId: "S006",
		book: "Sapiens: A Brief History",
		requestDate: "2025-05-22",
		status: "pending",
		pickup: "2025-05-26",
	},
	{
		id: "R004",
		studentId: "S002",
		book: "Atomic Habits",
		requestDate: "2025-05-23",
		status: "cancelled",
		pickup: "2025-05-25",
	},
	{
		id: "R005",
		studentId: "S004",
		book: "Clean Code",
		requestDate: "2025-05-23",
		status: "ready",
		pickup: "2025-05-24",
	},
];

const INITIAL_ROOM_RESERVATIONS: RoomReservation[] = [
	{
		id: "RR001",
		studentId: "S001",
		room: "Study Room A",
		date: "2025-05-25",
		startTime: "09:00",
		endTime: "11:00",
		status: "confirmed",
		purpose: "Group Study - CS101",
	},
	{
		id: "RR002",
		studentId: "S003",
		room: "Study Room B",
		date: "2025-05-25",
		startTime: "13:00",
		endTime: "15:00",
		status: "confirmed",
		purpose: "Thesis Research",
	},
	{
		id: "RR003",
		studentId: "S005",
		room: "Discussion Room 1",
		date: "2025-05-26",
		startTime: "10:00",
		endTime: "12:00",
		status: "pending",
		purpose: "Project Meeting",
	},
	{
		id: "RR004",
		studentId: "S002",
		room: "Study Room C",
		date: "2025-05-26",
		startTime: "14:00",
		endTime: "16:00",
		status: "confirmed",
		purpose: "Exam Review",
	},
	{
		id: "RR005",
		studentId: "S004",
		room: "Media Room",
		date: "2025-05-27",
		startTime: "09:00",
		endTime: "10:00",
		status: "pending",
		purpose: "Presentation Practice",
	},
	{
		id: "RR006",
		studentId: "S006",
		room: "Discussion Room 2",
		date: "2025-05-27",
		startTime: "15:00",
		endTime: "17:00",
		status: "cancelled",
		purpose: "Study Group",
	},
];

const ROOMS = [
	"Study Room A",
	"Study Room B",
	"Study Room C",
	"Discussion Room 1",
	"Discussion Room 2",
	"Media Room",
	"Computer Lab 1",
	"Quiet Reading Room",
];

const ACTIVITY = [
	{
		id: 1,
		type: "return",
		student: "Paolo Garcia",
		book: "Physics for Scientists",
		time: "09:14 AM",
	},
	{
		id: 2,
		type: "checkout",
		student: "Maria Santos",
		book: "Calculus: Early Transcendentals",
		time: "09:32 AM",
	},
	{
		id: 3,
		type: "fine",
		student: "Ana Reyes",
		book: "Principles of Economics",
		time: "10:05 AM",
	},
	{
		id: 4,
		type: "hold",
		student: "Carlos Mendoza",
		book: "Noli Me Tangere",
		time: "10:41 AM",
	},
	{
		id: 5,
		type: "checkout",
		student: "Liza Flores",
		book: "Data Structures and Algorithms",
		time: "11:03 AM",
	},
	{
		id: 6,
		type: "return",
		student: "Juan dela Cruz",
		book: "Thermodynamics",
		time: "11:28 AM",
	},
];

const CHECKOUT_DATA = [
	{ hour: "8AM", checkouts: 4, returns: 2 },
	{ hour: "9AM", checkouts: 9, returns: 5 },
	{ hour: "10AM", checkouts: 12, returns: 8 },
	{ hour: "11AM", checkouts: 7, returns: 11 },
	{ hour: "12PM", checkouts: 3, returns: 4 },
	{ hour: "1PM", checkouts: 14, returns: 6 },
	{ hour: "2PM", checkouts: 18, returns: 9 },
	{ hour: "3PM", checkouts: 11, returns: 13 },
	{ hour: "4PM", checkouts: 6, returns: 7 },
	{ hour: "5PM", checkouts: 2, returns: 3 },
];

const ROOM_DATA = [
	{ hour: "8AM", util: 20 },
	{ hour: "9AM", util: 45 },
	{ hour: "10AM", util: 72 },
	{ hour: "11AM", util: 88 },
	{ hour: "12PM", util: 55 },
	{ hour: "1PM", util: 65 },
	{ hour: "2PM", util: 91 },
	{ hour: "3PM", util: 78 },
	{ hour: "4PM", util: 50 },
	{ hour: "5PM", util: 22 },
];

const FINE_PER_DAY = 5;

// ─── Mini Charts ──────────────────────────────────────────────────────────────
function BarChart({ data }: { data: typeof CHECKOUT_DATA }) {
	const maxVal = Math.max(...data.flatMap((d) => [d.checkouts, d.returns]));
	return (
		<div className="flex items-end gap-1 h-36">
			{data.map((d, i) => (
				<div
					key={i}
					className="flex-1 flex flex-col items-center justify-end gap-1"
				>
					<div className="w-full flex gap-0.5 items-end">
						<div
							className="flex-1 bg-blue-500 rounded-t-sm transition-all"
							style={{
								height: `${(d.checkouts / maxVal) * 120}px`,
								minHeight: 2,
							}}
						/>
						<div
							className="flex-1 bg-emerald-500 rounded-t-sm transition-all"
							style={{
								height: `${(d.returns / maxVal) * 120}px`,
								minHeight: 2,
							}}
						/>
					</div>
					<span className="text-[9px] text-muted-foreground">
						{d.hour}
					</span>
				</div>
			))}
		</div>
	);
}

function LineChart({ data }: { data: typeof ROOM_DATA }) {
	const vals = data.map((d) => d.util);
	const max = Math.max(...vals),
		min = Math.min(...vals),
		range = max - min || 1;
	const W = 500,
		H = 110;
	const pts = data.map((d, i) => ({
		x: (i / (data.length - 1)) * W,
		y: H - ((d.util - min) / range) * H,
	}));
	const path = pts
		.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
		.join(" ");
	const area = `${path} L ${pts[pts.length - 1].x} ${H} L 0 ${H} Z`;
	return (
		<div className="h-36">
			<svg viewBox={`0 0 ${W} ${H + 28}`} className="w-full h-full">
				<defs>
					<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1">
						<stop
							offset="0%"
							stopColor="#10b981"
							stopOpacity="0.2"
						/>
						<stop
							offset="100%"
							stopColor="#10b981"
							stopOpacity="0.01"
						/>
					</linearGradient>
				</defs>
				<path d={area} fill="url(#gr)" />
				<path
					d={path}
					fill="none"
					stroke="#10b981"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				{pts.map((p, i) => (
					<circle key={i} cx={p.x} cy={p.y} r="3" fill="#10b981" />
				))}
				{data.map((d, i) => (
					<text
						key={i}
						x={(i / (data.length - 1)) * W}
						y={H + 22}
						textAnchor="middle"
						fontSize="9"
						fill="#94a3b8"
					>
						{d.hour}
					</text>
				))}
			</svg>
		</div>
	);
}

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({
	initials,
	color = "blue",
}: {
	initials: string;
	color?: string;
}) {
	const colors: Record<string, string> = {
		blue: "bg-blue-100 text-blue-700",
		green: "bg-emerald-100 text-emerald-700",
		amber: "bg-amber-100 text-amber-700",
		red: "bg-red-100 text-red-700",
		purple: "bg-purple-100 text-purple-700",
	};
	return (
		<div
			className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${colors[color] ?? colors.blue}`}
		>
			{initials}
		</div>
	);
}

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
	const map: Record<string, string> = {
		pending: "bg-amber-100 text-amber-700 border-amber-200",
		ready: "bg-emerald-100 text-emerald-700 border-emerald-200",
		cancelled: "bg-red-100 text-red-700 border-red-200",
		confirmed: "bg-blue-100 text-blue-700 border-blue-200",
		overdue: "bg-red-100 text-red-700 border-red-200",
		paid: "bg-emerald-100 text-emerald-700 border-emerald-200",
		notified: "bg-amber-100 text-amber-700 border-amber-200",
		return: "bg-emerald-100 text-emerald-700 border-emerald-200",
		checkout: "bg-blue-100 text-blue-700 border-blue-200",
		fine: "bg-red-100 text-red-700 border-red-200",
		hold: "bg-purple-100 text-purple-700 border-purple-200",
		available: "bg-emerald-100 text-emerald-700 border-emerald-200",
		unavailable: "bg-red-100 text-red-700 border-red-200",
	};
	return (
		<span
			className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${map[status] ?? "bg-gray-100 text-gray-600 border-gray-200"}`}
		>
			{status}
		</span>
	);
}

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message }: { message: string }) {
	return (
		<div className="fixed bottom-6 right-6 bg-gray-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg z-50 animate-in slide-in-from-bottom-2">
			{message}
		</div>
	);
}

// ─── Pages ────────────────────────────────────────────────────────────────────
function DashboardPage({ loans }: { loans: Loan[] }) {
	const overdue = loans.filter((l) => l.overdueDays > 0 && !l.returnDate);
	const active = loans.filter((l) => !l.returnDate);
	const pendingFines = loans
		.filter((l) => l.fine > 0 && !l.finePaid)
		.reduce((a, b) => a + b.fine, 0);

	const stats = [
		{
			label: "Active Loans",
			value: active.length,
			sub: "books checked out",
			icon: BookOpen,
			accent: "border-l-blue-500",
			iconBg: "bg-blue-50",
			iconColor: "text-blue-600",
		},
		{
			label: "Overdue Items",
			value: overdue.length,
			sub: "need attention",
			icon: AlertTriangle,
			accent: "border-l-red-500",
			iconBg: "bg-red-50",
			iconColor: "text-red-600",
		},
		{
			label: "Fines Pending",
			value: `₱${pendingFines}`,
			sub: "to be collected",
			icon: DollarSign,
			accent: "border-l-amber-500",
			iconBg: "bg-amber-50",
			iconColor: "text-amber-600",
		},
		{
			label: "Room Utilization",
			value: "78%",
			sub: "14 of 18 rooms",
			icon: Layers,
			accent: "border-l-emerald-500",
			iconBg: "bg-emerald-50",
			iconColor: "text-emerald-600",
		},
		{
			label: "Hold Queue",
			value: "23",
			sub: "books on hold",
			icon: BookMarked,
			accent: "border-l-purple-500",
			iconBg: "bg-purple-50",
			iconColor: "text-purple-600",
		},
	];

	return (
		<div className="space-y-6">
			<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
				{stats.map((s) => {
					const Icon = s.icon;
					return (
						<Card
							key={s.label}
							className={`border border-border border-l-4 ${s.accent} shadow-none`}
						>
							<CardContent className="p-4">
								<div className="flex items-start justify-between gap-2">
									<div>
										<p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
											{s.label}
										</p>
										<p className="text-2xl font-bold text-foreground">
											{s.value}
										</p>
										<p className="text-[11px] text-muted-foreground mt-0.5">
											{s.sub}
										</p>
									</div>
									<div
										className={`p-1.5 rounded-lg ${s.iconBg}`}
									>
										<Icon
											className={`w-4 h-4 ${s.iconColor}`}
										/>
									</div>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<Card className="border border-border shadow-none">
					<CardHeader className="pb-2">
						<div className="flex items-center justify-between">
							<CardTitle className="text-sm font-semibold">
								Daily checkouts & returns
							</CardTitle>
							<div className="flex gap-3 text-[10px] text-muted-foreground">
								<span className="flex items-center gap-1.5">
									<span className="w-2 h-2 bg-blue-500 rounded-sm inline-block" />
									Checkouts
								</span>
								<span className="flex items-center gap-1.5">
									<span className="w-2 h-2 bg-emerald-500 rounded-sm inline-block" />
									Returns
								</span>
							</div>
						</div>
					</CardHeader>
					<CardContent className="pt-0">
						<BarChart data={CHECKOUT_DATA} />
					</CardContent>
				</Card>
				<Card className="border border-border shadow-none">
					<CardHeader className="pb-2">
						<div className="flex items-center justify-between">
							<CardTitle className="text-sm font-semibold">
								Room utilization by hour
							</CardTitle>
							<Badge
								variant="outline"
								className="text-[10px] text-emerald-600 border-emerald-200 bg-emerald-50"
							>
								78% avg today
							</Badge>
						</div>
					</CardHeader>
					<CardContent className="pt-0">
						<LineChart data={ROOM_DATA} />
					</CardContent>
				</Card>
			</div>
			<Card className="border border-border shadow-none">
				<CardHeader className="pb-2">
					<CardTitle className="text-sm font-semibold">
						Recent activity
					</CardTitle>
				</CardHeader>
				<CardContent className="p-0">
					{ACTIVITY.map((a, i) => (
						<div
							key={a.id}
							className={`flex items-center gap-3 px-6 py-3 ${i < ACTIVITY.length - 1 ? "border-b border-border" : ""}`}
						>
							<StatusBadge status={a.type} />
							<div className="flex-1 min-w-0">
								<p className="text-sm font-medium text-foreground truncate">
									{a.student}
								</p>
								<p className="text-xs text-muted-foreground truncate">
									{a.book}
								</p>
							</div>
							<span className="text-xs text-muted-foreground shrink-0">
								{a.time}
							</span>
						</div>
					))}
				</CardContent>
			</Card>
		</div>
	);
}

function StudentsPage({
	students,
	loans,
}: {
	students: Student[];
	loans: Loan[];
}) {
	const [search, setSearch] = useState("");
	const filtered = students.filter(
		(s) =>
			s.name.toLowerCase().includes(search.toLowerCase()) ||
			s.id.toLowerCase().includes(search.toLowerCase()),
	);
	const getLoans = (id: string) =>
		loans.filter((l) => l.studentId === id && !l.returnDate);
	const getOverdue = (id: string) =>
		loans.filter(
			(l) => l.studentId === id && l.overdueDays > 0 && !l.returnDate,
		);

	return (
		<div className="space-y-4">
			<div className="flex items-center gap-3">
				<div className="relative flex-1 max-w-xs">
					<Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
					<Input
						placeholder="Search students..."
						className="pl-8 h-9"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
				<Badge variant="outline" className="text-xs">
					{filtered.length} students
				</Badge>
			</div>
			<Card className="border border-border shadow-none">
				<Table>
					<TableHeader>
						<TableRow className="bg-muted/40">
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Student
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Course
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Active Loans
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Overdue
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Status
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filtered.map((st) => {
							const active = getLoans(st.id).length;
							const overdue = getOverdue(st.id).length;
							return (
								<TableRow
									key={st.id}
									className="hover:bg-muted/30"
								>
									<TableCell>
										<div className="flex items-center gap-2.5">
											<Avatar
												initials={st.avatar}
												color="blue"
											/>
											<div>
												<p className="text-sm font-semibold text-foreground">
													{st.name}
												</p>
												<p className="text-xs text-muted-foreground">
													{st.id} · {st.email}
												</p>
											</div>
										</div>
									</TableCell>
									<TableCell className="text-sm text-muted-foreground">
										{st.course}
									</TableCell>
									<TableCell>
										<span className="text-sm font-semibold">
											{active}
										</span>
									</TableCell>
									<TableCell>
										{overdue > 0 ? (
											<span className="text-sm font-bold text-red-600">
												{overdue}
											</span>
										) : (
											<span className="text-sm text-muted-foreground">
												—
											</span>
										)}
									</TableCell>
									<TableCell>
										{overdue > 0 ? (
											<StatusBadge status="overdue" />
										) : (
											<StatusBadge status="ready" />
										)}
									</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>
			</Card>
		</div>
	);
}

// ─── Books Page ───────────────────────────────────────────────────────────────
const EMPTY_BOOK: Omit<Book, "id" | "addedDate"> = {
	title: "",
	author: "",
	isbn: "",
	category: "",
	copies: 1,
	available: 1,
};

function BooksPage() {
	const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
	const [search, setSearch] = useState("");
	const [categoryFilter, setCategoryFilter] = useState("all");
	const [modal, setModal] = useState<"add" | "edit" | "delete" | null>(null);
	const [selected, setSelected] = useState<Book | null>(null);
	const [form, setForm] =
		useState<Omit<Book, "id" | "addedDate">>(EMPTY_BOOK);
	const [toast, setToast] = useState<string | null>(null);

	const showToast = (msg: string) => {
		setToast(msg);
		setTimeout(() => setToast(null), 3000);
	};

	const filtered = books.filter((b) => {
		const matchSearch =
			b.title.toLowerCase().includes(search.toLowerCase()) ||
			b.author.toLowerCase().includes(search.toLowerCase()) ||
			b.isbn.includes(search);
		const matchCat =
			categoryFilter === "all" || b.category === categoryFilter;
		return matchSearch && matchCat;
	});

	const openAdd = () => {
		setForm(EMPTY_BOOK);
		setModal("add");
	};
	const openEdit = (b: Book) => {
		setSelected(b);
		setForm({
			title: b.title,
			author: b.author,
			isbn: b.isbn,
			category: b.category,
			copies: b.copies,
			available: b.available,
		});
		setModal("edit");
	};
	const openDelete = (b: Book) => {
		setSelected(b);
		setModal("delete");
	};

	const handleAdd = () => {
		if (!form.title || !form.author) return;
		const newBook: Book = {
			...form,
			id: `B${String(books.length + 1).padStart(3, "0")}`,
			addedDate: new Date().toISOString().slice(0, 10),
		};
		setBooks([...books, newBook]);
		setModal(null);
		showToast(`"${form.title}" added to the catalog`);
	};
	const handleEdit = () => {
		if (!selected || !form.title || !form.author) return;
		setBooks(
			books.map((b) => (b.id === selected.id ? { ...b, ...form } : b)),
		);
		setModal(null);
		showToast(`"${form.title}" updated successfully`);
	};
	const handleDelete = () => {
		if (!selected) return;
		setBooks(books.filter((b) => b.id !== selected.id));
		setModal(null);
		showToast(`"${selected.title}" removed from catalog`);
	};

	const categories = [...new Set(books.map((b) => b.category))];

	return (
		<div className="space-y-4">
			{/* Summary cards */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
				{[
					{
						label: "Total Titles",
						value: books.length,
						icon: Library,
						color: "border-l-blue-500 text-blue-600 bg-blue-50",
					},
					{
						label: "Total Copies",
						value: books.reduce((a, b) => a + b.copies, 0),
						icon: BookOpen,
						color: "border-l-purple-500 text-purple-600 bg-purple-50",
					},
					{
						label: "Available Now",
						value: books.reduce((a, b) => a + b.available, 0),
						icon: CheckCircle2,
						color: "border-l-emerald-500 text-emerald-600 bg-emerald-50",
					},
					{
						label: "Checked Out",
						value: books.reduce(
							(a, b) => a + (b.copies - b.available),
							0,
						),
						icon: BookMarked,
						color: "border-l-amber-500 text-amber-600 bg-amber-50",
					},
				].map((s) => {
					const Icon = s.icon;
					const [border, textColor, bgColor] = s.color.split(" ");
					return (
						<Card
							key={s.label}
							className={`border border-border border-l-4 ${border} shadow-none`}
						>
							<CardContent className="p-4">
								<div className="flex items-start justify-between gap-2">
									<div>
										<p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
											{s.label}
										</p>
										<p className="text-2xl font-bold text-foreground">
											{s.value}
										</p>
									</div>
									<div
										className={`p-1.5 rounded-lg ${bgColor}`}
									>
										<Icon
											className={`w-4 h-4 ${textColor}`}
										/>
									</div>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>

			{/* Toolbar */}
			<div className="flex items-center gap-3 flex-wrap">
				<div className="relative flex-1 max-w-xs">
					<Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
					<Input
						placeholder="Search title, author, ISBN..."
						className="pl-8 h-9"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
				<Select
					value={categoryFilter}
					onValueChange={setCategoryFilter}
				>
					<SelectTrigger className="h-9 w-44">
						<SelectValue placeholder="All categories" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All categories</SelectItem>
						{categories.map((c) => (
							<SelectItem key={c} value={c}>
								{c}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
				<Badge variant="outline" className="text-xs">
					{filtered.length} books
				</Badge>
				<div className="ml-auto">
					<Button
						size="sm"
						className="h-9 bg-gray-900 hover:bg-gray-800 text-white gap-1.5"
						onClick={openAdd}
					>
						<Plus className="w-4 h-4" /> Add Book
					</Button>
				</div>
			</div>

			{/* Table */}
			<Card className="border border-border shadow-none">
				<Table>
					<TableHeader>
						<TableRow className="bg-muted/40">
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Title & Author
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								ISBN
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Category
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Copies
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Available
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Status
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Actions
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filtered.map((book) => (
							<TableRow
								key={book.id}
								className="hover:bg-muted/30"
							>
								<TableCell>
									<div className="flex items-center gap-2.5">
										<div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
											<BookOpen className="w-4 h-4 text-gray-500" />
										</div>
										<div>
											<p className="text-sm font-semibold text-foreground max-w-[200px] truncate">
												{book.title}
											</p>
											<p className="text-xs text-muted-foreground">
												{book.author}
											</p>
										</div>
									</div>
								</TableCell>
								<TableCell className="text-xs text-muted-foreground font-mono">
									{book.isbn}
								</TableCell>
								<TableCell>
									<span className="text-xs bg-muted px-2 py-0.5 rounded-full font-medium">
										{book.category}
									</span>
								</TableCell>
								<TableCell className="text-sm font-semibold">
									{book.copies}
								</TableCell>
								<TableCell>
									<span
										className={`text-sm font-bold ${book.available === 0 ? "text-red-600" : "text-emerald-600"}`}
									>
										{book.available}
									</span>
								</TableCell>
								<TableCell>
									<StatusBadge
										status={
											book.available > 0
												? "available"
												: "unavailable"
										}
									/>
								</TableCell>
								<TableCell>
									<div className="flex gap-1.5">
										<Button
											size="sm"
											variant="outline"
											className="h-7 w-7 p-0 border-blue-200 text-blue-700 hover:bg-blue-50"
											onClick={() => openEdit(book)}
										>
											<Pencil className="w-3.5 h-3.5" />
										</Button>
										<Button
											size="sm"
											variant="outline"
											className="h-7 w-7 p-0 border-red-200 text-red-600 hover:bg-red-50"
											onClick={() => openDelete(book)}
										>
											<Trash2 className="w-3.5 h-3.5" />
										</Button>
									</div>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Card>

			{/* Add / Edit Modal */}
			<Dialog
				open={modal === "add" || modal === "edit"}
				onOpenChange={(o) => !o && setModal(null)}
			>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<BookPlus className="w-5 h-5 text-gray-700" />
							{modal === "add" ? "Add New Book" : "Edit Book"}
						</DialogTitle>
					</DialogHeader>
					<div className="space-y-4">
						<div className="grid grid-cols-1 gap-3">
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
									<BookOpen className="w-3 h-3" />
									Title *
								</Label>
								<Input
									value={form.title}
									onChange={(e) =>
										setForm({
											...form,
											title: e.target.value,
										})
									}
									placeholder="Book title"
									className="h-9"
								/>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
									<User className="w-3 h-3" />
									Author *
								</Label>
								<Input
									value={form.author}
									onChange={(e) =>
										setForm({
											...form,
											author: e.target.value,
										})
									}
									placeholder="Author name(s)"
									className="h-9"
								/>
							</div>
							<div className="grid grid-cols-2 gap-3">
								<div className="space-y-1.5">
									<Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
										<Hash className="w-3 h-3" />
										ISBN
									</Label>
									<Input
										value={form.isbn}
										onChange={(e) =>
											setForm({
												...form,
												isbn: e.target.value,
											})
										}
										placeholder="978-..."
										className="h-9 font-mono text-sm"
									/>
								</div>
								<div className="space-y-1.5">
									<Label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
										<Tag className="w-3 h-3" />
										Category
									</Label>
									<Select
										value={form.category}
										onValueChange={(v) =>
											setForm({ ...form, category: v })
										}
									>
										<SelectTrigger className="h-9">
											<SelectValue placeholder="Select..." />
										</SelectTrigger>
										<SelectContent>
											{BOOK_CATEGORIES.map((c) => (
												<SelectItem key={c} value={c}>
													{c}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
							</div>
							<div className="grid grid-cols-2 gap-3">
								<div className="space-y-1.5">
									<Label className="text-xs font-semibold text-muted-foreground">
										Total Copies
									</Label>
									<Input
										type="number"
										min={1}
										value={form.copies}
										onChange={(e) =>
											setForm({
												...form,
												copies:
													parseInt(e.target.value) ||
													1,
											})
										}
										className="h-9"
									/>
								</div>
								<div className="space-y-1.5">
									<Label className="text-xs font-semibold text-muted-foreground">
										Available Copies
									</Label>
									<Input
										type="number"
										min={0}
										max={form.copies}
										value={form.available}
										onChange={(e) =>
											setForm({
												...form,
												available:
													parseInt(e.target.value) ||
													0,
											})
										}
										className="h-9"
									/>
								</div>
							</div>
						</div>
					</div>
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setModal(null)}
						>
							Cancel
						</Button>
						<Button
							className="bg-gray-900 hover:bg-gray-800 text-white"
							onClick={modal === "add" ? handleAdd : handleEdit}
						>
							{modal === "add" ? "Add Book" : "Save Changes"}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Delete Modal */}
			<Dialog
				open={modal === "delete"}
				onOpenChange={(o) => !o && setModal(null)}
			>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<Trash2 className="w-5 h-5 text-red-500" /> Remove
							Book
						</DialogTitle>
					</DialogHeader>
					{selected && (
						<div className="space-y-3">
							<div className="rounded-lg bg-red-50 border border-red-200 p-3">
								<p className="text-sm font-semibold text-red-800">
									{selected.title}
								</p>
								<p className="text-xs text-red-600 mt-0.5">
									{selected.author} · {selected.copies} copies
								</p>
							</div>
							<p className="text-sm text-muted-foreground">
								This will permanently remove the book from the
								catalog. This action cannot be undone.
							</p>
						</div>
					)}
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setModal(null)}
						>
							Cancel
						</Button>
						<Button
							className="bg-red-600 hover:bg-red-700 text-white"
							onClick={handleDelete}
						>
							<Trash2 className="w-4 h-4 mr-2" /> Remove Book
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{toast && <Toast message={toast} />}
		</div>
	);
}

// ─── Reservations Page ────────────────────────────────────────────────────────
function ReservationsPage({ students }: { students: Student[] }) {
	const [bookReservations, setBookReservations] =
		useState<Reservation[]>(INITIAL_RESERVATIONS);
	const [roomReservations, setRoomReservations] = useState<RoomReservation[]>(
		INITIAL_ROOM_RESERVATIONS,
	);
	const [tab, setTab] = useState<"books" | "rooms">("books");
	const [toast, setToast] = useState<string | null>(null);

	// Room reservation edit state
	const [editModal, setEditModal] = useState(false);
	const [cancelModal, setCancelModal] = useState(false);
	const [selectedRoom, setSelectedRoom] = useState<RoomReservation | null>(
		null,
	);
	const [editForm, setEditForm] = useState({
		date: "",
		startTime: "",
		endTime: "",
		room: "",
		purpose: "",
	});

	const showToast = (msg: string) => {
		setToast(msg);
		setTimeout(() => setToast(null), 3000);
	};
	const getStudent = (id: string) => students.find((s) => s.id === id);

	const openRoomEdit = (r: RoomReservation) => {
		setSelectedRoom(r);
		setEditForm({
			date: r.date,
			startTime: r.startTime,
			endTime: r.endTime,
			room: r.room,
			purpose: r.purpose,
		});
		setEditModal(true);
	};
	const openRoomCancel = (r: RoomReservation) => {
		setSelectedRoom(r);
		setCancelModal(true);
	};

	const handleRoomEdit = () => {
		if (!selectedRoom) return;
		setRoomReservations(
			roomReservations.map((r) =>
				r.id === selectedRoom.id ? { ...r, ...editForm } : r,
			),
		);
		setEditModal(false);
		showToast("Room reservation updated successfully");
	};
	const handleRoomCancel = () => {
		if (!selectedRoom) return;
		setRoomReservations(
			roomReservations.map((r) =>
				r.id === selectedRoom.id ? { ...r, status: "cancelled" } : r,
			),
		);
		setCancelModal(false);
		showToast(
			`Room reservation for ${getStudent(selectedRoom.studentId)?.name} cancelled`,
		);
	};
	const handleBookCancel = (id: string) => {
		setBookReservations(
			bookReservations.map((r) =>
				r.id === id ? { ...r, status: "cancelled" } : r,
			),
		);
		showToast("Book reservation cancelled");
	};
	const handleBookReady = (id: string) => {
		setBookReservations(
			bookReservations.map((r) =>
				r.id === id ? { ...r, status: "ready" } : r,
			),
		);
		showToast("Book marked as ready for pickup");
	};

	return (
		<div className="space-y-4">
			{/* Tab switcher */}
			<div className="flex items-center gap-1 bg-muted p-1 rounded-lg w-fit">
				<button
					onClick={() => setTab("books")}
					className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${tab === "books" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
				>
					📚 Book Reservations
				</button>
				<button
					onClick={() => setTab("rooms")}
					className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${tab === "rooms" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
				>
					🚪 Room Reservations
				</button>
			</div>

			{tab === "books" && (
				<>
					<div className="flex items-center gap-3">
						<Badge
							variant="outline"
							className="text-xs text-amber-600 border-amber-200 bg-amber-50"
						>
							{
								bookReservations.filter(
									(r) => r.status === "pending",
								).length
							}{" "}
							pending
						</Badge>
						<Badge
							variant="outline"
							className="text-xs text-emerald-600 border-emerald-200 bg-emerald-50"
						>
							{
								bookReservations.filter(
									(r) => r.status === "ready",
								).length
							}{" "}
							ready for pickup
						</Badge>
					</div>
					<Card className="border border-border shadow-none">
						<Table>
							<TableHeader>
								<TableRow className="bg-muted/40">
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Student
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Book
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Request Date
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Pickup By
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Status
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Actions
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{bookReservations.map((r) => {
									const st = getStudent(r.studentId);
									return (
										<TableRow
											key={r.id}
											className="hover:bg-muted/30"
										>
											<TableCell>
												<div className="flex items-center gap-2.5">
													<Avatar
														initials={
															st?.avatar ?? "??"
														}
														color="purple"
													/>
													<div>
														<p className="text-sm font-semibold text-foreground">
															{st?.name}
														</p>
														<p className="text-xs text-muted-foreground">
															{st?.id}
														</p>
													</div>
												</div>
											</TableCell>
											<TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
												{r.book}
											</TableCell>
											<TableCell className="text-sm text-muted-foreground">
												{r.requestDate}
											</TableCell>
											<TableCell className="text-sm font-medium">
												{r.pickup}
											</TableCell>
											<TableCell>
												<StatusBadge
													status={r.status}
												/>
											</TableCell>
											<TableCell>
												<div className="flex gap-1.5">
													{r.status === "pending" && (
														<Button
															size="sm"
															variant="outline"
															className="h-7 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
															onClick={() =>
																handleBookReady(
																	r.id,
																)
															}
														>
															Mark Ready
														</Button>
													)}
													{r.status !==
														"cancelled" && (
														<Button
															size="sm"
															variant="outline"
															className="h-7 text-xs border-red-200 text-red-600 hover:bg-red-50"
															onClick={() =>
																handleBookCancel(
																	r.id,
																)
															}
														>
															<X className="w-3 h-3 mr-1" />
															Cancel
														</Button>
													)}
												</div>
											</TableCell>
										</TableRow>
									);
								})}
							</TableBody>
						</Table>
					</Card>
				</>
			)}

			{tab === "rooms" && (
				<>
					<div className="flex items-center gap-3">
						<Badge
							variant="outline"
							className="text-xs text-blue-600 border-blue-200 bg-blue-50"
						>
							{
								roomReservations.filter(
									(r) => r.status === "confirmed",
								).length
							}{" "}
							confirmed
						</Badge>
						<Badge
							variant="outline"
							className="text-xs text-amber-600 border-amber-200 bg-amber-50"
						>
							{
								roomReservations.filter(
									(r) => r.status === "pending",
								).length
							}{" "}
							pending
						</Badge>
						<Badge
							variant="outline"
							className="text-xs text-red-600 border-red-200 bg-red-50"
						>
							{
								roomReservations.filter(
									(r) => r.status === "cancelled",
								).length
							}{" "}
							cancelled
						</Badge>
					</div>
					<Card className="border border-border shadow-none">
						<Table>
							<TableHeader>
								<TableRow className="bg-muted/40">
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Student
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Room
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Date
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Time
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Purpose
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Status
									</TableHead>
									<TableHead className="text-xs font-semibold uppercase tracking-wide">
										Actions
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{roomReservations.map((r) => {
									const st = getStudent(r.studentId);
									return (
										<TableRow
											key={r.id}
											className="hover:bg-muted/30"
										>
											<TableCell>
												<div className="flex items-center gap-2.5">
													<Avatar
														initials={
															st?.avatar ?? "??"
														}
														color="green"
													/>
													<div>
														<p className="text-sm font-semibold text-foreground">
															{st?.name}
														</p>
														<p className="text-xs text-muted-foreground">
															{st?.id}
														</p>
													</div>
												</div>
											</TableCell>
											<TableCell>
												<div className="flex items-center gap-1.5">
													<Layers className="w-3.5 h-3.5 text-muted-foreground" />
													<span className="text-sm font-medium">
														{r.room}
													</span>
												</div>
											</TableCell>
											<TableCell className="text-sm text-muted-foreground">
												{r.date}
											</TableCell>
											<TableCell className="text-sm font-medium">
												{r.startTime} – {r.endTime}
											</TableCell>
											<TableCell className="text-xs text-muted-foreground max-w-[150px] truncate">
												{r.purpose}
											</TableCell>
											<TableCell>
												<StatusBadge
													status={r.status}
												/>
											</TableCell>
											<TableCell>
												<div className="flex gap-1.5">
													{r.status !==
														"cancelled" && (
														<>
															<Button
																size="sm"
																variant="outline"
																className="h-7 w-7 p-0 border-blue-200 text-blue-700 hover:bg-blue-50"
																onClick={() =>
																	openRoomEdit(
																		r,
																	)
																}
															>
																<Pencil className="w-3.5 h-3.5" />
															</Button>
															<Button
																size="sm"
																variant="outline"
																className="h-7 text-xs border-red-200 text-red-600 hover:bg-red-50"
																onClick={() =>
																	openRoomCancel(
																		r,
																	)
																}
															>
																<X className="w-3 h-3 mr-1" />
																Cancel
															</Button>
														</>
													)}
												</div>
											</TableCell>
										</TableRow>
									);
								})}
							</TableBody>
						</Table>
					</Card>
				</>
			)}

			{/* Edit Room Reservation Modal */}
			<Dialog
				open={editModal}
				onOpenChange={(o) => !o && setEditModal(false)}
			>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<Pencil className="w-4 h-4 text-blue-600" /> Edit
							Room Reservation
						</DialogTitle>
					</DialogHeader>
					{selectedRoom && (
						<div className="space-y-4">
							<div className="rounded-lg bg-blue-50 border border-blue-200 p-3">
								<p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-0.5">
									Student
								</p>
								<p className="text-sm font-semibold text-foreground">
									{getStudent(selectedRoom.studentId)?.name}
								</p>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Room
								</Label>
								<Select
									value={editForm.room}
									onValueChange={(v) =>
										setEditForm({ ...editForm, room: v })
									}
								>
									<SelectTrigger className="h-9">
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										{ROOMS.map((rm) => (
											<SelectItem key={rm} value={rm}>
												{rm}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Date
								</Label>
								<Input
									type="date"
									value={editForm.date}
									onChange={(e) =>
										setEditForm({
											...editForm,
											date: e.target.value,
										})
									}
									className="h-9"
								/>
							</div>
							<div className="grid grid-cols-2 gap-3">
								<div className="space-y-1.5">
									<Label className="text-xs font-semibold text-muted-foreground">
										Start Time
									</Label>
									<Input
										type="time"
										value={editForm.startTime}
										onChange={(e) =>
											setEditForm({
												...editForm,
												startTime: e.target.value,
											})
										}
										className="h-9"
									/>
								</div>
								<div className="space-y-1.5">
									<Label className="text-xs font-semibold text-muted-foreground">
										End Time
									</Label>
									<Input
										type="time"
										value={editForm.endTime}
										onChange={(e) =>
											setEditForm({
												...editForm,
												endTime: e.target.value,
											})
										}
										className="h-9"
									/>
								</div>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Purpose
								</Label>
								<Textarea
									value={editForm.purpose}
									onChange={(e) =>
										setEditForm({
											...editForm,
											purpose: e.target.value,
										})
									}
									rows={2}
									className="resize-none text-sm"
								/>
							</div>
						</div>
					)}
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setEditModal(false)}
						>
							Cancel
						</Button>
						<Button
							className="bg-blue-600 hover:bg-blue-700 text-white"
							onClick={handleRoomEdit}
						>
							Save Changes
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Cancel Room Reservation Modal */}
			<Dialog
				open={cancelModal}
				onOpenChange={(o) => !o && setCancelModal(false)}
			>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							<X className="w-5 h-5 text-red-500" /> Cancel Room
							Reservation
						</DialogTitle>
					</DialogHeader>
					{selectedRoom && (
						<div className="space-y-3">
							<div className="rounded-lg bg-red-50 border border-red-200 p-3">
								<p className="text-sm font-semibold text-red-800">
									{selectedRoom.room}
								</p>
								<p className="text-xs text-red-600 mt-0.5">
									{getStudent(selectedRoom.studentId)?.name} ·{" "}
									{selectedRoom.date} ·{" "}
									{selectedRoom.startTime}–
									{selectedRoom.endTime}
								</p>
								<p className="text-xs text-red-500 mt-0.5">
									{selectedRoom.purpose}
								</p>
							</div>
							<p className="text-sm text-muted-foreground">
								This will cancel the room reservation. The
								student will need to create a new reservation.
							</p>
						</div>
					)}
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setCancelModal(false)}
						>
							Keep Reservation
						</Button>
						<Button
							className="bg-red-600 hover:bg-red-700 text-white"
							onClick={handleRoomCancel}
						>
							<X className="w-4 h-4 mr-2" /> Yes, Cancel
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{toast && <Toast message={toast} />}
		</div>
	);
}

function FinesPage({
	loans,
	setLoans,
	students,
}: {
	loans: Loan[];
	setLoans: (l: Loan[]) => void;
	students: Student[];
}) {
	const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
	const [fineModal, setFineModal] = useState(false);
	const [notifyModal, setNotifyModal] = useState(false);
	const [fineAmount, setFineAmount] = useState("");
	const [fineNote, setFineNote] = useState("");
	const [notifyMsg, setNotifyMsg] = useState("");
	const [toast, setToast] = useState<string | null>(null);

	const showToast = (msg: string) => {
		setToast(msg);
		setTimeout(() => setToast(null), 3000);
	};
	const getStudent = (id: string) => students.find((s) => s.id === id);
	const overdueLoans = loans.filter(
		(l) => l.overdueDays > 0 && !l.returnDate,
	);

	const openFine = (loan: Loan) => {
		setSelectedLoan(loan);
		setFineAmount(String(loan.overdueDays * FINE_PER_DAY));
		setFineNote(
			`Overdue ${loan.overdueDays} day(s). Rate: ₱${FINE_PER_DAY}/day.`,
		);
		setFineModal(true);
	};
	const openNotify = (loan: Loan) => {
		setSelectedLoan(loan);
		const st = getStudent(loan.studentId);
		setNotifyMsg(
			`Dear ${st?.name},\n\nThis is a reminder that "${loan.book}" was due on ${loan.dueDate} and is now ${loan.overdueDays} day(s) overdue.\n\nAccrued fine: ₱${loan.fine}.\n\nPlease return the book at the earliest convenience.\n\nLibrary Administration`,
		);
		setNotifyModal(true);
	};
	const applyFine = () => {
		const amt = parseFloat(fineAmount);
		if (!amt || isNaN(amt)) return;
		setLoans(
			loans.map((l) =>
				l.id === selectedLoan?.id ? { ...l, fine: amt } : l,
			),
		);
		setFineModal(false);
		showToast(
			`Fine of ₱${amt} applied to ${getStudent(selectedLoan!.studentId)?.name}`,
		);
	};
	const sendNotify = () => {
		setLoans(
			loans.map((l) =>
				l.id === selectedLoan?.id ? { ...l, notified: true } : l,
			),
		);
		setNotifyModal(false);
		showToast(
			`Notification sent to ${getStudent(selectedLoan!.studentId)?.name}`,
		);
	};
	const markPaid = (id: string) => {
		setLoans(
			loans.map((l) => (l.id === id ? { ...l, finePaid: true } : l)),
		);
		showToast("Fine marked as paid");
	};

	const totalFines = overdueLoans.reduce((a, b) => a + b.fine, 0);
	const collected = loans
		.filter((l) => l.finePaid)
		.reduce((a, b) => a + b.fine, 0);

	return (
		<div className="space-y-4">
			<div className="grid grid-cols-3 gap-3">
				{[
					{
						label: "Total Outstanding",
						value: `₱${totalFines}`,
						color: "border-l-red-500",
					},
					{
						label: "Collected Today",
						value: `₱${collected}`,
						color: "border-l-emerald-500",
					},
					{
						label: "Overdue Borrowers",
						value: overdueLoans.length,
						color: "border-l-amber-500",
					},
				].map((c) => (
					<Card
						key={c.label}
						className={`border border-border border-l-4 ${c.color} shadow-none`}
					>
						<CardContent className="p-4">
							<p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
								{c.label}
							</p>
							<p className="text-2xl font-bold text-foreground">
								{c.value}
							</p>
						</CardContent>
					</Card>
				))}
			</div>
			<Card className="border border-border shadow-none">
				<CardHeader className="pb-2">
					<CardTitle className="text-sm font-semibold">
						Overdue loans
					</CardTitle>
				</CardHeader>
				<Table>
					<TableHeader>
						<TableRow className="bg-muted/40">
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Student
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Book
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Due Date
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Overdue
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Fine
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Status
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Actions
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{overdueLoans.map((loan) => {
							const st = getStudent(loan.studentId);
							return (
								<TableRow
									key={loan.id}
									className="hover:bg-muted/30"
								>
									<TableCell>
										<div className="flex items-center gap-2.5">
											<Avatar
												initials={st?.avatar ?? "??"}
												color="red"
											/>
											<div>
												<p className="text-sm font-semibold text-foreground">
													{st?.name}
												</p>
												<p className="text-xs text-muted-foreground">
													{st?.id}
												</p>
											</div>
										</div>
									</TableCell>
									<TableCell className="text-sm text-muted-foreground max-w-[160px] truncate">
										{loan.book}
									</TableCell>
									<TableCell className="text-sm text-red-600 font-medium">
										{loan.dueDate}
									</TableCell>
									<TableCell>
										<span className="text-sm font-bold text-red-600">
											{loan.overdueDays}d
										</span>
									</TableCell>
									<TableCell>
										<span className="text-sm font-bold text-amber-600">
											₱{loan.fine}
										</span>
									</TableCell>
									<TableCell>
										<div className="flex flex-col gap-1">
											{loan.finePaid ? (
												<StatusBadge status="paid" />
											) : (
												<StatusBadge status="overdue" />
											)}
											{loan.notified && (
												<StatusBadge status="notified" />
											)}
										</div>
									</TableCell>
									<TableCell>
										<div className="flex gap-1.5 flex-wrap">
											{!loan.finePaid && (
												<Button
													size="sm"
													variant="outline"
													className="h-7 text-xs border-amber-200 text-amber-700 hover:bg-amber-50"
													onClick={() =>
														openFine(loan)
													}
												>
													Place Fine
												</Button>
											)}
											{loan.fine > 0 &&
												!loan.finePaid && (
													<Button
														size="sm"
														variant="outline"
														className="h-7 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
														onClick={() =>
															markPaid(loan.id)
														}
													>
														Mark Paid
													</Button>
												)}
											{!loan.notified && (
												<Button
													size="sm"
													variant="outline"
													className="h-7 text-xs border-blue-200 text-blue-700 hover:bg-blue-50"
													onClick={() =>
														openNotify(loan)
													}
												>
													Notify
												</Button>
											)}
										</div>
									</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>
			</Card>
			<Dialog open={fineModal} onOpenChange={setFineModal}>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>Place Fine</DialogTitle>
					</DialogHeader>
					{selectedLoan && (
						<div className="space-y-4">
							<div className="rounded-lg bg-red-50 border border-red-200 p-3">
								<p className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-1">
									Overdue Book
								</p>
								<p className="text-sm font-semibold text-foreground">
									{selectedLoan.book}
								</p>
								<p className="text-xs text-muted-foreground mt-0.5">
									Due: {selectedLoan.dueDate} ·{" "}
									{selectedLoan.overdueDays} days overdue
								</p>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Student
								</Label>
								<p className="text-sm font-medium">
									{getStudent(selectedLoan.studentId)?.name}
								</p>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Fine Amount (₱)
								</Label>
								<Input
									type="number"
									value={fineAmount}
									onChange={(e) =>
										setFineAmount(e.target.value)
									}
									className="h-9"
								/>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Note
								</Label>
								<Textarea
									value={fineNote}
									onChange={(e) =>
										setFineNote(e.target.value)
									}
									rows={2}
									className="resize-none text-sm"
								/>
							</div>
						</div>
					)}
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setFineModal(false)}
						>
							Cancel
						</Button>
						<Button
							className="bg-amber-500 hover:bg-amber-600 text-white"
							onClick={applyFine}
						>
							Apply Fine
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<Dialog open={notifyModal} onOpenChange={setNotifyModal}>
				<DialogContent className="sm:max-w-lg">
					<DialogHeader>
						<DialogTitle>Notify Student</DialogTitle>
					</DialogHeader>
					{selectedLoan && (
						<div className="space-y-4">
							<div className="text-xs text-muted-foreground">
								Sending to:{" "}
								<span className="font-medium text-foreground">
									{getStudent(selectedLoan.studentId)?.email}
								</span>
							</div>
							<div className="space-y-1.5">
								<Label className="text-xs font-semibold text-muted-foreground">
									Message
								</Label>
								<Textarea
									value={notifyMsg}
									onChange={(e) =>
										setNotifyMsg(e.target.value)
									}
									rows={8}
									className="resize-none text-sm leading-relaxed"
								/>
							</div>
						</div>
					)}
					<DialogFooter className="gap-2">
						<Button
							variant="outline"
							onClick={() => setNotifyModal(false)}
						>
							Cancel
						</Button>
						<Button
							className="bg-blue-600 hover:bg-blue-700 text-white"
							onClick={sendNotify}
						>
							Send Notification
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			{toast && <Toast message={toast} />}
		</div>
	);
}

function ReportsPage() {
	const totalCheckouts = CHECKOUT_DATA.reduce((a, b) => a + b.checkouts, 0);
	const totalReturns = CHECKOUT_DATA.reduce((a, b) => a + b.returns, 0);
	const peakHour = CHECKOUT_DATA.reduce((a, b) =>
		a.checkouts > b.checkouts ? a : b,
	);
	const peakRoom = ROOM_DATA.reduce((a, b) => (a.util > b.util ? a : b));

	return (
		<div className="space-y-6">
			<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
				{[
					{
						label: "Total Checkouts",
						value: totalCheckouts,
						icon: TrendingUp,
						color: "text-blue-600 bg-blue-50",
					},
					{
						label: "Total Returns",
						value: totalReturns,
						icon: CheckCircle2,
						color: "text-emerald-600 bg-emerald-50",
					},
					{
						label: "Peak Hour",
						value: peakHour.hour,
						icon: Clock,
						color: "text-amber-600 bg-amber-50",
					},
					{
						label: "Peak Room Util",
						value: `${peakRoom.util}%`,
						icon: BarChart3,
						color: "text-purple-600 bg-purple-50",
					},
				].map((s) => {
					const Icon = s.icon;
					return (
						<Card
							key={s.label}
							className="border border-border shadow-none"
						>
							<CardContent className="p-4 flex items-center gap-3">
								<div
									className={`p-2 rounded-lg ${s.color.split(" ")[1]}`}
								>
									<Icon
										className={`w-4 h-4 ${s.color.split(" ")[0]}`}
									/>
								</div>
								<div>
									<p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
										{s.label}
									</p>
									<p className="text-xl font-bold text-foreground">
										{s.value}
									</p>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<Card className="border border-border shadow-none">
					<CardHeader className="pb-2">
						<CardTitle className="text-sm font-semibold">
							Checkout vs return trend
						</CardTitle>
					</CardHeader>
					<CardContent className="pt-0">
						<BarChart data={CHECKOUT_DATA} />
					</CardContent>
				</Card>
				<Card className="border border-border shadow-none">
					<CardHeader className="pb-2">
						<CardTitle className="text-sm font-semibold">
							Room utilization trend
						</CardTitle>
					</CardHeader>
					<CardContent className="pt-0">
						<LineChart data={ROOM_DATA} />
					</CardContent>
				</Card>
			</div>
			<Card className="border border-border shadow-none">
				<CardHeader className="pb-2">
					<CardTitle className="text-sm font-semibold">
						Hourly breakdown
					</CardTitle>
				</CardHeader>
				<Table>
					<TableHeader>
						<TableRow className="bg-muted/40">
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Hour
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Checkouts
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Returns
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Room Utilization
							</TableHead>
							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Net
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{CHECKOUT_DATA.map((d, i) => (
							<TableRow
								key={d.hour}
								className="hover:bg-muted/30"
							>
								<TableCell className="text-sm font-semibold">
									{d.hour}
								</TableCell>
								<TableCell>
									<span className="text-sm text-blue-600 font-medium">
										{d.checkouts}
									</span>
								</TableCell>
								<TableCell>
									<span className="text-sm text-emerald-600 font-medium">
										{d.returns}
									</span>
								</TableCell>
								<TableCell>
									<div className="flex items-center gap-2">
										<div className="flex-1 max-w-[80px] h-1.5 rounded-full bg-muted overflow-hidden">
											<div
												className="h-full bg-emerald-500 rounded-full"
												style={{
													width: `${ROOM_DATA[i].util}%`,
												}}
											/>
										</div>
										<span className="text-xs font-medium text-muted-foreground">
											{ROOM_DATA[i].util}%
										</span>
									</div>
								</TableCell>
								<TableCell>
									<span
										className={`text-sm font-semibold ${d.checkouts - d.returns >= 0 ? "text-blue-600" : "text-emerald-600"}`}
									>
										{d.checkouts - d.returns >= 0
											? "+"
											: ""}
										{d.checkouts - d.returns}
									</span>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</Card>
		</div>
	);
}

// ─── Page Meta ────────────────────────────────────────────────────────────────
const PAGE_META: Record<NavPage, { title: string; desc: string }> = {
	dashboard: {
		title: "Dashboard",
		desc: "Overview of library activity today",
	},
	students: { title: "Students", desc: "Manage student borrowing records" },
	reservations: {
		title: "Reservations",
		desc: "Book holds, room bookings & pickup queue",
	},
	fines: { title: "Fine Management", desc: "Overdue items and penalty fees" },
	reports: {
		title: "Usage Reports",
		desc: "Checkout trends and room utilization",
	},
	books: {
		title: "Book Catalog",
		desc: "Manage the library's book inventory",
	},
};

import Cookie from "js-cookie";

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function LibrarianDashboard() {
	const [page, setPage] = useState<NavPage>("dashboard");
	const [loans, setLoans] = useState<Loan[]>(INITIAL_LOANS);
	const [logoutModal, setLogoutModal] = useState(false);

	const overdueCount = loans.filter(
		(l) => l.overdueDays > 0 && !l.returnDate && !l.finePaid,
	).length;

	const handleLogout = () => {
		Cookie.remove("name");
		Cookie.remove("token");
		Cookie.remove("userId");
		window.location.href = "/";
	};

	const navItems: {
		key: NavPage;
		label: string;
		icon: React.ElementType;
		badge?: number;
	}[] = [
		{ key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
		{ key: "students", label: "Students", icon: Users },
		{ key: "books", label: "Book Catalog", icon: BookPlus },
		{
			key: "reservations",
			label: "Reservations",
			icon: Calendar,
			badge: INITIAL_RESERVATIONS.filter((r) => r.status === "pending")
				.length,
		},
		{
			key: "fines",
			label: "Fine Management",
			icon: AlertTriangle,
			badge: overdueCount,
		},
		{ key: "reports", label: "Usage Reports", icon: BarChart3 },
	];

	const meta = PAGE_META[page];
	const nameOfLibrarian = Cookie.get("name");

	return (
		<TooltipProvider>
			<SidebarProvider>
				<Sidebar collapsible="icon">
					<SidebarHeader>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton
									size="lg"
									className="data-[state=open]:bg-sidebar-accent"
								>
									<div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-gray-900 text-white text-base">
										📖
									</div>
									<div className="flex flex-col gap-0.5 leading-none">
										<span className="font-bold text-sm tracking-tight">
											Librarian Dashboard
										</span>
										<span className="text-[10px] text-muted-foreground">
											Academic System
										</span>
									</div>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarHeader>

					<SidebarSeparator />

					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Navigation</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{navItems.map((item) => {
										const Icon = item.icon;
										return (
											<SidebarMenuItem key={item.key}>
												<SidebarMenuButton
													isActive={page === item.key}
													tooltip={item.label}
													onClick={() =>
														setPage(item.key)
													}
													className="cursor-pointer"
												>
													<Icon className="w-4 h-4" />
													<span>{item.label}</span>
												</SidebarMenuButton>
												{item.badge ? (
													<SidebarMenuBadge>
														{item.badge}
													</SidebarMenuBadge>
												) : null}
											</SidebarMenuItem>
										);
									})}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>

					<SidebarSeparator />

					<SidebarFooter>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton size="lg">
									<div className="flex aspect-square size-8 items-center justify-center rounded-full bg-gray-900 text-white text-xs font-bold">
										LB
									</div>
									<div className="flex flex-col gap-0.5 leading-none">
										<span className="text-sm font-semibold">
											{nameOfLibrarian}
										</span>
										<span className="text-[10px] text-muted-foreground">
											Librarian ·{" "}
											{new Date()
												.toISOString()
												.slice(0, 10)}
										</span>
									</div>
								</SidebarMenuButton>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<SidebarMenuButton
									onClick={() => setLogoutModal(true)}
									className="cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-50"
								>
									<LogOut className="w-4 h-4" />
									<span>Logout</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarFooter>

					<SidebarRail />
				</Sidebar>

				<SidebarInset>
					<header className="flex h-14 items-center gap-3 border-b border-border px-4 sticky top-0 bg-background z-10">
						<SidebarTrigger className="-ml-1" />
						<Separator orientation="vertical" className="h-4" />
						<div className="flex items-center gap-2 flex-1">
							<ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
							<span className="text-sm font-semibold text-foreground">
								{meta.title}
							</span>
						</div>
						<Button
							variant="ghost"
							size="icon"
							className="relative"
						>
							<Bell className="w-4 h-4" />
							{overdueCount > 0 && (
								<span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
									{overdueCount}
								</span>
							)}
						</Button>
					</header>

					<div className="p-6">
						<div className="mb-5">
							<h1 className="text-xl font-bold text-foreground tracking-tight">
								{meta.title}
							</h1>
							<p className="text-sm text-muted-foreground mt-0.5">
								{meta.desc}
							</p>
						</div>

						{page === "dashboard" && (
							<DashboardPage loans={loans} />
						)}
						{page === "students" && (
							<StudentsPage loans={loans} students={STUDENTS} />
						)}
						{page === "books" && <BooksPage />}
						{page === "reservations" && (
							<ReservationsPage students={STUDENTS} />
						)}
						{page === "fines" && (
							<FinesPage
								loans={loans}
								setLoans={setLoans}
								students={STUDENTS}
							/>
						)}
						{page === "reports" && <ReportsPage />}
					</div>
				</SidebarInset>

				<Dialog open={logoutModal} onOpenChange={setLogoutModal}>
					<DialogContent className="sm:max-w-md">
						<DialogHeader>
							<DialogTitle className="flex items-center gap-2">
								<LogOut className="w-5 h-5 text-red-500" />{" "}
								Confirm Logout
							</DialogTitle>
						</DialogHeader>
						<div className="space-y-4">
							<div className="rounded-lg bg-red-50 border border-red-200 p-4">
								<p className="text-sm text-red-800 font-medium">
									Are you sure you want to logout?
								</p>
								<p className="text-xs text-red-600 mt-1">
									You will be redirected to the home page and
									will need to login again to access the
									dashboard.
								</p>
							</div>
						</div>
						<DialogFooter className="gap-2">
							<Button
								variant="outline"
								onClick={() => setLogoutModal(false)}
								className="flex-1"
							>
								Cancel
							</Button>
							<Button
								onClick={handleLogout}
								className="flex-1 bg-red-600 hover:bg-red-700 text-white"
							>
								<LogOut className="w-4 h-4 mr-2" /> Yes, Logout
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</SidebarProvider>
		</TooltipProvider>
	);
}
