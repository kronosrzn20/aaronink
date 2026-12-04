// app/admin/login/page.tsx
'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Email o contraseña incorrectos');
      } else {
        router.push('/admin');
        router.refresh();
      }
    } catch (error) {
      setError('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="/assets/aistudio/logo.webp"
            alt="AaronInk Logo"
            className="w-20 h-20 mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-[#F4F1EA] uppercase">
            AARONINK
          </h1>
          <p className="text-[#A6A29A] text-sm mt-1">Panel de Administrador</p>
        </div>

        {/* Login Form */}
        <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-lg p-8">
          <h2 className="text-xl font-bold text-[#F4F1EA] mb-6">
            Iniciar Sesión
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#A6A29A] text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#050505] border border-[#1F1F1F] rounded-lg text-[#F4F1EA] focus:outline-none focus:border-[#E63946] transition-colors"
                placeholder="admin@aaronink.com"
                required
              />
            </div>

            <div>
              <label className="block text-[#A6A29A] text-sm font-medium mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#050505] border border-[#1F1F1F] rounded-lg text-[#F4F1EA] focus:outline-none focus:border-[#E63946] transition-colors"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-[#E63946] hover:bg-[#D62839] disabled:bg-[#E63946]/50 text-[#F4F1EA] font-bold rounded-lg transition-colors"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <p className="text-[#A6A29A] text-xs text-center mt-6">
            ¿Olvidaste tu contraseña? Contacta al desarrollador.
          </p>
        </div>
      </div>
    </div>
  );
}
