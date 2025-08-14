import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as LoginModule from './LoginService'
import LoginForm from './LoginForm'

describe('LoginForm', () => {
  test('1) El botón está deshabilitado al iniciar', () => {
    render(<LoginForm />)
    const button = screen.getByRole('button', { name: /iniciar sesión/i })
    expect(button).toBeDisabled()
  })

  test('2) El botón se habilita solo cuando los tres campos están completos', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)

    const clientInput = screen.getByLabelText(/código de cliente/i)
    const userInput = screen.getByLabelText(/usuario/i)
    const passInput = screen.getByLabelText(/contraseña/i)
    const button = screen.getByRole('button', { name: /iniciar sesión/i })

    // Llenar solo dos campos
    await user.type(clientInput, '123456')
    await user.type(userInput, 'jdoe')
    expect(button).toBeDisabled()

    // Completar el tercero
    await user.type(passInput, 'secret')
    expect(button).toBeEnabled()
  })

  test('3) Al hacer clic se llama a Login con los valores correctos', async () => {
    const user = userEvent.setup()
    const spy = jest.spyOn(LoginModule, 'Login').mockResolvedValue({ ok: true })


    render(<LoginForm />)

    const clientInput = screen.getByLabelText(/código de cliente/i)
    const userInput = screen.getByLabelText(/usuario/i)
    const passInput = screen.getByLabelText(/contraseña/i)
    const button = screen.getByRole('button', { name: /iniciar sesión/i })

    await user.type(clientInput, '  987654  ') // con espacios para verificar trim
    await user.type(userInput, '  maria  ')
    await user.type(passInput, 'claveSegura')

    await user.click(button)

    expect(spy).toHaveBeenCalledTimes(1)
    expect(spy).toHaveBeenCalledWith({
      clientCode: '987654',
      username: 'maria',
      password: 'claveSegura',
    })
  })
})

