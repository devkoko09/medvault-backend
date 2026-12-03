import bcrypt from 'bcryptjs'
import User from '../models/user.model.js'
import { setAuthCookie, clearAuthCookie, publicUser } from '../utils/token.js'

export async function login(req, res) {
  try {
    const { email, password } = req.body
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() })
    const ok = user && (await bcrypt.compare(password, user.password))
    if (!ok) return res.status(401).json({ message: 'Invalid email or password' })

    setAuthCookie(res, user)
    res.json(publicUser(user))
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Something went wrong' })
  }
}

export function logout(req, res) {
  clearAuthCookie(res)
  res.json({ message: 'Logged out' })
}

export function me(req, res) {
  res.json(publicUser(req.user))
}