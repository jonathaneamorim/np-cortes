import './globals.css';

export const metadata = {
  title: 'NPCortes',
  description: 'Pagina dedicada a barbearia NPCortes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  )
}
