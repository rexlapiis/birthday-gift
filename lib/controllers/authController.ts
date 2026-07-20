import { supabase } from '@/lib/supabase'
import { AuthValidation, type LoginCredentials, type SignupCredentials, type AuthResponse } from '@/lib/models/auth'

export class AuthController {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const validation = AuthValidation.validateLoginCredentials(credentials)
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error
      }
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    })

    if (error) {
      return {
        success: false,
        error: error.message
      }
    }

    return {
      success: true,
      user: data.user ? {
        id: data.user.id,
        email: data.user.email!,
        created_at: data.user.created_at
      } : undefined
    }
  }

  static async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    const validation = AuthValidation.validateSignupCredentials(credentials)
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error
      }
    }

    const { data, error } = await supabase.auth.signUp({
      email: credentials.email,
      password: credentials.password,
    })

    if (error) {
      return {
        success: false,
        error: error.message
      }
    }

    return {
      success: true,
      user: data.user ? {
        id: data.user.id,
        email: data.user.email!,
        created_at: data.user.created_at
      } : undefined
    }
  }

  static async logout(): Promise<AuthResponse> {
    const { error } = await supabase.auth.signOut()

    if (error) {
      return {
        success: false,
        error: error.message
      }
    }

    return {
      success: true
    }
  }

  static async getCurrentUser() {
    const { data: { session }, error } = await supabase.auth.getSession()

    if (error || !session) {
      return null
    }

    return {
      id: session.user.id,
      email: session.user.email!,
      created_at: session.user.created_at
    }
  }
}
