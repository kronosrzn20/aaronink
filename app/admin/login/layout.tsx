// app/admin/login/layout.tsx
// Layout especial para login que NO verifica sesión

import SessionProvider from '@/components/SessionProvider';

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider session={null}>
      {children}
    </SessionProvider>
  );
}
