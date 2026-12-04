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
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError('Error al iniciar sesión');
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: 'url(/assets/aistudio/slider_h6_1_133626f3.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay oscuro SIN blur para mantener la imagen nítida */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Card de login - MÁS GRANDE Y PREMIUM */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 sm:p-12">
          {/* Logo y título */}
          <div className="text-center mb-10">
            {/* Logo del escorpión */}
            <div className="inline-flex items-center justify-center mb-6">
              <img 
                src="/assets/aistudio/logo.webp" 
                alt="AARONINK Logo"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-2xl"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#091426] mb-3 uppercase tracking-tight">
              AARONINK
            </h1>
            <p className="text-base text-[#45474c] font-semibold">
              Panel de Administración
            </p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-[#091426] mb-3 uppercase tracking-wider">
                Correo Electrónico
              </label>
              <div className="relative">
                <svg className="absolute left-4 top-4 w-5 h-5 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full pl-12 pr-4 py-4 border-2 border-[#e5e7eb] rounded-xl text-base font-semibold text-[#091426] placeholder-[#9ca3af] focus:ring-2 focus:ring-[#E63946] focus:border-[#E63946] outline-none transition-all"
                />
              </div>
            </div>

            {/* Contraseña */}
            <div>
              <label className="block text-xs font-bold text-[#091426] mb-3 uppercase tracking-wider">
                Contraseña
              </label>
              <div className="relative">
                <svg className="absolute left-4 top-4 w-5 h-5 text-[#45474c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 border-2 border-[#e5e7eb] rounded-xl text-base font-semibold text-[#091426] focus:ring-2 focus:ring-[#E63946] focus:border-[#E63946] outline-none transition-all"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-center gap-3">
                <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-red-700 font-bold">{error}</p>
              </div>
            )}

            {/* Botón */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E63946] hover:bg-[#D62839] text-white font-black py-5 rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-base shadow-xl hover:shadow-2xl"
            >
              {loading ? 'Iniciando Sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-[#6b7280] font-medium">
              Si no tienes credenciales, contacta al administrador
            </p>
          </div>
        </div>

        {/* Info adicional */}
        <div className="mt-8 text-center text-white text-sm font-semibold drop-shadow-lg">
          <p>© 2024 AaronInk. Todos los derechos reservados.</p>
        </div>
      </div>
    </div>
  );
}
