import { Link } from "@tanstack/react-router"
import { ThemeToggleButton } from "@/features/theme-toggle"

const Header = () => {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
      <Link
        to="/"
        className="text-xl font-bold text-gray-900 dark:text-gray-100"
      >
        Stitchy
      </Link>
      <nav className="flex items-center gap-4">
        <Link
          to="/"
          className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 [&.active]:font-semibold [&.active]:text-gray-900 dark:[&.active]:text-gray-100"
        >
          Home
        </Link>
        <ThemeToggleButton />
      </nav>
    </header>
  )
}

export { Header }
