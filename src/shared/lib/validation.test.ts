import { describe, it, expect } from "vitest"
import {
  validate,
  required,
  minLength,
  hasUpperCase,
  hasLowerCase,
  hasNumber,
  hasSpecialChar,
} from "./validation"

describe("validation", () => {
  describe("required", () => {
    it("returns error for empty string", () => {
      expect(validate("", [required("Field")])).toBe("Field is required")
    })

    it("returns error for whitespace-only string", () => {
      expect(validate("   ", [required("Field")])).toBe("Field is required")
    })

    it("returns null for non-empty string", () => {
      expect(validate("hello", [required("Field")])).toBeNull()
    })
  })

  describe("minLength", () => {
    it("returns error when string is too short", () => {
      expect(validate("ab", [minLength("Login", 3)])).toBe(
        "Login must be at least 3 characters",
      )
    })

    it("returns null when string meets minimum length", () => {
      expect(validate("abc", [minLength("Login", 3)])).toBeNull()
    })
  })

  describe("hasUpperCase", () => {
    it("returns error when no uppercase letter", () => {
      expect(validate("abc", [hasUpperCase("Password")])).toBe(
        "Password must contain at least one uppercase letter",
      )
    })

    it("returns null when has uppercase letter", () => {
      expect(validate("Abc", [hasUpperCase("Password")])).toBeNull()
    })
  })

  describe("hasLowerCase", () => {
    it("returns error when no lowercase letter", () => {
      expect(validate("ABC", [hasLowerCase("Password")])).toBe(
        "Password must contain at least one lowercase letter",
      )
    })

    it("returns null when has lowercase letter", () => {
      expect(validate("ABc", [hasLowerCase("Password")])).toBeNull()
    })
  })

  describe("hasNumber", () => {
    it("returns error when no number", () => {
      expect(validate("abc", [hasNumber("Password")])).toBe(
        "Password must contain at least one number",
      )
    })

    it("returns null when has number", () => {
      expect(validate("abc1", [hasNumber("Password")])).toBeNull()
    })
  })

  describe("hasSpecialChar", () => {
    it("returns error when no special character", () => {
      expect(validate("abc1", [hasSpecialChar("Password")])).toBe(
        "Password must contain at least one special character",
      )
    })

    it("returns null when has special character", () => {
      expect(validate("abc1!", [hasSpecialChar("Password")])).toBeNull()
    })
  })

  describe("validate with multiple rules", () => {
    it("returns first failing rule error", () => {
      const rules = [required("Password"), minLength("Password", 8)]
      expect(validate("", rules)).toBe("Password is required")
    })

    it("returns null when all rules pass", () => {
      const rules = [required("Password"), minLength("Password", 3)]
      expect(validate("hello", rules)).toBeNull()
    })
  })
})
