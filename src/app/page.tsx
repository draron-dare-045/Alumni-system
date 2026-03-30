import Link from 'next/link';

export default function LandingPage() {
  return (
    <main style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      textAlign: 'center' 
    }}>
      <h1>University of Nairobi Alumni Portal</h1>
      <p>Connecting our past with our future.</p>
      <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
        <Link href="/login" style={{ padding: '10px 20px', background: '#004a99', color: 'white', borderRadius: '5px' }}>
          Login
        </Link>
        <Link href="/register" style={{ padding: '10px 20px', border: '1px solid #004a99', borderRadius: '5px' }}>
          Register
        </Link>
      </div>
    </main>
  );
}