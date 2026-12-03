const TOKEN_KEY = (import.meta.env.TOKEN_KEY as string | undefined) ?? ''

export function getAuthToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token)
}

export function removeAuthToken(): void {
    localStorage.removeItem(TOKEN_KEY)
}