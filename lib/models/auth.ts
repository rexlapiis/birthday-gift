export interface User {
  id: string
  email: string
  created_at?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  email: string
  password: string
  confirmPassword: string
}

export interface AuthResponse {
  success: boolean
  error?: string
  user?: User
}

export class AuthValidation {
  static validateEmail(email: string): { valid: boolean; error?: string } {
    if (!email) {
      return { valid: false, error: 'Email is required' }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return { valid: false, error: 'Invalid email format' }
    }

    return { valid: true }
  }

  static validatePassword(password: string): { valid: boolean; error?: string } {
    if (!password) {
      return { valid: false, error: 'Password is required' }
    }

    if (password.length < 6) {
      return { valid: false, error: 'Password must be at least 6 characters' }
    }

    return { valid: true }
  }

  static validatePasswordMatch(password: string, confirmPassword: string): { valid: boolean; error?: string } {
    if (password !== confirmPassword) {
      return { valid: false, error: 'Passwords do not match' }
    }

    return { valid: true }
  }

  static validateLoginCredentials(credentials: LoginCredentials): { valid: boolean; error?: string } {
    const emailValidation = this.validateEmail(credentials.email)
    if (!emailValidation.valid) {
      return emailValidation
    }

    const passwordValidation = this.validatePassword(credentials.password)
    if (!passwordValidation.valid) {
      return passwordValidation
    }

    return { valid: true }
  }

  static validateSignupCredentials(credentials: SignupCredentials): { valid: boolean; error?: string } {
    const emailValidation = this.validateEmail(credentials.email)
    if (!emailValidation.valid) {
      return emailValidation
    }

    const passwordValidation = this.validatePassword(credentials.password)
    if (!passwordValidation.valid) {
      return passwordValidation
    }

    const matchValidation = this.validatePasswordMatch(credentials.password, credentials.confirmPassword)
    if (!matchValidation.valid) {
      return matchValidation
    }

    return { valid: true }
  }
}
