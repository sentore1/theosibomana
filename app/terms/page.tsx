import Layout from '../components/Layout'

export default function TermsPage() {
  return (
    <Layout>
      <main style={{ fontFamily: 'Arial, sans-serif', width: '100%', overflowX: 'hidden' }}>
        <section style={{ background: '#111', padding: '80px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#4b5320', marginBottom: 16 }}>Legal</p>
          <h1 style={{ color: 'white', fontSize: 48, fontWeight: 900, lineHeight: 1.1 }}>Terms of <em style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontWeight: 400 }}>Use</em></h1>
          <div style={{ width: 80, height: 3, background: '#4b5320', margin: '20px auto 0' }} />
        </section>

        <section style={{ maxWidth: 760, margin: '0 auto', padding: '72px 40px 96px' }}>
          <p style={{ fontSize: 13, color: '#999', marginBottom: 48 }}>Effective date: 28 November 2026</p>
          <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 40 }}>
            Welcome to theogenesibo.com. By accessing or using this website, you agree to the following Terms of Use.
          </p>

          {[
            { title: '1. Purpose of the Website', body: 'This website serves as a personal and professional platform to share information about my background, work, initiatives, ideas, insights and other content.' },
            { title: '2. Intellectual Property', body: 'Unless otherwise stated, the content published on this website, including written materials, articles, photographs, branding and original ideas, is owned by me or used with appropriate authorization.\n\nContent may not be reproduced, distributed or commercially used without permission, except where permitted by applicable law.' },
            { title: '3. Use of Content', body: 'Content on this website is provided for general informational, educational and professional purposes. It does not automatically constitute professional, legal, financial, medical or other specialized advice.\n\nVisitors are responsible for how they interpret and use the information published.' },
            { title: '5. External Links', body: 'This website may contain links to other websites or platforms. These links are provided for convenience or informational purposes. I do not control and am not responsible for the content, policies or activities of third-party websites.' },
            { title: '6. Limitation of Liability', body: 'To the extent permitted by applicable law, I shall not be liable for loss or damage arising from the use of, or inability to use, this website or reliance on information published on it.' },
            { title: '7. Changes to These Terms', body: 'These Terms of Use may be updated from time to time. Updated terms will be published on this page.' },
            { title: '8. Applicable Law', body: 'These Terms shall be interpreted in accordance with applicable laws of the Republic of Rwanda, where applicable.' },
          ].map(s => (
            <div key={s.title} style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>{s.title}</h2>
              <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, whiteSpace: 'pre-line' }}>{s.body}</p>
            </div>
          ))}

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>4. Acceptable Use</h2>
            <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 12 }}>You agree not to:</p>
            <ul style={{ paddingLeft: 24, margin: 0 }}>
              {['Use this website for unlawful purposes.', 'Attempt to disrupt, damage or gain unauthorized access to the website.', 'Reproduce or misuse website content in violation of applicable rights.'].map(item => (
                <li key={item} style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 6 }}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 17, fontWeight: 900, marginBottom: 14 }}>9. Contact</h2>
            <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 8 }}>For questions regarding these Terms, contact:</p>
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
