import { useNavigate } from "@tanstack/react-router"
import { LoginForm, useAuth } from "@/features/auth"

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLoginSuccess = () => {
    login()
    navigate({ to: "/" })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md dark:bg-gray-900 dark:shadow-gray-900">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
          Sign In
        </h1>
        <div className="flex justify-center">
          <LoginForm onSuccess={handleLoginSuccess} />
        </div>
      </div>
    </div>
  )
}

export { LoginPage }
