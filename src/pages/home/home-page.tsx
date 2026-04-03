import { Header } from "@/widgets/header"

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="flex items-center justify-center p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Home page
        </h1>
      </main>
    </div>
  )
}

export { HomePage }
