import Layout from '../components/Layout'

export default function PrivacyPage() {
  return (
    <Layout>
      <main style={{ fontFamily: 'Arial, sans-serif', width: '100%', overflowX: 'hidden' }}>
        <section style={{ background: '#111', padding: '80px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#4b5320', marginBottom: 16 }}>Legal</p>
          <h1 style={{ color: 'white', fontSize: 48, fontWeight: 900, lineHeight: 1.1 }}>Privacy <em style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontWeight: 400 }}>Policy</em></h1>
          <div style={{ width: 80, height: 3, background: '#4b5320', margin: '20px auto 0' }} />
        </section>

        <section style={{ maxWidth: 760, margin: '0 auto', padding: '72px 40px 96px' }}>
          <p style={{ fontSize: 13, color: '#999', marginBottom: 48 }}>Effective date: 28 November 2026</p>
          <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 40 }}>
            Welcome to theogenesibo.com. Your privacy matters. This Privacy Policy explains how information may be collected, used and protected when you visit this website.
          </p>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>1. Information We Collect</h2>
            <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15 }}>We may collect information you voluntarily provide through contact forms, emails or other communications, such as your name, email address and the content of your message. Basic technical information may also be collected when you visit the website.</p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>2. How We Use Information</h2>
            <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 12 }}>Information may be used to:</p>
            <ul style={{ paddingLeft: 24, margin: 0 }}>
              {['Respond to inquiries and messages.', 'Communicate with visitors.', 'Improve the website and its content.', 'Maintain website security and functionality.'].map(item => (
                <li key={item} style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 6 }}>{item}</li>
              ))}
            </ul>
          </div>

          {[
            { title: '3. Cookies and Third-Party Services', body: 'This website may use cookies or third-party services to support functionality, performance or analytics. Such services may process information in accordance with their own privacy policies.' },
            { title: '4. Sharing of Information', body: 'Personal information is not intended to be sold. Information may be shared with service providers who support website operations or where disclosure is required by law.' },
            { title: '5. Data Security', body: 'Reasonable measures are taken to protect information against unauthorized access, loss, misuse or disclosure. However, no internet-based system can guarantee absolute security.' },
            { title: '6. Your Privacy Rights', body: 'Subject to applicable law, you may request access to, correction of, deletion of, or other appropriate action regarding your personal information.' },
            { title: '7. External Links', body: 'This website may contain links to third-party websites. I am not responsible for their privacy practices or content.' },
            { title: '8. Updates', body: 'This Privacy Policy may be updated from time to time. Any updates will be published on this page.' },
          ].map(s => (
            <div key={s.title} style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>{s.title}</h2>
              <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15 }}>{s.body}</p>
            </div>
          ))}

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>9. Contact</h2>
            <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 8 }}>For privacy-related inquiries, please contact:</p>
            <p style={{ color: '#555', lineHeight: 2, fontSize: 15 }}>
              <strong>Theogene Sibomana</strong><br />
              Website: <a href="https://theogenesibo.com" style={{ color: '#4b5320' }}>https://theogenesibo.com</a><br />
              Email: <a href="mailto:hello@theogenesibo.com" style={{ color: '#4b5320' }}>hello@theogenesibo.com</a>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  )
}
