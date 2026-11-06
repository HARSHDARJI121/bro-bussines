import React from "react";
import { Link } from "react-router-dom";

const AdminPage: React.FC = () => {
	const userRaw = typeof window !== "undefined" ? localStorage.getItem("user") : null;
	let user: any = null;
	try {
		user = userRaw ? JSON.parse(userRaw) : null;
	} catch (e) {
		user = null;
	}

	return (
		<div className="min-h-screen bg-background p-8">
			<div className="max-w-6xl mx-auto">
				<div className="flex items-center justify-between mb-6">
					<h1 className="text-3xl font-bold">Admin Dashboard</h1>
					<div className="flex items-center gap-4">
						<div className="text-sm text-muted-foreground">
							Signed in as {user?.name || user?.email || localStorage.getItem("adminUser") || "Admin"}
						</div>
						<button
							onClick={() => {
							localStorage.removeItem("adminAuth");
							localStorage.removeItem("adminUser");
							try { sessionStorage.removeItem("adminPass"); } catch (e) { }
							window.location.href = "/admin/login";
							}}
							className="text-sm text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
						>
							Logout
						</button>
					</div>
				</div>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<Link
						to="/admin/products"
						className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition"
					>
						<h3 className="text-lg font-semibold mb-2">Products</h3>
						<p className="text-sm text-muted-foreground">Create, edit or remove products.</p>
					</Link>

					<Link
						to="/admin/orders"
						className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition"
					>
						<h3 className="text-lg font-semibold mb-2">Orders</h3>
						<p className="text-sm text-muted-foreground">View and manage orders.</p>
					</Link>

					<Link
						to="/admin/users"
						className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition"
					>
						<h3 className="text-lg font-semibold mb-2">Users</h3>
						<p className="text-sm text-muted-foreground">Manage users and roles.</p>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default AdminPage;
