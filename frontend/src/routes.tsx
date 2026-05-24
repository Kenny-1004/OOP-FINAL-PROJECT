import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import Admin from "./pages/Admin.tsx";
import Librarian from "./pages/Librarian.tsx";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Home />,
	},
	{
		path: "/login",
		element: <Login />,
	},
	{
		path: "/admin",
		element: <Admin />,
	},
	{
		path: "/library",
		element: <Librarian />,
	},
]);
