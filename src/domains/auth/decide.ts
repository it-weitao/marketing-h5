import type { AuthCmd, AuthEvent, AuthState, InitialAuthCmd } from './type'
import { match } from 'ts-pattern'

const ALREADY_AUTHENTICATED_ERROR = new Error('already authenticated')

export function AuthDecide(state: AuthState, cmd: AuthCmd): AuthEvent[] | Error {
  return match(cmd.type)
    .with('initial-auth-cmd', () => {
      const { payload: { token = '' } } = cmd as InitialAuthCmd
      return token.length ? [] : [{ type: 'auth-success-event' as const, payload: { token } }]
    })
    .with('silent-login-cmd', () => {
      if (state.type === 'authenticated')
        return ALREADY_AUTHENTICATED_ERROR
      return []
    })
    .otherwise(() => new Error('invalid command'))
}
