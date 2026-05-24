import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
	ChevronRight,
	X,
	Plus,
	Wifi,
	Wind,
	Monitor,
	Projector,
	PenTool,
	Users,
	Clock,
	Calendar,
	Check,
} from "lucide-react";


interface Room {
	_id: string;
	roomNumber: string;
	capacity: number;
	pricePerHour: number;
	bgColor: string;
	amenities: {
		wifi: boolean;
		aircon: boolean;
		display: boolean;
		projector: boolean;
		board: boolean;
	};
	availability: "available" | "occupied";
}

interface TimeSlot {
	startTime: string;
	endTime: string;
}

interface BookingStep {
	rooms: Room[];
	timeSlot: {
		date: string;
		startTime: string;
		endTime: string;
	} | null;
	invites: string[];
}

const roomsData: Room[] = [
	{
		_id: "room-001",
		roomNumber: "101",
		capacity: 4,
		pricePerHour: 500,
		bgColor: "bg-slate-700",
		amenities: {
			wifi: true,
			aircon: true,
			display: true,
			projector: false,
			board: true,
		},
		availability: "available",
	},
	{
		_id: "room-002",
		roomNumber: "102",
		capacity: 6,
		pricePerHour: 750,
		bgColor: "bg-gray-800",
		amenities: {
			wifi: true,
			aircon: true,
			display: true,
			projector: true,
			board: true,
		},
		availability: "occupied",
	},
	{
		_id: "room-003",
		roomNumber: "103",
		capacity: 8,
		pricePerHour: 1000,
		bgColor: "bg-slate-600",
		amenities: {
			wifi: true,
			aircon: true,
			display: true,
			projector: true,
			board: true,
		},
		availability: "available",
	},
	{
		_id: "room-004",
		roomNumber: "104",
		capacity: 2,
		pricePerHour: 300,
		bgColor: "bg-zinc-700",
		amenities: {
			wifi: true,
			aircon: false,
			display: false,
			projector: false,
			board: false,
		},
		availability: "available",
	},
	{
		_id: "room-005",
		roomNumber: "105",
		capacity: 5,
		pricePerHour: 600,
		bgColor: "bg-stone-700",
		amenities: {
			wifi: true,
			aircon: true,
			display: true,
			projector: true,
			board: true,
		},
		availability: "available",
	},
	{
		_id: "room-006",
		roomNumber: "106",
		capacity: 10,
		pricePerHour: 1200,
		bgColor: "bg-neutral-700",
		amenities: {
			wifi: true,
			aircon: true,
			display: true,
			projector: true,
			board: true,
		},
		availability: "occupied",
	},
];

// Mock available time slots for different dates
const timeSlotsByDate: { [key: string]: TimeSlot[] } = {
	"2024-01-10": [
		{ startTime: "08:00", endTime: "09:00" },
		{ startTime: "09:00", endTime: "10:00" },
		{ startTime: "10:00", endTime: "11:00" },
		{ startTime: "11:00", endTime: "12:00" },
		{ startTime: "14:00", endTime: "15:00" },
		{ startTime: "15:00", endTime: "16:00" },
		{ startTime: "16:00", endTime: "17:00" },
	],
	"2024-01-11": [
		{ startTime: "08:00", endTime: "09:30" },
		{ startTime: "10:00", endTime: "11:30" },
		{ startTime: "13:00", endTime: "14:00" },
		{ startTime: "14:00", endTime: "15:30" },
		{ startTime: "15:30", endTime: "17:00" },
	],
	"2024-01-12": [
		{ startTime: "09:00", endTime: "10:00" },
		{ startTime: "10:00", endTime: "11:00" },
		{ startTime: "11:00", endTime: "12:00" },
		{ startTime: "13:00", endTime: "14:00" },
		{ startTime: "14:00", endTime: "15:00" },
		{ startTime: "15:00", endTime: "16:00" },
		{ startTime: "16:00", endTime: "17:00" },
		{ startTime: "17:00", endTime: "18:00" },
	],
};

export function StudyRooms() {
	const [step, setStep] = useState<1 | 2 | 3>(1);
	const [booking, setBooking] = useState<BookingStep>({
		rooms: [],
		timeSlot: null,
		invites: [],
	});

	const handleRoomToggle = (room: Room) => {
		setBooking((prev) => {
			const exists = prev.rooms.find((r) => r._id === room._id);
			if (exists) {
				return {
					...prev,
					rooms: prev.rooms.filter((r) => r._id !== room._id),
				};
			} else {
				return {
					...prev,
					rooms: [...prev.rooms, room],
				};
			}
		});
	};

	const handleNext = () => {
		if (step < 3) {
			setStep((prev) => (prev + 1) as 1 | 2 | 3);
		}
	};

	const handleBack = () => {
		if (step > 1) {
			setStep((prev) => (prev - 1) as 1 | 2 | 3);
		}
	};

	const handleConfirmBooking = () => {
		console.log("Booking confirmed:", booking);
		alert("Booking confirmed!");
		setStep(1);
		setBooking({ rooms: [], timeSlot: null, invites: [] });
	};

	return (
		<div className="max-w-[1480px] m-auto p-5">
			<h1 className="text-2xl poppins-semibold mb-8">Study Rooms</h1>

			{/* Step Indicator */}
			<div className="flex items-center justify-center gap-4 mb-12">
				{[1, 2, 3].map((s) => (
					<div key={s} className="flex items-center gap-4">
						<motion.div
							className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
								step === s
									? "bg-[#002366] text-white scale-110 shadow-lg shadow-[#002366]/30"
									: step > s
										? "bg-[#002366] text-white"
										: "bg-slate-200 text-slate-600"
							}`}
							whileHover={{ scale: 1.1 }}
						>
							{step > s ? "✓" : s}
						</motion.div>
						{s < 3 && (
							<div
								className={`w-12 h-1 rounded-full transition-all ${
									step > s ? "bg-[#002366]" : "bg-slate-200"
								}`}
							/>
						)}
					</div>
				))}
			</div>

			{/* Step Content */}
			<AnimatePresence mode="wait">
				{step === 1 && (
					<motion.div
						key="step1"
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
					>
						<Step1SelectRooms
							rooms={roomsData}
							selectedRooms={booking.rooms}
							onRoomToggle={handleRoomToggle}
						/>
					</motion.div>
				)}

				{step === 2 && (
					<motion.div
						key="step2"
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
					>
						<Step2SelectTime
							selectedRooms={booking.rooms}
							timeSlot={booking.timeSlot}
							onTimeSlotChange={(timeSlot) =>
								setBooking((prev) => ({ ...prev, timeSlot }))
							}
						/>
					</motion.div>
				)}

				{step === 3 && (
					<motion.div
						key="step3"
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
					>
						<Step3Confirmation
							booking={booking}
							onAddInvite={(email) =>
								setBooking((prev) => ({
									...prev,
									invites: [...prev.invites, email],
								}))
							}
							onRemoveInvite={(email) =>
								setBooking((prev) => ({
									...prev,
									invites: prev.invites.filter(
										(e) => e !== email,
									),
								}))
							}
						/>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Navigation Buttons */}
			<div className="flex justify-between items-center mt-12">
				<motion.button
					onClick={handleBack}
					disabled={step === 1}
					className="px-6 py-2 rounded-lg border border-zinc-400 font-medium text-slate-900 disabled:opacity-50 hover:bg-slate-50 transition-colors"
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
				>
					Back
				</motion.button>

				{step < 3 ? (
					<motion.button
						onClick={handleNext}
						disabled={
							step === 1
								? booking.rooms.length === 0
								: !booking.timeSlot
						}
						className="px-6 py-2 rounded-lg bg-[#002366] text-white font-medium disabled:opacity-50 flex items-center gap-2 hover:bg-[#001a4d] transition-colors shadow-lg shadow-[#002366]/20"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						Next <ChevronRight size={20} />
					</motion.button>
				) : (
					<motion.button
						onClick={handleConfirmBooking}
						className="px-8 py-2 rounded-lg bg-[#002366] text-white font-medium flex items-center gap-2 hover:bg-[#001a4d] transition-colors shadow-lg shadow-[#002366]/20"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						<Check size={20} />
						Confirm Booking
					</motion.button>
				)}
			</div>
		</div>
	);
}

// Step 1: Select Rooms
function Step1SelectRooms({
	rooms,
	selectedRooms,
	onRoomToggle,
}: {
	rooms: Room[];
	selectedRooms: Room[];
	onRoomToggle: (room: Room) => void;
}) {
	return (
		<div>
			<h2 className="text-xl font-bold mb-6 text-slate-900">
				Step 1: Select Rooms
			</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{rooms.map((room) => {
					const isSelected = selectedRooms.some(
						(r) => r._id === room._id,
					);
					return (
						<RoomCard
							key={room._id}
							room={room}
							isSelected={isSelected}
							onBook={() => onRoomToggle(room)}
						/>
					);
				})}
			</div>
		</div>
	);
}

// Room Card Component
function RoomCard({
	room,
	isSelected,
	onBook,
}: {
	room: Room;
	isSelected: boolean;
	onBook: () => void;
}) {
	return (
		<motion.div
			className={`rounded-lg border-2 overflow-hidden transition-all ${
				isSelected
					? "border-zinc-400 shadow-lg shadow-[#002366]/20 bg-slate-50"
					: room.availability === "occupied"
						? "border-zinc-400 opacity-60"
						: "border-zinc-400 hover:border-[#002366]/50"
			}`}
			whileHover={
				room.availability === "available" ? { translateY: -4 } : {}
			}
		>
			{/* Color Background Section */}
			<div
				className={`relative h-48 ${room.bgColor} overflow-hidden flex items-center justify-center`}
			>
				<motion.div
					className="text-center"
					whileHover={
						room.availability === "available" ? { scale: 1.1 } : {}
					}
				>
					<p className="text-white/50 text-sm font-medium mb-2">
						Room
					</p>
					<h2 className="text-6xl font-bold text-white drop-shadow-lg">
						{room.roomNumber}
					</h2>
				</motion.div>

				{/* Availability Badge */}
				<div className="absolute top-3 right-3">
					{room.availability === "available" ? (
						<motion.div
							className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md"
							whileHover={{ scale: 1.05 }}
						>
							<div className="w-2 h-2 bg-white rounded-full" />
							Available
						</motion.div>
					) : (
						<motion.div
							className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md"
							whileHover={{ scale: 1.05 }}
						>
							<div className="w-2 h-2 bg-white rounded-full animate-pulse" />
							Occupied
						</motion.div>
					)}
				</div>

				{/* Selected Overlay */}
				{isSelected && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="absolute inset-0 bg-[#002366]/10 flex items-center justify-center"
					>
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							className="bg-[#002366] text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg"
						>
							✓
						</motion.div>
					</motion.div>
				)}
			</div>

			{/* Content Section */}
			<div className="p-5">
				<div className="flex items-start justify-between mb-3">
					<div>
						<p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
							<Users size={14} />
							Up to {room.capacity} people
						</p>
					</div>
					<div className="text-right">
						<p className="text-2xl font-bold text-[#002366]">
							₱{room.pricePerHour}
						</p>
						<p className="text-xs text-slate-500">/hour</p>
					</div>
				</div>

				{/* Amenities Grid - Only show available ones */}
				<div className="grid grid-cols-2 gap-2.5 mb-5 pb-5 border-t border-zinc-400 pt-4">
					{room.amenities.wifi && (
						<AmenityBadge icon={<Wifi size={16} />} label="WiFi" />
					)}
					{room.amenities.aircon && (
						<AmenityBadge
							icon={<Wind size={16} />}
							label="Air Con"
						/>
					)}
					{room.amenities.display && (
						<AmenityBadge
							icon={<Monitor size={16} />}
							label="Display"
						/>
					)}
					{room.amenities.projector && (
						<AmenityBadge
							icon={<Projector size={16} />}
							label="Projector"
						/>
					)}
					{room.amenities.board && (
						<AmenityBadge
							icon={<PenTool size={16} />}
							label="Board"
						/>
					)}
				</div>

				{/* Book Button */}
				<motion.button
					onClick={onBook}
					disabled={room.availability === "occupied"}
					className={`w-full py-2.5 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
						isSelected
							? "bg-[#002366] text-white shadow-lg shadow-[#002366]/20 hover:bg-[#001a4d]"
							: room.availability === "occupied"
								? "bg-slate-100 text-slate-400 cursor-not-allowed"
								: "bg-slate-100 text-[#002366] hover:bg-[#002366] hover:text-white border border-zinc-400"
					}`}
					whileHover={
						room.availability === "available" ? { scale: 1.02 } : {}
					}
					whileTap={
						room.availability === "available" ? { scale: 0.98 } : {}
					}
				>
					{isSelected ? (
						<>
							<Check size={18} />
							Selected
						</>
					) : room.availability === "occupied" ? (
						"Not Available"
					) : (
						"Select Room"
					)}
				</motion.button>
			</div>
		</motion.div>
	);
}

// Amenity Badge Component - Simplified, only shows when available
function AmenityBadge({
	icon,
	label,
}: {
	icon: React.ReactNode;
	label: string;
}) {
	return (
		<div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
			<div className="text-slate-600">{icon}</div>
			<span>{label}</span>
		</div>
	);
}

// Step 2: Select Time
function Step2SelectTime({
	selectedRooms,
	timeSlot,
	onTimeSlotChange,
}: {
	selectedRooms: Room[];
	timeSlot: { date: string; startTime: string; endTime: string } | null;
	onTimeSlotChange: (timeSlot: {
		date: string;
		startTime: string;
		endTime: string;
	}) => void;
}) {
	const [selectedDate, setSelectedDate] = useState(timeSlot?.date || "");
	const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(
		timeSlot
			? { startTime: timeSlot.startTime, endTime: timeSlot.endTime }
			: null,
	);

	const availableTimeSlots = selectedDate
		? timeSlotsByDate[selectedDate] || []
		: [];

	const handleSelectTimeSlot = (slot: TimeSlot) => {
		setSelectedTimeSlot(slot);
		if (selectedDate) {
			onTimeSlotChange({
				date: selectedDate,
				startTime: slot.startTime,
				endTime: slot.endTime,
			});
		}
	};

	return (
		<div>
			<h2 className="text-xl font-bold mb-6 text-slate-900">
				Step 2: Select Time
			</h2>

			{/* Selected Rooms Summary */}
			<div className="bg-slate-50 border border-zinc-400 rounded-lg p-4 mb-8">
				<h3 className="font-semibold text-slate-900 mb-3">
					Selected Rooms ({selectedRooms.length})
				</h3>
				<div className="flex flex-wrap gap-2">
					{selectedRooms.map((room) => (
						<motion.span
							key={room._id}
							className="bg-[#002366] text-white px-4 py-1.5 rounded-md text-sm font-medium"
							whileHover={{ scale: 1.05 }}
						>
							Room {room.roomNumber}
						</motion.span>
					))}
				</div>
			</div>

			{/* Time Selection */}
			<div className="space-y-6">
				{/* Date Selection */}
				<div className="bg-white border border-zinc-400 rounded-lg p-6 max-w-md">
					<label className="block text-sm font-semibold text-slate-900 mb-4">
						Select Date
					</label>
					<input
						type="date"
						value={selectedDate}
						onChange={(e) => {
							setSelectedDate(e.target.value);
							setSelectedTimeSlot(null);
						}}
						min="2024-01-10"
						max="2024-01-12"
						className="w-full px-3 py-2.5 border border-zinc-400 rounded-md focus:outline-none focus:ring-2 focus:ring-[#002366] focus:border-transparent bg-slate-50 text-slate-900"
					/>
				</div>

				{/* Time Slots */}
				{selectedDate && (
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						className="bg-white border border-zinc-400 rounded-lg p-6"
					>
						<h3 className="font-semibold text-slate-900 mb-4">
							Available Times for{" "}
							{new Date(selectedDate).toLocaleDateString()}
						</h3>
						{availableTimeSlots.length > 0 ? (
							<div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
								{availableTimeSlots.map((slot, idx) => (
									<motion.button
										key={idx}
										onClick={() =>
											handleSelectTimeSlot(slot)
										}
										className={`p-3 rounded-lg border-2 font-medium transition-all text-sm ${
											selectedTimeSlot?.startTime ===
												slot.startTime &&
											selectedTimeSlot?.endTime ===
												slot.endTime
												? "border-[#002366] bg-[#002366] text-white shadow-lg shadow-[#002366]/20"
												: "border-zinc-400 bg-slate-50 text-slate-900 hover:border-[#002366]"
										}`}
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
									>
										<div className="text-xs text-slate-600 mb-1 font-normal">
											{selectedTimeSlot?.startTime ===
												slot.startTime &&
											selectedTimeSlot?.endTime ===
												slot.endTime
												? "text-white"
												: ""}
										</div>
										<div
											className={
												selectedTimeSlot?.startTime ===
													slot.startTime &&
												selectedTimeSlot?.endTime ===
													slot.endTime
													? "text-white"
													: "text-slate-900"
											}
										>
											{slot.startTime}
										</div>
										<div
											className={`text-xs ${
												selectedTimeSlot?.startTime ===
													slot.startTime &&
												selectedTimeSlot?.endTime ===
													slot.endTime
													? "text-white/80"
													: "text-slate-500"
											}`}
										>
											{slot.endTime}
										</div>
									</motion.button>
								))}
							</div>
						) : (
							<p className="text-slate-600">
								No available time slots for this date.
							</p>
						)}
					</motion.div>
				)}
			</div>
		</div>
	);
}

// Step 3: Confirmation & Invites
function Step3Confirmation({
	booking,
	onAddInvite,
	onRemoveInvite,
}: {
	booking: BookingStep;
	onAddInvite: (email: string) => void;
	onRemoveInvite: (email: string) => void;
}) {
	const [inviteEmail, setInviteEmail] = useState("");

	const handleAddInvite = () => {
		if (inviteEmail && inviteEmail.includes("@")) {
			onAddInvite(inviteEmail);
			setInviteEmail("");
		}
	};

	// Calculate cost
	const totalCost = useMemo(() => {
		if (!booking.timeSlot) return 0;
		const startTime = new Date(`2024-01-01 ${booking.timeSlot.startTime}`);
		const endTime = new Date(`2024-01-01 ${booking.timeSlot.endTime}`);
		const hours =
			(endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);
		return (
			hours *
			booking.rooms.reduce((sum, room) => sum + room.pricePerHour, 0)
		);
	}, [booking]);

	const hours = useMemo(() => {
		if (!booking.timeSlot) return 0;
		const startTime = new Date(`2024-01-01 ${booking.timeSlot.startTime}`);
		const endTime = new Date(`2024-01-01 ${booking.timeSlot.endTime}`);
		return (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);
	}, [booking]);

	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
			{/* Booking Details */}
			<div className="lg:col-span-2">
				<h2 className="text-xl font-bold mb-6 text-slate-900">
					Step 3: Confirmation
				</h2>

				{/* Booking Summary */}
				<div className="bg-white border border-zinc-400 rounded-lg p-6 mb-6">
					<h3 className="font-bold text-lg text-slate-900 mb-5">
						Booking Details
					</h3>

					{/* Date & Time */}
					<div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-zinc-400">
						<div>
							<p className="text-sm text-slate-600 flex items-center gap-2 mb-2">
								<Calendar
									size={16}
									className="text-[#002366]"
								/>{" "}
								Date
							</p>
							<p className="font-semibold text-lg text-slate-900">
								{booking.timeSlot &&
									new Date(
										booking.timeSlot.date,
									).toLocaleDateString()}
							</p>
						</div>
						<div>
							<p className="text-sm text-slate-600 flex items-center gap-2 mb-2">
								<Clock size={16} className="text-[#002366]" />{" "}
								Duration
							</p>
							<p className="font-semibold text-lg text-slate-900">
								{hours} hours
							</p>
						</div>
					</div>

					{/* Timeline */}
					<div className="mb-6 pb-6 border-b border-zinc-400">
						<p className="text-sm text-slate-600 mb-3 font-medium">
							Timeline
						</p>
						<div className="flex items-center gap-3">
							<span className="font-semibold text-[#002366]">
								{booking.timeSlot?.startTime}
							</span>
							<div className="flex-1 h-1 bg-linear-to-r from-[#002366] to-[#002366]/50 rounded-full" />
							<span className="font-semibold text-[#002366]">
								{booking.timeSlot?.endTime}
							</span>
						</div>
					</div>

					{/* Rooms */}
					<div className="mb-6 pb-6 border-b border-zinc-400">
						<p className="text-sm text-slate-600 mb-3 font-medium">
							Rooms
						</p>
						<div className="space-y-2">
							{booking.rooms.map((room) => (
								<div
									key={room._id}
									className="flex items-center justify-between bg-slate-50 p-3.5 rounded-md border border-zinc-400"
								>
									<span className="font-medium text-slate-900">
										Room {room.roomNumber}
									</span>
									<span className="text-sm text-slate-600 font-semibold">
										₱{room.pricePerHour}/hour
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Amenities */}
					<div>
						<p className="text-sm text-slate-600 mb-3 font-medium">
							Amenities Available
						</p>
						<div className="grid grid-cols-2 gap-2">
							{booking.rooms[0] &&
								Object.entries(booking.rooms[0].amenities).map(
									([key, value]) =>
										value && (
											<div
												key={key}
												className="flex items-center gap-2.5 text-sm text-slate-700"
											>
												<div className="w-2 h-2 rounded-full bg-emerald-600" />
												<span className="capitalize">
													{key}
												</span>
											</div>
										),
								)}
						</div>
					</div>
				</div>

				{/* Invite Members */}
				<div className="bg-white border border-zinc-400 rounded-lg p-6">
					<h3 className="font-bold text-lg text-slate-900 mb-5 flex items-center gap-2">
						<Users size={20} className="text-[#002366]" />
						Invite Members
					</h3>

					<div className="flex gap-2 mb-4">
						<input
							type="email"
							placeholder="Enter university email"
							value={inviteEmail}
							onChange={(e) => setInviteEmail(e.target.value)}
							onKeyPress={(e) =>
								e.key === "Enter" && handleAddInvite()
							}
							className="flex-1 px-3 py-2.5 border border-zinc-400 rounded-md focus:outline-none focus:ring-2 focus:ring-[#002366] focus:border-transparent bg-slate-50 text-slate-900 placeholder:text-slate-500"
						/>
						<motion.button
							onClick={handleAddInvite}
							className="bg-[#002366] text-white px-4 py-2.5 rounded-md font-semibold flex items-center gap-2 hover:bg-[#001a4d] transition-colors shadow-lg shadow-[#002366]/20"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							<Plus size={18} />
							Add
						</motion.button>
					</div>

					{/* Invited Members */}
					{booking.invites.length > 0 && (
						<div className="space-y-2">
							{booking.invites.map((email, idx) => (
								<motion.div
									key={idx}
									className="flex items-center justify-between bg-slate-50 p-3.5 rounded-md border border-zinc-400"
									whileHover={{ x: 2 }}
								>
									<span className="text-sm text-slate-900 font-medium">
										{email}
									</span>
									<motion.button
										onClick={() => onRemoveInvite(email)}
										className="text-slate-400 hover:text-red-500 transition-colors"
										whileHover={{ scale: 1.15 }}
									>
										<X size={18} />
									</motion.button>
								</motion.div>
							))}
						</div>
					)}
				</div>
			</div>

			{/* Cost Summary Card */}
			<motion.div
				className="bg-linear-to-br from-[#002366] via-[#002366] to-[#001a4d] text-white rounded-lg p-6 h-fit sticky top-5 shadow-xl shadow-[#002366]/20"
				whileHover={{ translateY: -2 }}
			>
				<h3 className="font-bold text-lg mb-5">Cost Summary</h3>

				<div className="space-y-3.5 mb-6 pb-6 border-b border-white/20">
					<div className="flex justify-between text-sm">
						<span className="text-white/80">Duration:</span>
						<span className="font-semibold">{hours} hours</span>
					</div>
					<div className="flex justify-between text-sm">
						<span className="text-white/80">Rooms:</span>
						<span className="font-semibold">
							{booking.rooms.length}
						</span>
					</div>
					<div className="flex justify-between text-sm">
						<span className="text-white/80">Members Invited:</span>
						<span className="font-semibold">
							{booking.invites.length}
						</span>
					</div>
				</div>

				<div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-5 border border-white/20">
					<p className="text-sm text-white/70 mb-2">Total Cost</p>
					<p className="text-4xl font-bold">
						₱{totalCost.toFixed(2)}
					</p>
				</div>

				<p className="text-xs text-white/60 text-center">
					Rate: ₱
					{booking.rooms.reduce(
						(sum, room) => sum + room.pricePerHour,
						0,
					)}
					/hour
				</p>
			</motion.div>
		</div>
	);
}

export default StudyRooms;
