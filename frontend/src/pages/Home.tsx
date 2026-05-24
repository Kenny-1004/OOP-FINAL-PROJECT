//

import BookCard from "@/components/ui/ui-components/BookCard.tsx";
import NavBar from "@/components/ui/ui-components/NavBar.tsx";
import { useNavStore } from "@/hooks/navbar.hook.tsx";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Search, X } from "lucide-react";
import { MyLoans } from "@/components/ui/ui-components/MyLoans.tsx";
import { StudyRooms } from "@/components/ui/ui-components/SmartRooms.tsx";

interface BOOKRESPONSE {
	status: string;
	statusCode: number;
	message: string;
	data: BOOKDATA[];
}

type BOOKDATA = {
	_id: string;
	title: string;
	author: string;
	totalPages: number;
	description: string;
	category: string;
	content: string;
	available: number;
	total: number;
};

function Home() {
	const { activeNav } = useNavStore();
	return (
		<div className="w-full">
			<NavBar />

			<div className="max-w-[1480px] m-auto">
				{activeNav === "catalog" && (
					<>
						<CatalogPage />
					</>
				)}

				{activeNav === "loans" && (
					<>
						<MyLoans />
					</>
				)}

				{activeNav === "rooms" && (<>
					<StudyRooms/>
				</>)}
			</div>
		</div>
	);
}


function CatalogPage() {
	const [selectedCategory, setSelectedCategory] = useState<string>("all");
	const [searchQuery, setSearchQuery] = useState<string>("");

	const { data, isSuccess } = useQuery({
		queryKey: ["home-books"],
		queryFn: async (): Promise<BOOKRESPONSE> => {
			const response = await fetch("http://localhost:5006/books");

			const responseData = await response.json();
			if (!response.ok) {
				throw responseData;
			}

			return responseData;
		},
		staleTime: 1000 * 60 * 5,
	});

	// Get unique categories
	const categories = useMemo(() => {
		if (!isSuccess || !data) return [];
		const cats = Array.from(
			new Set(data.data.map((book) => book.category)),
		);
		return ["all", ...cats];
	}, [isSuccess, data]);

	// Filter books based on selected category AND search query
	const filteredBooks = useMemo(() => {
		if (!isSuccess || !data) return [];

		let filtered = data.data;

		// Filter by category
		if (selectedCategory !== "all") {
			filtered = filtered.filter(
				(book) => book.category === selectedCategory,
			);
		}

		// Filter by search query (title or author)
		if (searchQuery.trim() !== "") {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(book) =>
					book.title.toLowerCase().includes(query) ||
					book.author.toLowerCase().includes(query),
			);
		}

		return filtered;
	}, [selectedCategory, searchQuery, isSuccess, data]);

	const handleClearSearch = () => {
		setSearchQuery("");
	};

	return (
		<div className="mt-5 p-5">
			{/* Search Bar */}
			{isSuccess && data && (
				<div className="mb-6">
					<div className="relative mb-6">
						<Search
							className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
							size={20}
						/>
						<input
							type="text"
							placeholder="Search by title or author..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						{searchQuery && (
							<button
								onClick={handleClearSearch}
								className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
							>
								<X size={20} />
							</button>
						)}
					</div>

					{/* Filter Buttons */}
					<div className="mb-6">
						<h3 className="text-sm font-semibold mb-3">
							Filter by Category
						</h3>
						<div className="flex flex-wrap gap-2">
							{categories.map((category) => (
								<motion.button
									key={category}
									onClick={() =>
										setSelectedCategory(category)
									}
									className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize text-sm ${
										selectedCategory === category
											? "bg-blue-600 text-white"
											: "bg-gray-200 text-gray-900 hover:bg-gray-300"
									}`}
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									{category}
								</motion.button>
							))}
						</div>
						<p className="text-xs text-gray-500 mt-3">
							Showing {filteredBooks.length} of {data.data.length}{" "}
							books
						</p>
					</div>
				</div>
			)}

			{/* Books Grid */}
			<div className="grid grid-cols-4 gap-5">
				{isSuccess &&
					filteredBooks.map(
						(
							{
								title,
								author,
								description,
								total,
								totalPages,
								_id,
								category,
								available,
							},
							idx,
						) => (
							<BookCard
								key={_id}
								index={idx}
								title={title}
								author={author}
								description={description}
								total={total}
								totalPages={totalPages}
								_id={_id}
								category={category}
								available={available}
							/>
						),
					)}
			</div>

			{/* No results */}
			{isSuccess && filteredBooks.length === 0 && (
				<div className="text-center py-12">
					<p className="text-gray-500 text-lg">
						{searchQuery || selectedCategory !== "all"
							? "No books found matching your criteria."
							: "No books available."}
					</p>
				</div>
			)}
		</div>
	);
}

export default Home;
