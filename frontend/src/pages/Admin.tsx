"use client";

import { useState, useMemo } from "react";
import {
	BookOpen,
	Users,
	AlertTriangle,
	DollarSign,
	TrendingUp,
	TrendingDown,
	Download,
	RefreshCw,
	Calendar,
	ChevronDown,
	BarChart3,
	BookMarked,
	Clock,
	Layers,
	ArrowUpRight,
	ArrowDownRight,
	FileText,
	Printer,
	LogOut,
	User,
	CircleAlert,
	LogIn,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	ChartLegend,
	ChartLegendContent,
} from "@/components/ui/chart";
import {
	BarChart,
	Bar,
	AreaChart,
	Area,
	LineChart,
	Line,
	PieChart,
	Pie,
	Cell,
	XAxis,
	YAxis,
	CartesianGrid,
	RadialBarChart,
	RadialBar,
} from "recharts";
import { TooltipProvider } from "@/components/ui/tooltip";

// ─── Types ─────────────────────────────────────────────────────────────────────
type Month = { label: string; value: string };
type Trend = "up" | "down" | "neutral";

// ─── Seed Data per Month ───────────────────────────────────────────────────────
const MONTHS: Month[] = [
	{ label: "May 2026", value: "2025-05" },
	{ label: "April 2026", value: "2025-04" },
	{ label: "March 2026", value: "2025-03" },
	{ label: "February 2026", value: "2025-02" },
	{ label: "January 2026", value: "2025-01" },
];

const MONTHLY_STATS: Record<
	string,
	{
		totalCheckouts: number;
		totalReturns: number;
		activeMembers: number;
		newMembers: number;
		overdueCount: number;
		finesCollected: number;
		roomBookings: number;
		holdRequests: number;
		prev: {
			totalCheckouts: number;
			totalReturns: number;
			activeMembers: number;
			overdueCount: number;
			finesCollected: number;
		};
	}
> = {
	"2025-05": {
		totalCheckouts: 312,
		totalReturns: 289,
		activeMembers: 184,
		newMembers: 14,
		overdueCount: 23,
		finesCollected: 4250,
		roomBookings: 218,
		holdRequests: 67,
		prev: {
			totalCheckouts: 278,
			totalReturns: 261,
			activeMembers: 170,
			overdueCount: 31,
			finesCollected: 5100,
		},
	},
	"2025-04": {
		totalCheckouts: 278,
		totalReturns: 261,
		activeMembers: 170,
		newMembers: 9,
		overdueCount: 31,
		finesCollected: 5100,
		roomBookings: 195,
		holdRequests: 54,
		prev: {
			totalCheckouts: 301,
			totalReturns: 288,
			activeMembers: 162,
			overdueCount: 19,
			finesCollected: 3200,
		},
	},
	"2025-03": {
		totalCheckouts: 301,
		totalReturns: 288,
		activeMembers: 162,
		newMembers: 21,
		overdueCount: 19,
		finesCollected: 3200,
		roomBookings: 207,
		holdRequests: 71,
		prev: {
			totalCheckouts: 245,
			totalReturns: 231,
			activeMembers: 155,
			overdueCount: 27,
			finesCollected: 4800,
		},
	},
	"2025-02": {
		totalCheckouts: 245,
		totalReturns: 231,
		activeMembers: 155,
		newMembers: 7,
		overdueCount: 27,
		finesCollected: 4800,
		roomBookings: 172,
		holdRequests: 43,
		prev: {
			totalCheckouts: 268,
			totalReturns: 254,
			activeMembers: 149,
			overdueCount: 22,
			finesCollected: 3950,
		},
	},
	"2025-01": {
		totalCheckouts: 268,
		totalReturns: 254,
		activeMembers: 149,
		newMembers: 18,
		overdueCount: 22,
		finesCollected: 3950,
		roomBookings: 183,
		holdRequests: 58,
		prev: {
			totalCheckouts: 221,
			totalReturns: 208,
			activeMembers: 141,
			overdueCount: 35,
			finesCollected: 5600,
		},
	},
};

const DAILY_DATA: Record<
	string,
	{ week: string; checkouts: number; returns: number; roomUtil: number }[]
> = {
	"2025-05": [
		{ week: "W1 May", checkouts: 68, returns: 61, roomUtil: 72 },
		{ week: "W2 May", checkouts: 82, returns: 75, roomUtil: 81 },
		{ week: "W3 May", checkouts: 91, returns: 84, roomUtil: 88 },
		{ week: "W4 May", checkouts: 71, returns: 69, roomUtil: 76 },
	],
	"2025-04": [
		{ week: "W1 Apr", checkouts: 61, returns: 55, roomUtil: 65 },
		{ week: "W2 Apr", checkouts: 74, returns: 68, roomUtil: 74 },
		{ week: "W3 Apr", checkouts: 80, returns: 76, roomUtil: 82 },
		{ week: "W4 Apr", checkouts: 63, returns: 62, roomUtil: 69 },
	],
	"2025-03": [
		{ week: "W1 Mar", checkouts: 70, returns: 65, roomUtil: 70 },
		{ week: "W2 Mar", checkouts: 78, returns: 72, roomUtil: 78 },
		{ week: "W3 Mar", checkouts: 88, returns: 83, roomUtil: 85 },
		{ week: "W4 Mar", checkouts: 65, returns: 68, roomUtil: 72 },
	],
	"2025-02": [
		{ week: "W1 Feb", checkouts: 55, returns: 50, roomUtil: 60 },
		{ week: "W2 Feb", checkouts: 68, returns: 62, roomUtil: 68 },
		{ week: "W3 Feb", checkouts: 72, returns: 70, roomUtil: 75 },
		{ week: "W4 Feb", checkouts: 50, returns: 49, roomUtil: 63 },
	],
	"2025-01": [
		{ week: "W1 Jan", checkouts: 58, returns: 53, roomUtil: 62 },
		{ week: "W2 Jan", checkouts: 72, returns: 67, roomUtil: 71 },
		{ week: "W3 Jan", checkouts: 79, returns: 74, roomUtil: 79 },
		{ week: "W4 Jan", checkouts: 59, returns: 60, roomUtil: 67 },
	],
};

const TOP_BOOKS: Record<
	string,
	{ title: string; category: string; checkouts: number; holds: number }[]
> = {
	"2025-05": [
		{
			title: "Introduction to Algorithms",
			category: "Computer Science",
			checkouts: 18,
			holds: 5,
		},
		{
			title: "Principles of Economics",
			category: "Economics",
			checkouts: 15,
			holds: 3,
		},
		{
			title: "Organic Chemistry Vol. 3",
			category: "Chemistry",
			checkouts: 14,
			holds: 4,
		},
		{
			title: "Data Structures & Algorithms",
			category: "Computer Science",
			checkouts: 12,
			holds: 6,
		},
		{
			title: "World History",
			category: "History",
			checkouts: 11,
			holds: 2,
		},
		{
			title: "Calculus: Early Transcendentals",
			category: "Mathematics",
			checkouts: 10,
			holds: 3,
		},
		{
			title: "Introduction to Psychology",
			category: "Psychology",
			checkouts: 9,
			holds: 1,
		},
		{
			title: "Sapiens: A Brief History",
			category: "History",
			checkouts: 8,
			holds: 4,
		},
	],
	"2025-04": [
		{
			title: "Organic Chemistry Vol. 3",
			category: "Chemistry",
			checkouts: 20,
			holds: 6,
		},
		{
			title: "Data Structures & Algorithms",
			category: "Computer Science",
			checkouts: 16,
			holds: 4,
		},
		{
			title: "Principles of Economics",
			category: "Economics",
			checkouts: 13,
			holds: 3,
		},
		{
			title: "Atomic Habits",
			category: "Self-Help",
			checkouts: 12,
			holds: 8,
		},
		{
			title: "Introduction to Algorithms",
			category: "Computer Science",
			checkouts: 11,
			holds: 3,
		},
		{
			title: "Clean Code",
			category: "Computer Science",
			checkouts: 10,
			holds: 5,
		},
		{
			title: "Calculus: Early Transcendentals",
			category: "Mathematics",
			checkouts: 9,
			holds: 2,
		},
		{
			title: "Noli Me Tangere",
			category: "Literature",
			checkouts: 7,
			holds: 1,
		},
	],
	"2025-03": [
		{
			title: "Sapiens: A Brief History",
			category: "History",
			checkouts: 22,
			holds: 7,
		},
		{
			title: "Introduction to Algorithms",
			category: "Computer Science",
			checkouts: 17,
			holds: 4,
		},
		{
			title: "Atomic Habits",
			category: "Self-Help",
			checkouts: 15,
			holds: 9,
		},
		{
			title: "Principles of Economics",
			category: "Economics",
			checkouts: 14,
			holds: 3,
		},
		{
			title: "Clean Code",
			category: "Computer Science",
			checkouts: 13,
			holds: 6,
		},
		{
			title: "World History",
			category: "History",
			checkouts: 10,
			holds: 2,
		},
		{
			title: "Introduction to Psychology",
			category: "Psychology",
			checkouts: 9,
			holds: 2,
		},
		{
			title: "Organic Chemistry Vol. 3",
			category: "Chemistry",
			checkouts: 8,
			holds: 3,
		},
	],
	"2025-02": [
		{
			title: "Atomic Habits",
			category: "Self-Help",
			checkouts: 19,
			holds: 11,
		},
		{
			title: "Clean Code",
			category: "Computer Science",
			checkouts: 14,
			holds: 5,
		},
		{
			title: "Calculus: Early Transcendentals",
			category: "Mathematics",
			checkouts: 13,
			holds: 2,
		},
		{
			title: "Organic Chemistry Vol. 3",
			category: "Chemistry",
			checkouts: 11,
			holds: 3,
		},
		{
			title: "Principles of Economics",
			category: "Economics",
			checkouts: 10,
			holds: 2,
		},
		{
			title: "Introduction to Algorithms",
			category: "Computer Science",
			checkouts: 9,
			holds: 4,
		},
		{ title: "World History", category: "History", checkouts: 8, holds: 1 },
		{
			title: "Introduction to Psychology",
			category: "Psychology",
			checkouts: 7,
			holds: 2,
		},
	],
	"2025-01": [
		{
			title: "Introduction to Psychology",
			category: "Psychology",
			checkouts: 21,
			holds: 6,
		},
		{
			title: "Atomic Habits",
			category: "Self-Help",
			checkouts: 18,
			holds: 10,
		},
		{
			title: "Introduction to Algorithms",
			category: "Computer Science",
			checkouts: 15,
			holds: 5,
		},
		{
			title: "Data Structures & Algorithms",
			category: "Computer Science",
			checkouts: 13,
			holds: 4,
		},
		{
			title: "Sapiens: A Brief History",
			category: "History",
			checkouts: 11,
			holds: 3,
		},
		{
			title: "Principles of Economics",
			category: "Economics",
			checkouts: 10,
			holds: 2,
		},
		{
			title: "Clean Code",
			category: "Computer Science",
			checkouts: 9,
			holds: 5,
		},
		{
			title: "Calculus: Early Transcendentals",
			category: "Mathematics",
			checkouts: 8,
			holds: 2,
		},
	],
};

const CATEGORY_DATA: Record<
	string,
	{ name: string; value: number; fill: string }[]
> = {
	"2025-05": [
		{ name: "Computer Science", value: 44, fill: "hsl(217,91%,60%)" },
		{ name: "Economics", value: 18, fill: "hsl(160,84%,39%)" },
		{ name: "Chemistry", value: 14, fill: "hsl(38,92%,50%)" },
		{ name: "Mathematics", value: 11, fill: "hsl(262,83%,58%)" },
		{ name: "History", value: 10, fill: "hsl(346,77%,55%)" },
		{ name: "Other", value: 13, fill: "hsl(220,14%,71%)" },
	],
	"2025-04": [
		{ name: "Computer Science", value: 37, fill: "hsl(217,91%,60%)" },
		{ name: "Self-Help", value: 20, fill: "hsl(160,84%,39%)" },
		{ name: "Chemistry", value: 20, fill: "hsl(38,92%,50%)" },
		{ name: "Economics", value: 13, fill: "hsl(262,83%,58%)" },
		{ name: "Literature", value: 7, fill: "hsl(346,77%,55%)" },
		{ name: "Other", value: 3, fill: "hsl(220,14%,71%)" },
	],
	"2025-03": [
		{ name: "History", value: 32, fill: "hsl(217,91%,60%)" },
		{ name: "Computer Science", value: 30, fill: "hsl(160,84%,39%)" },
		{ name: "Self-Help", value: 15, fill: "hsl(38,92%,50%)" },
		{ name: "Economics", value: 14, fill: "hsl(262,83%,58%)" },
		{ name: "Psychology", value: 9, fill: "hsl(346,77%,55%)" },
		{ name: "Other", value: 0, fill: "hsl(220,14%,71%)" },
	],
	"2025-02": [
		{ name: "Self-Help", value: 30, fill: "hsl(217,91%,60%)" },
		{ name: "Computer Science", value: 23, fill: "hsl(160,84%,39%)" },
		{ name: "Chemistry", value: 22, fill: "hsl(38,92%,50%)" },
		{ name: "Mathematics", value: 13, fill: "hsl(262,83%,58%)" },
		{ name: "Economics", value: 10, fill: "hsl(346,77%,55%)" },
		{ name: "Other", value: 2, fill: "hsl(220,14%,71%)" },
	],
	"2025-01": [
		{ name: "Psychology", value: 21, fill: "hsl(217,91%,60%)" },
		{ name: "Self-Help", value: 18, fill: "hsl(160,84%,39%)" },
		{ name: "Computer Science", value: 37, fill: "hsl(38,92%,50%)" },
		{ name: "History", value: 11, fill: "hsl(262,83%,58%)" },
		{ name: "Mathematics", value: 8, fill: "hsl(346,77%,55%)" },
		{ name: "Other", value: 5, fill: "hsl(220,14%,71%)" },
	],
};

const OVERDUE_MEMBERS: Record<
	string,
	{ name: string; id: string; book: string; days: number; fine: number }[]
> = {
	"2025-05": [
		{
			name: "Maria Santos",
			id: "S001",
			book: "Introduction to Algorithms",
			days: 14,
			fine: 70,
		},
		{
			name: "Juan dela Cruz",
			id: "S002",
			book: "Organic Chemistry Vol. 3",
			days: 16,
			fine: 80,
		},
		{
			name: "Ana Reyes",
			id: "S003",
			book: "Principles of Economics",
			days: 9,
			fine: 45,
		},
		{
			name: "Carlos Mendoza",
			id: "S004",
			book: "World History",
			days: 12,
			fine: 60,
		},
		{
			name: "Liza Flores",
			id: "S005",
			book: "Data Structures & Algorithms",
			days: 6,
			fine: 30,
		},
	],
	"2025-04": [
		{
			name: "Paolo Garcia",
			id: "S006",
			book: "Introduction to Psychology",
			days: 21,
			fine: 105,
		},
		{
			name: "Maria Santos",
			id: "S001",
			book: "Sapiens: A Brief History",
			days: 8,
			fine: 40,
		},
		{
			name: "Carlos Mendoza",
			id: "S004",
			book: "Atomic Habits",
			days: 11,
			fine: 55,
		},
		{
			name: "Liza Flores",
			id: "S005",
			book: "Clean Code",
			days: 5,
			fine: 25,
		},
	],
	"2025-03": [
		{
			name: "Juan dela Cruz",
			id: "S002",
			book: "Calculus: Early Transcendentals",
			days: 7,
			fine: 35,
		},
		{
			name: "Ana Reyes",
			id: "S003",
			book: "Noli Me Tangere",
			days: 15,
			fine: 75,
		},
	],
	"2025-02": [
		{
			name: "Maria Santos",
			id: "S001",
			book: "Organic Chemistry Vol. 3",
			days: 18,
			fine: 90,
		},
		{
			name: "Paolo Garcia",
			id: "S006",
			book: "World History",
			days: 9,
			fine: 45,
		},
		{
			name: "Juan dela Cruz",
			id: "S002",
			book: "Data Structures & Algorithms",
			days: 13,
			fine: 65,
		},
	],
	"2025-01": [
		{
			name: "Carlos Mendoza",
			id: "S004",
			book: "Introduction to Psychology",
			days: 22,
			fine: 110,
		},
		{
			name: "Liza Flores",
			id: "S005",
			book: "Atomic Habits",
			days: 6,
			fine: 30,
		},
		{
			name: "Ana Reyes",
			id: "S003",
			book: "Sapiens: A Brief History",
			days: 10,
			fine: 50,
		},
		{
			name: "Paolo Garcia",
			id: "S006",
			book: "Clean Code",
			days: 17,
			fine: 85,
		},
	],
};

// 6-month trend for the sparkline
const SIX_MONTH_TREND = [
	{ month: "Dec", checkouts: 198, fines: 3100, members: 135 },
	{ month: "Jan", checkouts: 268, fines: 3950, members: 149 },
	{ month: "Feb", checkouts: 245, fines: 4800, members: 155 },
	{ month: "Mar", checkouts: 301, fines: 3200, members: 162 },
	{ month: "Apr", checkouts: 278, fines: 5100, members: 170 },
	{ month: "May", checkouts: 312, fines: 4250, members: 184 },
];

// ─── Chart Configs ─────────────────────────────────────────────────────────────
const weeklyConfig = {
	checkouts: { label: "Checkouts", color: "hsl(217,91%,60%)" },
	returns: { label: "Returns", color: "hsl(160,84%,39%)" },
} satisfies ChartConfig;

const roomConfig = {
	roomUtil: { label: "Room Util %", color: "hsl(262,83%,58%)" },
} satisfies ChartConfig;

const trendConfig = {
	checkouts: { label: "Checkouts", color: "hsl(217,91%,60%)" },
	fines: { label: "Fines (₱)", color: "hsl(38,92%,50%)" },
	members: { label: "Members", color: "hsl(160,84%,39%)" },
} satisfies ChartConfig;

const categoryConfig = Object.fromEntries(
	[
		"Computer Science",
		"Economics",
		"Chemistry",
		"Mathematics",
		"History",
		"Self-Help",
		"Psychology",
		"Literature",
		"Other",
	].map((name, i) => [
		name,
		{
			label: name,
			color: [
				"hsl(217,91%,60%)",
				"hsl(160,84%,39%)",
				"hsl(38,92%,50%)",
				"hsl(262,83%,58%)",
				"hsl(346,77%,55%)",
				"hsl(192,82%,46%)",
				"hsl(25,88%,55%)",
				"hsl(280,65%,52%)",
				"hsl(220,14%,71%)",
			][i],
		},
	]),
) satisfies ChartConfig;

// ─── Helpers ───────────────────────────────────────────────────────────────────
function pct(current: number, prev: number) {
	if (prev === 0) return 0;
	return Math.round(((current - prev) / prev) * 100);
}

function TrendChip({ value }: { value: number }) {
	const up = value >= 0;
	return (
		<span
			className={`inline-flex items-center gap-0.5 text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${up ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}
		>
			{up ? (
				<ArrowUpRight className="w-3 h-3" />
			) : (
				<ArrowDownRight className="w-3 h-3" />
			)}
			{Math.abs(value)}%
		</span>
	);
}

import Cookie from "js-cookie";
import { AlertDialogSmall } from "@/components/ui/ui-components/NavBar.tsx";

function AvatarChip({ initials }: { initials: string }) {
	return (
		<div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600 shrink-0">
			{initials}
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

function AlertLogOut() {
	const navigate = useNavigate();
	const userName = Cookie.get("name");
	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>
				<Button
					variant="ghost"
					size="sm"
					className="gap-1.5 text-xs h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
					//               onClick={() => {
					//                   Cookie.remove("token")
					//                   Cookie.remove('name')
					// Cookie.remove("userId")
					//                   navigate("/")
					//               }}
				>
					<LogOut className="w-3.5 h-3.5" /> Logout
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
							navigate("/login");
						}}
					>
						<LogIn /> Yes Log out
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Admin() {
	const [selectedMonth, setSelectedMonth] = useState("2025-05");
	const [isGenerating, setIsGenerating] = useState(false);
	const navigate = useNavigate();

	const stats = MONTHLY_STATS[selectedMonth];
	const daily = DAILY_DATA[selectedMonth];
	const books = TOP_BOOKS[selectedMonth];
	const categories = CATEGORY_DATA[selectedMonth].filter((c) => c.value > 0);
	const overdue = OVERDUE_MEMBERS[selectedMonth];
	const monthLabel =
		MONTHS.find((m) => m.value === selectedMonth)?.label ?? "";

	const handleGenerate = () => {
		setIsGenerating(true);
		setTimeout(() => setIsGenerating(false), 1800);
	};

	const statCards = [
		{
			label: "Total Checkouts",
			value: stats.totalCheckouts,
			icon: BookOpen,
			trend: pct(stats.totalCheckouts, stats.prev.totalCheckouts),
			accent: "border-l-blue-500",
			iconBg: "bg-blue-50",
			iconColor: "text-blue-600",
		},
		{
			label: "Total Returns",
			value: stats.totalReturns,
			icon: RefreshCw,
			trend: pct(stats.totalReturns, stats.prev.totalReturns),
			accent: "border-l-emerald-500",
			iconBg: "bg-emerald-50",
			iconColor: "text-emerald-600",
		},
		{
			label: "Active Members",
			value: stats.activeMembers,
			icon: Users,
			trend: pct(stats.activeMembers, stats.prev.activeMembers),
			accent: "border-l-purple-500",
			iconBg: "bg-purple-50",
			iconColor: "text-purple-600",
		},
		{
			label: "Overdue Items",
			value: stats.overdueCount,
			icon: AlertTriangle,
			trend: pct(stats.overdueCount, stats.prev.overdueCount),
			accent: "border-l-red-500",
			iconBg: "bg-red-50",
			iconColor: "text-red-600",
		},
		{
			label: "Fines Collected",
			value: `₱${stats.finesCollected.toLocaleString()}`,
			icon: DollarSign,
			trend: pct(stats.finesCollected, stats.prev.finesCollected),
			accent: "border-l-amber-500",
			iconBg: "bg-amber-50",
			iconColor: "text-amber-600",
		},
		{
			label: "Room Bookings",
			value: stats.roomBookings,
			icon: Layers,
			trend: null,
			accent: "border-l-cyan-500",
			iconBg: "bg-cyan-50",
			iconColor: "text-cyan-600",
		},
	];

	return (
		<TooltipProvider>
			<div className="min-h-screen bg-slate-50">
				{/* ── Top bar ───────────────────────────────────────────────── */}
				<header className="bg-white border-b border-slate-200 sticky top-0 z-20">
					<div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center gap-4">
						<div className="flex items-center gap-2.5">
							<div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-sm">
								📚
							</div>
							<span className="font-bold text-sm text-slate-900 tracking-tight">
								LibraryOS
							</span>
							<Separator
								orientation="vertical"
								className="h-4 mx-1"
							/>
							<span className="text-sm text-slate-500 font-medium">
								Admin Reports
							</span>
						</div>
						<div className="flex-1" />
						<Badge
							variant="outline"
							className="text-[11px] text-slate-500 hidden sm:flex"
						>
							<Calendar className="w-3 h-3 mr-1" />
							Generated: May 24, 2026
						</Badge>
						<Button
							variant="outline"
							size="sm"
							className="gap-1.5 text-xs h-8"
						>
							<Printer className="w-3.5 h-3.5" /> Print
						</Button>
						<Button
							variant="outline"
							size="sm"
							className="gap-1.5 text-xs h-8"
						>
							<Download className="w-3.5 h-3.5" /> Export PDF
						</Button>
						<Separator orientation="vertical" className="h-5" />
						<AlertLogOut/>
						{/* <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => {
                  Cookie.remove("token")
                  Cookie.remove('name')
Cookie.remove("userId")
                  navigate("/")
              }}
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </Button> */}
					</div>
				</header>

				<div className="max-w-screen-xl mx-auto px-6 py-8 space-y-8">
					{/* ── Page header + month selector ─────────────────────── */}
					<div className="flex flex-col sm:flex-row sm:items-end gap-4">
						<div className="flex-1">
							<p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
								Monthly Report
							</p>
							<h1 className="text-2xl font-bold text-slate-900 tracking-tight">
								Library Usage Report
							</h1>
							<p className="text-sm text-slate-500 mt-1">
								Comprehensive overview of library activity for
								the selected month.
							</p>
						</div>
						<div className="flex items-center gap-3">
							<Select
								value={selectedMonth}
								onValueChange={setSelectedMonth}
							>
								<SelectTrigger className="w-44 h-9 text-sm">
									<Calendar className="w-3.5 h-3.5 mr-2 text-slate-400" />
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{MONTHS.map((m) => (
										<SelectItem
											key={m.value}
											value={m.value}
											className="text-sm"
										>
											{m.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							<Button
								size="sm"
								className="h-9 gap-1.5 text-sm bg-slate-900 hover:bg-slate-800 text-white"
								onClick={handleGenerate}
								disabled={isGenerating}
							>
								{isGenerating ? (
									<>
										<RefreshCw className="w-3.5 h-3.5 animate-spin" />{" "}
										Generating…
									</>
								) : (
									<>
										<FileText className="w-3.5 h-3.5" />{" "}
										Generate Report
									</>
								)}
							</Button>
						</div>
					</div>

					{/* ── Stat cards ───────────────────────────────────────── */}
					<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
						{statCards.map((s) => {
							const Icon = s.icon;
							return (
								<Card
									key={s.label}
									className={`border border-slate-200 border-l-4 ${s.accent} shadow-none bg-white`}
								>
									<CardContent className="p-4">
										<div className="flex items-start justify-between gap-1 mb-2">
											<div
												className={`p-1.5 rounded-md ${s.iconBg}`}
											>
												<Icon
													className={`w-3.5 h-3.5 ${s.iconColor}`}
												/>
											</div>
											{s.trend !== null && (
												<TrendChip value={s.trend} />
											)}
										</div>
										<p className="text-xl font-bold text-slate-900">
											{s.value}
										</p>
										<p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide mt-0.5">
											{s.label}
										</p>
									</CardContent>
								</Card>
							);
						})}
					</div>

					{/* ── Tabs ─────────────────────────────────────────────── */}
					<Tabs defaultValue="overview">
						<TabsList className="bg-white border border-slate-200 h-9">
							<TabsTrigger value="overview" className="text-xs">
								Overview
							</TabsTrigger>
							<TabsTrigger value="books" className="text-xs">
								Top Books
							</TabsTrigger>
							<TabsTrigger value="overdue" className="text-xs">
								Overdue & Fines
							</TabsTrigger>
							<TabsTrigger value="trends" className="text-xs">
								6-Month Trends
							</TabsTrigger>
						</TabsList>

						{/* ── OVERVIEW ───────────────────────────────────────── */}
						<TabsContent
							value="overview"
							className="space-y-5 mt-5"
						>
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
								{/* Weekly checkouts & returns */}
								<Card className="border border-slate-200 shadow-none bg-white">
									<CardHeader className="pb-1">
										<CardTitle className="text-sm font-semibold text-slate-800">
											Weekly checkouts & returns
										</CardTitle>
										<CardDescription className="text-xs">
											{monthLabel}
										</CardDescription>
									</CardHeader>
									<CardContent>
										<ChartContainer
											config={weeklyConfig}
											className="h-56 w-full"
										>
											<BarChart
												data={daily}
												barCategoryGap="35%"
												barGap={4}
											>
												<CartesianGrid
													vertical={false}
													strokeDasharray="3 3"
													stroke="#f1f5f9"
												/>
												<XAxis
													dataKey="week"
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
												/>
												<YAxis
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
													width={28}
												/>
												<ChartTooltip
													content={
														<ChartTooltipContent />
													}
												/>
												<ChartLegend
													content={
														<ChartLegendContent />
													}
												/>
												<Bar
													dataKey="checkouts"
													fill="var(--color-checkouts)"
													radius={[4, 4, 0, 0]}
												/>
												<Bar
													dataKey="returns"
													fill="var(--color-returns)"
													radius={[4, 4, 0, 0]}
												/>
											</BarChart>
										</ChartContainer>
									</CardContent>
								</Card>

								{/* Room utilization */}
								<Card className="border border-slate-200 shadow-none bg-white">
									<CardHeader className="pb-1">
										<CardTitle className="text-sm font-semibold text-slate-800">
											Room utilization by week
										</CardTitle>
										<CardDescription className="text-xs">
											{monthLabel} · percentage of rooms
											booked
										</CardDescription>
									</CardHeader>
									<CardContent>
										<ChartContainer
											config={roomConfig}
											className="h-56 w-full"
										>
											<AreaChart data={daily}>
												<defs>
													<linearGradient
														id="roomGrad"
														x1="0"
														y1="0"
														x2="0"
														y2="1"
													>
														<stop
															offset="5%"
															stopColor="hsl(262,83%,58%)"
															stopOpacity={0.25}
														/>
														<stop
															offset="95%"
															stopColor="hsl(262,83%,58%)"
															stopOpacity={0.02}
														/>
													</linearGradient>
												</defs>
												<CartesianGrid
													vertical={false}
													strokeDasharray="3 3"
													stroke="#f1f5f9"
												/>
												<XAxis
													dataKey="week"
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
												/>
												<YAxis
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
													domain={[0, 100]}
													tickFormatter={(v) =>
														`${v}%`
													}
													width={36}
												/>
												<ChartTooltip
													content={
														<ChartTooltipContent
															formatter={(v) => [
																`${v}%`,
																"Utilization",
															]}
														/>
													}
												/>
												<Area
													type="monotone"
													dataKey="roomUtil"
													stroke="hsl(262,83%,58%)"
													strokeWidth={2}
													fill="url(#roomGrad)"
													dot={{
														r: 4,
														fill: "hsl(262,83%,58%)",
														strokeWidth: 0,
													}}
													activeDot={{ r: 5 }}
												/>
											</AreaChart>
										</ChartContainer>
									</CardContent>
								</Card>
							</div>

							{/* Category Pie + quick stats */}
							<div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
								<Card className="border border-slate-200 shadow-none bg-white lg:col-span-1">
									<CardHeader className="pb-1">
										<CardTitle className="text-sm font-semibold text-slate-800">
											Checkouts by category
										</CardTitle>
										<CardDescription className="text-xs">
											{monthLabel}
										</CardDescription>
									</CardHeader>
									<CardContent>
										<ChartContainer
											config={categoryConfig}
											className="h-48 w-full"
										>
											<PieChart>
												<Pie
													data={categories}
													dataKey="value"
													nameKey="name"
													cx="50%"
													cy="50%"
													innerRadius={45}
													outerRadius={75}
													paddingAngle={3}
												>
													{categories.map(
														(entry, i) => (
															<Cell
																key={`cell-${i}`}
																fill={
																	entry.fill
																}
															/>
														),
													)}
												</Pie>
												<ChartTooltip
													content={
														<ChartTooltipContent nameKey="name" />
													}
												/>
											</PieChart>
										</ChartContainer>
										<div className="mt-3 space-y-1.5">
											{categories.slice(0, 4).map((c) => (
												<div
													key={c.name}
													className="flex items-center gap-2"
												>
													<div
														className="w-2 h-2 rounded-full shrink-0"
														style={{
															background: c.fill,
														}}
													/>
													<span className="text-xs text-slate-600 flex-1">
														{c.name}
													</span>
													<span className="text-xs font-semibold text-slate-800">
														{c.value}
													</span>
												</div>
											))}
										</div>
									</CardContent>
								</Card>

								<Card className="border border-slate-200 shadow-none bg-white lg:col-span-2">
									<CardHeader className="pb-1">
										<CardTitle className="text-sm font-semibold text-slate-800">
											Monthly summary
										</CardTitle>
										<CardDescription className="text-xs">
											{monthLabel} at a glance
										</CardDescription>
									</CardHeader>
									<CardContent className="space-y-3">
										{[
											{
												label: "Checkout-to-return ratio",
												value: `${((stats.totalReturns / stats.totalCheckouts) * 100).toFixed(1)}%`,
												sub: `${stats.totalReturns} of ${stats.totalCheckouts} returned`,
												color: "text-blue-600",
											},
											{
												label: "New member registrations",
												value: `+${stats.newMembers}`,
												sub: `Total active: ${stats.activeMembers}`,
												color: "text-purple-600",
											},
											{
												label: "Average fine per overdue",
												value: `₱${stats.overdueCount > 0 ? (stats.finesCollected / stats.overdueCount).toFixed(0) : 0}`,
												sub: `${stats.overdueCount} overdue items`,
												color: "text-amber-600",
											},
											{
												label: "Hold request fulfillment",
												value: `${stats.holdRequests}`,
												sub: "total hold requests this month",
												color: "text-emerald-600",
											},
											{
												label: "Room booking rate",
												value: `${((stats.roomBookings / (30 * 18)) * 100).toFixed(1)}%`,
												sub: `${stats.roomBookings} bookings over 18 rooms`,
												color: "text-cyan-600",
											},
										].map((row) => (
											<div
												key={row.label}
												className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0"
											>
												<div>
													<p className="text-sm font-medium text-slate-700">
														{row.label}
													</p>
													<p className="text-xs text-slate-400">
														{row.sub}
													</p>
												</div>
												<span
													className={`text-base font-bold ${row.color}`}
												>
													{row.value}
												</span>
											</div>
										))}
									</CardContent>
								</Card>
							</div>
						</TabsContent>

						{/* ── TOP BOOKS ──────────────────────────────────────── */}
						<TabsContent value="books" className="mt-5">
							<Card className="border border-slate-200 shadow-none bg-white">
								<CardHeader>
									<CardTitle className="text-sm font-semibold text-slate-800">
										Most borrowed books
									</CardTitle>
									<CardDescription className="text-xs">
										{monthLabel} · ranked by checkout count
									</CardDescription>
								</CardHeader>
								<Table>
									<TableHeader>
										<TableRow className="bg-slate-50">
											<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 w-10">
												#
											</TableHead>
											<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
												Title
											</TableHead>
											<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
												Category
											</TableHead>
											<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
												Checkouts
											</TableHead>
											<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
												Holds
											</TableHead>
											<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
												Popularity
											</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{books.map((b, i) => {
											const maxC = books[0].checkouts;
											return (
												<TableRow
													key={b.title}
													className="hover:bg-slate-50/80"
												>
													<TableCell className="text-sm font-bold text-slate-400 w-10">
														{i + 1}
													</TableCell>
													<TableCell>
														<p className="text-sm font-semibold text-slate-800">
															{b.title}
														</p>
													</TableCell>
													<TableCell>
														<Badge
															variant="outline"
															className="text-[10px] font-medium"
														>
															{b.category}
														</Badge>
													</TableCell>
													<TableCell className="text-right">
														<span className="text-sm font-bold text-blue-600">
															{b.checkouts}
														</span>
													</TableCell>
													<TableCell className="text-right">
														<span className="text-sm font-semibold text-purple-600">
															{b.holds}
														</span>
													</TableCell>
													<TableCell className="w-36">
														<div className="flex items-center gap-2">
															<div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
																<div
																	className="h-full bg-blue-500 rounded-full transition-all"
																	style={{
																		width: `${(b.checkouts / maxC) * 100}%`,
																	}}
																/>
															</div>
															<span className="text-[10px] text-slate-400 w-8 text-right">
																{Math.round(
																	(b.checkouts /
																		maxC) *
																		100,
																)}
																%
															</span>
														</div>
													</TableCell>
												</TableRow>
											);
										})}
									</TableBody>
								</Table>
							</Card>
						</TabsContent>

						{/* ── OVERDUE & FINES ────────────────────────────────── */}
						<TabsContent value="overdue" className="mt-5 space-y-5">
							<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
								{[
									{
										label: "Total Overdue",
										value: overdue.length,
										color: "border-l-red-500",
										text: "text-red-600",
									},
									{
										label: "Total Fines",
										value: `₱${overdue.reduce((a, b) => a + b.fine, 0)}`,
										color: "border-l-amber-500",
										text: "text-amber-600",
									},
									{
										label: "Avg Days Overdue",
										value: `${overdue.length ? Math.round(overdue.reduce((a, b) => a + b.days, 0) / overdue.length) : 0}d`,
										color: "border-l-orange-500",
										text: "text-orange-600",
									},
								].map((c) => (
									<Card
										key={c.label}
										className={`border border-slate-200 border-l-4 ${c.color} shadow-none bg-white`}
									>
										<CardContent className="p-4">
											<p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1">
												{c.label}
											</p>
											<p
												className={`text-2xl font-bold ${c.text}`}
											>
												{c.value}
											</p>
										</CardContent>
									</Card>
								))}
							</div>

							<Card className="border border-slate-200 shadow-none bg-white">
								<CardHeader>
									<CardTitle className="text-sm font-semibold text-slate-800">
										Overdue borrowers
									</CardTitle>
									<CardDescription className="text-xs">
										{monthLabel}
									</CardDescription>
								</CardHeader>
								{overdue.length === 0 ? (
									<CardContent>
										<div className="flex flex-col items-center justify-center py-12 text-center">
											<div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
												<BookOpen className="w-5 h-5 text-emerald-600" />
											</div>
											<p className="text-sm font-semibold text-slate-700">
												No overdue items
											</p>
											<p className="text-xs text-slate-400 mt-1">
												All books were returned on time
												this month.
											</p>
										</div>
									</CardContent>
								) : (
									<Table>
										<TableHeader>
											<TableRow className="bg-slate-50">
												<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
													Member
												</TableHead>
												<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
													Book
												</TableHead>
												<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
													Days Overdue
												</TableHead>
												<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
													Fine
												</TableHead>
												<TableHead className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
													Severity
												</TableHead>
											</TableRow>
										</TableHeader>
										<TableBody>
											{overdue
												.sort((a, b) => b.days - a.days)
												.map((m) => {
													const severity =
														m.days >= 15
															? {
																	label: "High",
																	cls: "bg-red-100 text-red-700 border-red-200",
																}
															: m.days >= 7
																? {
																		label: "Medium",
																		cls: "bg-amber-100 text-amber-700 border-amber-200",
																	}
																: {
																		label: "Low",
																		cls: "bg-blue-100 text-blue-700 border-blue-200",
																	};
													const initials = m.name
														.split(" ")
														.map((n) => n[0])
														.join("")
														.slice(0, 2);
													return (
														<TableRow
															key={`${m.id}-${m.book}`}
															className="hover:bg-slate-50/80"
														>
															<TableCell>
																<div className="flex items-center gap-2.5">
																	<AvatarChip
																		initials={
																			initials
																		}
																	/>
																	<div>
																		<p className="text-sm font-semibold text-slate-800">
																			{
																				m.name
																			}
																		</p>
																		<p className="text-xs text-slate-400">
																			{
																				m.id
																			}
																		</p>
																	</div>
																</div>
															</TableCell>
															<TableCell className="text-sm text-slate-500 max-w-[200px] truncate">
																{m.book}
															</TableCell>
															<TableCell className="text-right">
																<span className="text-sm font-bold text-red-600">
																	{m.days}d
																</span>
															</TableCell>
															<TableCell className="text-right">
																<span className="text-sm font-bold text-amber-600">
																	₱{m.fine}
																</span>
															</TableCell>
															<TableCell>
																<span
																	className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${severity.cls}`}
																>
																	{
																		severity.label
																	}
																</span>
															</TableCell>
														</TableRow>
													);
												})}
										</TableBody>
									</Table>
								)}
							</Card>
						</TabsContent>

						{/* ── 6-MONTH TRENDS ─────────────────────────────────── */}
						<TabsContent value="trends" className="mt-5 space-y-5">
							<Card className="border border-slate-200 shadow-none bg-white">
								<CardHeader>
									<CardTitle className="text-sm font-semibold text-slate-800">
										Checkout activity — last 6 months
									</CardTitle>
									<CardDescription className="text-xs">
										December 2024 – May 2025
									</CardDescription>
								</CardHeader>
								<CardContent>
									<ChartContainer
										config={trendConfig}
										className="h-60 w-full"
									>
										<AreaChart data={SIX_MONTH_TREND}>
											<defs>
												<linearGradient
													id="coGrad"
													x1="0"
													y1="0"
													x2="0"
													y2="1"
												>
													<stop
														offset="5%"
														stopColor="hsl(217,91%,60%)"
														stopOpacity={0.2}
													/>
													<stop
														offset="95%"
														stopColor="hsl(217,91%,60%)"
														stopOpacity={0.01}
													/>
												</linearGradient>
											</defs>
											<CartesianGrid
												vertical={false}
												strokeDasharray="3 3"
												stroke="#f1f5f9"
											/>
											<XAxis
												dataKey="month"
												tickLine={false}
												axisLine={false}
												tick={{
													fontSize: 11,
													fill: "#94a3b8",
												}}
											/>
											<YAxis
												tickLine={false}
												axisLine={false}
												tick={{
													fontSize: 11,
													fill: "#94a3b8",
												}}
												width={32}
											/>
											<ChartTooltip
												content={
													<ChartTooltipContent />
												}
											/>
											<ChartLegend
												content={<ChartLegendContent />}
											/>
											<Area
												type="monotone"
												dataKey="checkouts"
												stroke="hsl(217,91%,60%)"
												strokeWidth={2}
												fill="url(#coGrad)"
												dot={{
													r: 4,
													fill: "hsl(217,91%,60%)",
													strokeWidth: 0,
												}}
											/>
										</AreaChart>
									</ChartContainer>
								</CardContent>
							</Card>

							<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
								<Card className="border border-slate-200 shadow-none bg-white">
									<CardHeader>
										<CardTitle className="text-sm font-semibold text-slate-800">
											Fines collected — last 6 months
										</CardTitle>
									</CardHeader>
									<CardContent>
										<ChartContainer
											config={
												{
													fines: {
														label: "Fines (₱)",
														color: "hsl(38,92%,50%)",
													},
												} satisfies ChartConfig
											}
											className="h-48 w-full"
										>
											<BarChart
												data={SIX_MONTH_TREND}
												barCategoryGap="40%"
											>
												<CartesianGrid
													vertical={false}
													strokeDasharray="3 3"
													stroke="#f1f5f9"
												/>
												<XAxis
													dataKey="month"
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
												/>
												<YAxis
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
													tickFormatter={(v) =>
														`₱${v}`
													}
													width={46}
												/>
												<ChartTooltip
													content={
														<ChartTooltipContent
															formatter={(v) => [
																`₱${v}`,
																"Fines",
															]}
														/>
													}
												/>
												<Bar
													dataKey="fines"
													fill="hsl(38,92%,50%)"
													radius={[4, 4, 0, 0]}
												/>
											</BarChart>
										</ChartContainer>
									</CardContent>
								</Card>

								<Card className="border border-slate-200 shadow-none bg-white">
									<CardHeader>
										<CardTitle className="text-sm font-semibold text-slate-800">
											Member growth — last 6 months
										</CardTitle>
									</CardHeader>
									<CardContent>
										<ChartContainer
											config={
												{
													members: {
														label: "Active Members",
														color: "hsl(160,84%,39%)",
													},
												} satisfies ChartConfig
											}
											className="h-48 w-full"
										>
											<LineChart data={SIX_MONTH_TREND}>
												<CartesianGrid
													vertical={false}
													strokeDasharray="3 3"
													stroke="#f1f5f9"
												/>
												<XAxis
													dataKey="month"
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
												/>
												<YAxis
													tickLine={false}
													axisLine={false}
													tick={{
														fontSize: 11,
														fill: "#94a3b8",
													}}
													width={32}
												/>
												<ChartTooltip
													content={
														<ChartTooltipContent />
													}
												/>
												<Line
													type="monotone"
													dataKey="members"
													stroke="hsl(160,84%,39%)"
													strokeWidth={2.5}
													dot={{
														r: 4,
														fill: "hsl(160,84%,39%)",
														strokeWidth: 0,
													}}
													activeDot={{ r: 6 }}
												/>
											</LineChart>
										</ChartContainer>
									</CardContent>
								</Card>
							</div>
						</TabsContent>
					</Tabs>
				</div>
			</div>
		</TooltipProvider>
	);
}
