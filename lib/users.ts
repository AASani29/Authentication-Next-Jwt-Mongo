import connectDB from './db'
import UserModel from './models/User'
import { User, RegisterData } from './types'

export const findUserByEmail = async (email: string): Promise<User | null> => {
  await connectDB()
  const user = await UserModel.findOne({ email }).lean()

  if (!user) return null

  return {
    id: user._id.toString(),
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
  }
}

export const findUserById = async (id: string): Promise<User | null> => {
  await connectDB()
  const user = await UserModel.findById(id).lean()

  if (!user) return null

  return {
    id: user._id.toString(),
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
  }
}

export const verifyPassword = async (email: string, password: string): Promise<boolean> => {
  await connectDB()
  const user = await UserModel.findOne({ email })

  if (!user) return false

  return user.comparePassword(password)
}

export const createUser = async (data: RegisterData): Promise<User> => {
  await connectDB()

  // Check if user already exists
  const existingUser = await UserModel.findOne({ email: data.email })
  if (existingUser) {
    throw new Error('User already exists')
  }

  // Create new user
  const newUser = await UserModel.create({
    email: data.email,
    password: data.password, // Will be hashed by pre-save hook
    firstName: data.firstName,
    lastName: data.lastName,
    role: 'user',
  })

  return {
    id: newUser._id.toString(),
    email: newUser.email,
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    role: newUser.role,
    createdAt: newUser.createdAt.toISOString(),
  }
}

// Seed initial users (run once)
export const seedUsers = async () => {
  await connectDB()

  const adminExists = await UserModel.findOne({ email: 'admin@example.com' })
  if (!adminExists) {
    await UserModel.create({
      email: 'admin@example.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
    })
  }

  const userExists = await UserModel.findOne({ email: 'user@example.com' })
  if (!userExists) {
    await UserModel.create({
      email: 'user@example.com',
      password: 'user123',
      firstName: 'John',
      lastName: 'Doe',
      role: 'user',
    })
  }
}

