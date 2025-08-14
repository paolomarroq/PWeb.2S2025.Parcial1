import { useMemo, useState } from 'react';
import { Login } from './LoginService';
import './LoginForm.css';

export default function LoginForm({ onLogin = Login }) {
  const [clientCode, setClientCode] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const isValid = useMemo(() => {
    return clientCode.trim() !== '' && username.trim() !== '' && password.trim() !== '';
  }, [clientCode, username, password]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    await onLogin({
      clientCode: clientCode.trim(),
      username: username.trim(),
      password,
    });
  }

  return (
    <div className="url-page">
      <div className="url-header">
        
        <div className="url-header-text">
          <h1 className="url-title">UNIVERSIDAD RAFAEL LANDIVAR</h1>
          <p className="url-subtitle">Identidad Jesuita en Guatemala</p>
        </div>
      </div>

      <main className="url-main">
        <form className="url-card" onSubmit={handleSubmit} noValidate>
          <h2 className="url-card-title">LOG IN</h2>

          {/* Código de cliente */}
          <div className="url-field">
            {/* Mantengo el label accesible exacto para que tu test siga pasando */}
            <label htmlFor="clientCode" className="url-label">
              <span className="sr-only">Código de cliente</span>
              <span aria-hidden="true">Código</span>
            </label>
            <div className="url-input-wrap">
              <input
                id="clientCode"
                name="clientCode"
                type="text"
                placeholder="Código"
                value={clientCode}
                onChange={(e) => setClientCode(e.target.value)}
                className="url-input"
                aria-label="Código de cliente"
              />
            </div>
          </div>

          {/* Usuario */}
          <div className="url-field">
            <label htmlFor="username" className="url-label">Usuario</label>
            <div className="url-input-wrap">
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="url-input"
              />
            </div>
          </div>

          {/* Contraseña */}
          <div className="url-field">
            <label htmlFor="password" className="url-label">Contraseña</label>
            <div className="url-input-wrap">
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='url-input'
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className={`url-button ${isValid ? 'is-enabled' : 'is-disabled'}`}
          >
            Iniciar sesión
          </button>

          
        </form>
      </main>
    </div>
  );
}
