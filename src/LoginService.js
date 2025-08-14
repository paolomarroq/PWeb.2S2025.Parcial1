export async function Login({ clientCode, username, password }) {
  // En producción aquí llamarías a tu API.
  // Por ahora solo simulamos una promesa resuelta.
  return Promise.resolve({ ok: true, clientCode, username })
}