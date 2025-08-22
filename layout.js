
export const metadata = {
  title: "HelpHub247",
  description: "AI Support Platform"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header style={{padding: '10px', borderBottom: '1px solid #ddd'}}>
          <img src="/logo.png" alt="Logo" style={{height:'40px', verticalAlign:'middle'}} />
          <span style={{marginLeft:'10px', fontWeight:'bold'}}>HelpHub247</span>
        </header>
        <main style={{padding:'20px'}}>{children}</main>
      </body>
    </html>
  );
}
