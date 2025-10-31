import { NextRequest, NextResponse } from 'next/server'
import { findUserByEmail, verifyPassword } from '@/lib/users'
import { generateAccessToken, generateRefreshToken, getTokenExpiry } from '@/lib/jwt'
import { config } from '@/lib/config'
import { AuthResponse } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email and password are required' },
        { status: 400 }
      )
    }

    const user = await findUserByEmail(email)

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const isPasswordValid = await verifyPassword(email, password)
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const tokenPayload = {
      id: user.id,
      email: user.email,
      role: user.role,
    }

    const accessToken = generateAccessToken(tokenPayload)
    const refreshToken = generateRefreshToken(tokenPayload)

    const response: AuthResponse = {
      user,
      access: {
        token: accessToken,
        expiresAt: getTokenExpiry(config.accessTokenExpiry).toISOString(),
      },
      refresh: {
        token: refreshToken,
        expiresAt: getTokenExpiry(config.refreshTokenExpiry).toISOString(),
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

