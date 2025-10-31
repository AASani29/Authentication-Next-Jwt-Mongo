'use client'

import { useJWTAuthContext } from '@/config/Auth'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const { user, logout, isLoading } = useJWTAuthContext()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  if (isLoading) {
    return (
      <div className="container">
        <div className="card">Loading...</div>
      </div>
    )
  }

  if (!user) {
    router.push('/login')
    return null
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1>Dashboard</h1>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>User Profile</h2>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <div>
              <strong>ID:</strong> {user.id}
            </div>
            <div>
              <strong>Name:</strong> {user.firstName} {user.lastName}
            </div>
            <div>
              <strong>Email:</strong> {user.email}
            </div>
            <div>
              <strong>Role:</strong>{' '}
              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  background: user.role === 'admin' ? '#e3f2fd' : '#f3e5f5',
                  color: user.role === 'admin' ? '#1976d2' : '#7b1fa2',
                  fontSize: '0.875rem',
                  fontWeight: 'bold',
                }}
              >
                {user.role}
              </span>
            </div>
            <div>
              <strong>Member Since:</strong> {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="success">✅ Successfully authenticated! JWT tokens are being managed automatically.</div>
      </div>
    </div>
  )
}
