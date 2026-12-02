
const API_BASE_URL = 'http://127.0.0.1:8000'

// User information returned by the backend
export interface User {
  id: number
  full_name: string
  email: string
  is_active: boolean
  created_at: string
}

// Authentication response
export interface AuthResponse {
  message: string
  access_token: string
  token_type: string
  user: User
}

// Store the authentication token
export function saveToken(token: string) {
  localStorage.setItem('socialscope_token', token)
}

// Retrieve the authentication token
export function getToken(): string | null {
  return localStorage.getItem('socialscope_token')
}

// Remove the authentication token
export function removeToken() {
  localStorage.removeItem('socialscope_token')
}

// Reusable API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken()

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Something went wrong.')
  }

  return data as T
}

// Register a new user
export async function registerUser(
  full_name: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  const result = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ full_name, email, password }),
  })

  saveToken(result.access_token)

  return result
}

// Log in an existing user
export async function loginUser(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const result = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  saveToken(result.access_token)

  return result
}

// Get the currently authenticated user
export async function getCurrentUser(): Promise<User> {
  return apiRequest<User>('/auth/me')
}

// Log out
export function logoutUser() {
  removeToken()
}

// ==============================
// CONTENT MANAGEMENT
// ==============================

export type ContentStatus = 'Draft' | 'Scheduled' | 'Published'

export interface ContentPost {
  id: number
  user_id: number
  title: string
  description: string | null
  platform: string
  status: ContentStatus
  content_type: string
  scheduled_at: string | null
  published_at: string | null
  media_url: string | null
  thumbnail_url: string | null
  created_at: string
  updated_at: string
}

export interface ContentPostCreate {
  title: string
  description?: string | null
  platform: string
  status?: ContentStatus
  content_type: string
  scheduled_at?: string | null
  published_at?: string | null
  media_url?: string | null
  thumbnail_url?: string | null
}

export type ContentPostUpdate = Partial<ContentPostCreate>

// ==============================
// CONTENT API FUNCTIONS
// ==============================

export async function getContentPosts(): Promise<ContentPost[]> {
  return apiRequest<ContentPost[]>('/content')
}

export async function getContentPost(
  postId: number,
): Promise<ContentPost> {
  return apiRequest<ContentPost>(`/content/${postId}`)
}

export async function createContentPost(
  content: ContentPostCreate,
): Promise<ContentPost> {
  return apiRequest<ContentPost>('/content', {
    method: 'POST',
    body: JSON.stringify(content),
  })
}

export async function updateContentPost(
  postId: number,
  content: ContentPostUpdate,
): Promise<ContentPost> {
  return apiRequest<ContentPost>(`/content/${postId}`, {
    method: 'PUT',
    body: JSON.stringify(content),
  })
}

export async function deleteContentPost(
  postId: number,
): Promise<void> {
  const token = getToken()

  const response = await fetch(`${API_BASE_URL}/content/${postId}`, {
    method: 'DELETE',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.detail || 'Could not delete content.')
  }
}