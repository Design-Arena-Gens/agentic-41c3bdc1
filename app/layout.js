export const metadata = {
  title: 'Nike - Just Do It',
  description: 'Nike official website - Shoes, clothing, and gear',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
