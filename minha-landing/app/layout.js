import "./globals.css";

import Link from "next/link";

export const metadata = {
  title: "Sistema EEEP",
};

export default function RootLayout({ children }) {

  return (

    <html lang="pt-BR">

      <body className="bg-gray-100">

        {/* NAVBAR */}
        <nav
          className="
            fixed
            top-0
            left-0
            w-full
            bg-green-900
            text-white
            shadow-lg
            z-50
          "
        >

          <div
            className="
              max-w-7xl
              mx-auto
              flex
              justify-between
              items-center
              p-4
            "
          >

            {/* LOGO */}
            <h1 className="font-bold text-xl">
              EEEP LBC
            </h1>

            {/* MENU */}
            <div className="space-x-6">

              <Link href="/">
                Início
              </Link>

              <Link href="/cadastro">
                Cadastro
              </Link>

              <Link href="/usuarios">
                Usuários
              </Link>

              <Link href="/dashboard">
                Dashboard
              </Link>

              <Link href="/login">
                Login
              </Link>

            </div>

          </div>

        </nav>

        {/* CONTEÚDO */}
        <main className="pt-20">

          {children}

        </main>

        {/* FOOTER */}
        <footer
          className="
            bg-green-950
            text-white
            text-center
            py-6
            mt-20
          "
        >

          © 2026 EEEP Lúcia Baltazar Costa

        </footer>

      </body>

    </html>
  );
}