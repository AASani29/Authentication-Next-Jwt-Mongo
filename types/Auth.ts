import { AuthUser } from 'next-jwt-auth'

export interface LoggedInUser extends AuthUser {
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'user'
  createdAt: string
}

