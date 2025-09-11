import clsx from "clsx";
import {
  Home as HomeIcon,
  LogOut as LogOutIcon,
  Moon as MoonIcon,
  Sun as SunIcon,
  UserPlus as UserPlusIcon,
  Users as UsersIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";

export default function Layout() {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const navItems = [
    { to: "/clients", label: "Clientes", icon: UsersIcon },
    { to: "/clients/new", label: "Novo Cliente", icon: UserPlusIcon },
    { to: "/users/new", label: "Novo Usuário", icon: HomeIcon },
  ];

  return (
    <div className="flex min-h-screen text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-900">
      <aside className="hidden md:flex flex-col w-56 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div
          className="px-6 py-4 text-2xl font-bold text-primary dark:text-primary-light hover:cursor-pointer"
          onClick={() => (window.location.href = "/")}
        >
          Admin
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <NavLink
                key={to}
                to={to}
                className={clsx(
                  "group flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                )}
              >
                <Icon
                  className={clsx(
                    "mr-3 h-5 w-5",
                    active
                      ? "text-white"
                      : "text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100"
                  )}
                />
                {label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="flex flex-col flex-1">
        <header className="flex items-center justify-between bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 shadow-sm">
          <div
            className="flex items-center gap-4 hover:cursor-pointer"
            onClick={() => (window.location.href = "/")}
          >
            <h1 className="text-lg font-semibold text-primary dark:text-primary-light">
              Portal Administrativo
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={toggleTheme}
              className="bg-transparent p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Alternar tema"
            >
              {theme === "dark" ? (
                <SunIcon className="w-5 h-5 text-yellow-400" />
              ) : (
                <MoonIcon className="w-5 h-5 text-gray-600" />
              )}
            </Button>
            {user && (
              <span className="hidden sm:block text-sm font-medium">
                {user.name}
              </span>
            )}
            <Button
              onClick={logout}
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-md"
            >
              <LogOutIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
