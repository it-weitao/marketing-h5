// cmd
export interface InitialAuthCmd { type: 'initial-auth-cmd', payload: { token?: string } }
export interface SilentLoginCmd { type: 'silent-login-cmd', payload: { code: string } }
export interface RegisterCmd { type: 'register-cmd', payload: { code: string, encryptedData: string, iv: string } }
export interface AuthSuccessCmd { type: 'auth-success-cmd', payload: { token: string } }
export interface LogoutCmd { type: 'logout-cmd' }
export type AuthCmd = InitialAuthCmd | SilentLoginCmd | RegisterCmd | LogoutCmd | AuthSuccessCmd

// event
export interface AuthSucceededEvent { type: 'auth-success-event', payload: { token: string } }
export interface LoginFailedEvent { type: 'login-failed-event', payload: { error?: string, visitingUrl?: string } }
export interface RegisterFailedEvent { type: 'register-failed-event', payload: { error?: string } }
export interface AuthExpiredEvent { type: 'auth-expired-event' }
export type AuthEvent = AuthSucceededEvent | LoginFailedEvent | RegisterFailedEvent | AuthExpiredEvent

// state
export interface UnauthenticatedState { type: 'unauthenticated', visitingUrl?: string }
export interface AuthenticatedState { type: 'authenticated', token: string }
export type AuthState = UnauthenticatedState | AuthenticatedState
