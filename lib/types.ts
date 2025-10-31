export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'user'
  createdAt: string
}

export interface TokenPayload {
  id: string
  email: string
  role: string
}

export interface AuthResponse {
  user: User
  access: {
    token: string
    expiresAt: string
  }
  refresh: {
    token: string
    expiresAt: string
  }
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
}

