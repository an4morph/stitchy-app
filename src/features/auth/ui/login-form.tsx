import { TextInput, PasswordInput, Button } from "@/shared/ui"
import { useLoginForm } from "../model"

type LoginFormProps = {
  onSuccess: () => void
}

const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const { login, setLogin, password, setPassword, errors, handleSubmit } =
    useLoginForm(onSuccess)

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-4"
      noValidate
    >
      <TextInput
        label="Login"
        placeholder="Enter your login"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
        error={errors.login ?? undefined}
        autoComplete="username"
      />

      <PasswordInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password ?? undefined}
        autoComplete="current-password"
      />

      <Button type="submit" variant="primary" size="md">
        Sign In
      </Button>
    </form>
  )
}

export { LoginForm }
