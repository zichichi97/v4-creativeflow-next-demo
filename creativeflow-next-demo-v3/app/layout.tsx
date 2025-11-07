
import './globals.css'; import Link from 'next/link'; import { RoleSwitcher } from '@/components/role'; import { Nav } from '@/components/nav';
export default function RootLayout({ children }: { children: React.ReactNode }){
  return (<html lang="it"><body className="min-h-screen">
    <header className="flex items-center justify-between px-4 h-16 border-b border-white/20 bg-white/5 backdrop-blur">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-xl bg-[conic-gradient(at_50%_50%,theme(colors.neon1),theme(colors.neon2),theme(colors.accent),theme(colors.neon1))]" />
        <span className="font-bold">CreativeFlow</span><span className="text-sm opacity-80">/ Next Demo</span>
      </div>
      <RoleSwitcher />
    </header>
    <div className="grid md:grid-cols-[260px_1fr] gap-4 p-4">
      <Nav /><main className="card">{children}</main>
    </div></body></html>);
}
