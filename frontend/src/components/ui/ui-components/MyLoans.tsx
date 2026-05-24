import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";

interface Loan {
  _id: string;
  userId: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  borrowDate: string;
  dueDate: string;
  returnDate: string | null;
  status: "active" | "overdue" | "returned";
}

const loansData: Loan[] = [
  {
    _id: "loan-001",
    userId: "user-123",
    bookId: "book-001",
    bookTitle: "The Midnight Library",
    bookAuthor: "Matt Haig",
    borrowDate: "2026-05-01",
    dueDate: "2026-06-01",
    returnDate: null,
    status: "active",
  },
  {
    _id: "loan-002",
    userId: "user-123",
    bookId: "book-002",
    bookTitle: "Atomic Habits",
    bookAuthor: "James Clear",
    borrowDate: "2026-04-15",
    dueDate: "2026-05-15",
    returnDate: null,
    status: "overdue",
  },
  {
    _id: "loan-003",
    userId: "user-123",
    bookId: "book-003",
    bookTitle: "Dune",
    bookAuthor: "Frank Herbert",
    borrowDate: "2026-04-20",
    dueDate: "2026-05-20",
    returnDate: "2026-05-18",
    status: "returned",
  },
  {
    _id: "loan-004",
    userId: "user-123",
    bookId: "book-004",
    bookTitle: "The Great Gatsby",
    bookAuthor: "F. Scott Fitzgerald",
    borrowDate: "2026-05-05",
    dueDate: "2026-06-05",
    returnDate: null,
    status: "active",
  },
  {
    _id: "loan-005",
    userId: "user-123",
    bookId: "book-005",
    bookTitle: "Sapiens",
    bookAuthor: "Yuval Noah Harari",
    borrowDate: "2026-04-10",
    dueDate: "2026-05-10",
    returnDate: null,
    status: "overdue",
  },
  {
    _id: "loan-006",
    userId: "user-123",
    bookId: "book-006",
    bookTitle: "Project Hail Mary",
    bookAuthor: "Andy Weir",
    borrowDate: "2026-04-25",
    dueDate: "2026-05-25",
    returnDate: "2026-05-20",
    status: "returned",
  },
  {
    _id: "loan-007",
    userId: "user-123",
    bookId: "book-007",
    bookTitle: "1984",
    bookAuthor: "George Orwell",
    borrowDate: "2026-04-30",
    dueDate: "2026-05-30",
    returnDate: null,
    status: "active",
  },
  {
    _id: "loan-008",
    userId: "user-123",
    bookId: "book-008",
    bookTitle: "To Kill a Mockingbird",
    bookAuthor: "Harper Lee",
    borrowDate: "2026-05-08",
    dueDate: "2026-06-08",
    returnDate: null,
    status: "active",
  },
];

type TabType = "active" | "overdue" | "returned";

export function MyLoans() {
  const [activeTab, setActiveTab] = useState<TabType>("active");

  // Count loans by status
  const loanCounts = useMemo(() => {
    return {
      active: loansData.filter((loan) => loan.status === "active").length,
      overdue: loansData.filter((loan) => loan.status === "overdue").length,
      returned: loansData.filter((loan) => loan.status === "returned").length,
    };
  }, []);

  // Filter loans by active tab
  const filteredLoans = useMemo(() => {
    return loansData.filter((loan) => loan.status === activeTab);
  }, [activeTab]);

  const tabs: { label: string; value: TabType; icon: any; color: string }[] = [
    {
      label: "Active Loans",
      value: "active",
      icon: Clock,
      color: "text-blue-600",
    },
    {
      label: "Overdue",
      value: "overdue",
      icon: AlertCircle,
      color: "text-red-600",
    },
    {
      label: "Returned",
      value: "returned",
      icon: CheckCircle,
      color: "text-green-600",
    },
  ];

  return (
    <div className="max-w-[1480px] m-auto p-5">
      <h1 className="text-2xl poppins-semibold mb-6">My Loans</h1>

      {/* Tab Buttons */}
      <div className="flex gap-4 mb-8">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <motion.button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.value
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-900 hover:bg-gray-300"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconComponent size={18} />
              <span>{tab.label}</span>
              <span className="ml-2 bg-white/30 px-2 py-1 rounded text-sm">
                {tab.value === "active" && loanCounts.active}
                {tab.value === "overdue" && loanCounts.overdue}
                {tab.value === "returned" && loanCounts.returned}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Loans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLoans.length > 0 ? (
          filteredLoans.map((loan) => (
            <LoanCard key={loan._id} loan={loan} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No {activeTab} loans.</p>
          </div>
        )}
      </div>
    </div>
  );
}

interface LoanCardProps {
  loan: Loan;
}

function LoanCard({ loan }: LoanCardProps) {
  const isOverdue =
    loan.status === "overdue"
      ? new Date(loan.dueDate) < new Date()
      : false;

  const daysUntilDue = Math.ceil(
    (new Date(loan.dueDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const daysSinceBorrow = Math.floor(
    (new Date().getTime() - new Date(loan.borrowDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const getStatusBadge = () => {
    switch (loan.status) {
      case "active":
        return (
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
            whileHover={{ scale: 1.05 }}
          >
            <Clock size={14} />
            {daysUntilDue > 0 ? `${daysUntilDue} days left` : "Due Today"}
          </motion.div>
        );
      case "overdue":
        return (
          <motion.div
            className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium animate-pulse"
            whileHover={{ scale: 1.05 }}
          >
            <AlertCircle size={14} />
            {Math.abs(daysUntilDue)} days overdue
          </motion.div>
        );
      case "returned":
        return (
          <motion.div
            className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"
            whileHover={{ scale: 1.05 }}
          >
            <CheckCircle size={14} />
            Returned
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      className={`border rounded-lg p-6 transition-all ${
        loan.status === "overdue"
          ? "border-red-300 bg-red-50"
          : "border-gray-200 bg-white"
      } hover:shadow-lg`}
      whileHover={{ y: -5 }}
    >
      {/* Header with Badge */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
            {loan.bookTitle}
          </h3>
          <p className="text-sm text-gray-600">{loan.bookAuthor}</p>
        </div>
        {getStatusBadge()}
      </div>

      {/* Book Details */}
      <div className="space-y-3 mb-4 border-t border-b border-gray-200 py-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500 text-xs">Borrowed on</p>
            <p className="font-medium text-gray-900">
              {new Date(loan.borrowDate).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-xs">Due on</p>
            <p
              className={`font-medium ${
                isOverdue ? "text-red-600" : "text-gray-900"
              }`}
            >
              {new Date(loan.dueDate).toLocaleDateString()}
            </p>
          </div>
          {loan.returnDate && (
            <div>
              <p className="text-gray-500 text-xs">Returned on</p>
              <p className="font-medium text-gray-900">
                {new Date(loan.returnDate).toLocaleDateString()}
              </p>
            </div>
          )}
          <div>
            <p className="text-gray-500 text-xs">Days held</p>
            <p className="font-medium text-gray-900">{daysSinceBorrow} days</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      {loan.status === "active" && (
        <motion.button
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Renew Loan
        </motion.button>
      )}

      {loan.status === "overdue" && (
        <motion.button
          className="w-full bg-red-600 text-white py-2 rounded-lg font-medium text-sm hover:bg-red-700 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Return Book
        </motion.button>
      )}
    </motion.div>
  );
}

export default MyLoans;