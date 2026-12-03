'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

type Book = {
  id: number
  title: string
  author: string
  description: string
  cover_url: string
  price: string
  buy_links: { store: string; url: string }[]
  published: boolean
  created_at: string
}

type BuyLink = { store: string; url: string }

const emptyForm = { title: '', author: '', description: '', cover_url: '', price: '', buy_links: '[]', published: true }

const ADMIN_EMAIL = 'theogenesiboo@gmail.com'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [pwErr, setPwErr] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  const [books, setBooks] = useState<Book[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState<number | null>(null)
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState<'books' | 'subscribers' | 'articles' | 'landing' | 'footer'>('books')
  const [subscribers, setSubscribers] = useState<{ id: number; name: string; email: string; type: string; created_at: string }[]>([])
  const [articles, setArticles] = useState<{ id: number; tag: string; title: string; excerpt: string; content: string; published: boolean; created_at: string }[]>([])
  const [articleForm, setArticleForm] = useState({ tag: '', title: '', excerpt: '', content: '', published: true })
  const [articleEditId, setArticleEditId] = useState<number | null>(null)
  const [articleMsg, setArticleMsg] = useState('')
  const [articleLoading, setArticleLoading] = useState(false)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [buyLinks, setBuyLinks] = useState<BuyLink[]>([{ store: '', url: '' }])

  // Landing CMS state
  type CMS = Record<string, string>
  const cmsDefaults: CMS = {
    hero_title: 'Theogene Sibomana',
    hero_subtitle: 'Ideas. Leadership. Impact.',
    hero_description: 'Building ideas, developing people, and creating practical solutions for sustainable growth.',
    hero_bg_image: '/city of kigali.jpg',
    hero_profile_image: '/Theo profile image.png',
    about_profile_image: '/Theo profile image - Copy.png',
    about_title: 'ABOUT Theogene SIBOMANA',
    about_text1: 'I am an entrepreneur, author and educator, passionate about empowering people, strengthening institutions and promoting wealth creation through knowledge.',
    about_text2: 'Through Igeno Gate Rwanda and Wealth School Africa, I contribute to care & family wellbeing and wealth education — building a more educated, healthy and prosperous Africa.',
    desc_heading: 'Discover the work and ideas shaping a prosperous Africa.',
    desc_body: 'Building ideas, developing people, and creating practical solutions for sustainable growth. Through entrepreneurship, authorship and education, Theogene Sibomana empowers individuals and institutions across Africa to create lasting wealth and impact.',
    quote_text1: '',
    quote_text2: '',
    books_heading: 'EXPLORE books & resources FROM THEOGENE SIBOMANA',
    order_cta_heading: 'EXPLORE books and resources FROM THEOGENE SIBOMANA',
    order_cta_body: 'All readers get exclusive access to Theogene Sibomana\'s wealth-building resources and community.',
    steps_heading: '3 WAYS TO ENGAGE WITH Theogene SIBOMANA\'S WORK',
    steps_label1: 'Read his books',
    steps_label2: 'Join Wealth School Africa',
    steps_label3: 'Partner with Igeno Gate Rwanda',
    book_tour_heading: 'BOOKS & Publications BY THEOGENE',
    book_tour_body: "Get your copy of Theogene Sibomana's books and start your journey toward wealth, leadership and impact. Register your interest now!",
    newsletter_heading: "GET Theogene Sibomana's IDEAS & INSIGHTS",
    newsletter_body: 'Monthly, Theogene shares practical insights on leadership, wealth creation and personal growth. Join the journey toward a more educated, healthy and prosperous Africa!',
    footer_tagline: 'Ready to build ideas that create lasting impact?',
    footer_cta: "Let's make it happen. Connect with me today!",
    footer_email: 'hello@theogenesibo.com',
    footer_website: 'theogenesibo.com',
    footer_copyright: '© 2026 Theogene Sibomana. All rights reserved. | theogenesibo.com',
    // About page
    about_hero_title: 'Theogene Sibomana',
    about_bio_image: '/Theo profile image.png',
    about_bio_heading: 'Entrepreneur. Author. Educator.',
    about_bio_p1: 'I am an entrepreneur, author and educator, passionate about empowering people, strengthening institutions and promoting wealth creation through knowledge.',
    about_bio_p2: 'Through Igeno Gate Rwanda and Wealth School Africa, I contribute to care & family wellbeing and wealth education — building a more educated, healthy and prosperous Africa.',
    about_bio_p3: 'My mission is simple: to build ideas, develop people, and create practical solutions for sustainable growth across the African continent.',
    about_values_heading: 'What Drives Me',
    about_value1_title: 'Ideas',
    about_value1_desc: 'Every transformation begins with a bold idea. I believe in the power of knowledge to change lives.',
    about_value2_title: 'Leadership',
    about_value2_desc: 'Strong leaders build strong communities. I invest in developing leaders at every level.',
    about_value3_title: 'Impact',
    about_value3_desc: 'Sustainable growth requires practical action. I create solutions that make a real difference.',
    // My Work page
    mywork_hero_title: 'Initiatives & Impact',
    mywork_intro: 'Through two flagship initiatives, I work to empower individuals, strengthen families and build wealth across Africa.',
    mywork_org1_name: 'Igeno Gate Rwanda',
    mywork_org1_tagline: 'Care. Train. Support.',
    mywork_org1_desc: 'Igeno Gate Rwanda is dedicated to family wellbeing, care and community support. We work with families to strengthen their foundations — emotionally, physically and socially — so they can thrive together.',
    mywork_org1_pillars: 'Family Care,Community Training,Wellbeing Support',
    mywork_org1_image: '/Theo profile image.png',
    mywork_org2_name: 'Wealth School Africa (WSA)',
    mywork_org2_tagline: 'Learn. Grow. Prosper.',
    mywork_org2_desc: 'Wealth School Africa equips individuals with the knowledge, tools and mindset to build lasting financial freedom. Through books, workshops and education programs, WSA is transforming how Africa thinks about wealth.',
    mywork_org2_pillars: 'Financial Education,Wealth Building,Entrepreneurship',
    mywork_org2_image: '/Books/book1.jpg',
    // Contact page
    contact_hero_title: "Let's Connect",
    contact_heading: 'Get in Touch',
    contact_intro: "Whether you have a speaking request, collaboration idea, book inquiry or just want to connect — I'd love to hear from you.",
    contact_email: 'hello@theogenesibo.com',
    contact_website: 'theogenesibo.com',
    contact_location: 'Rwanda, Africa',
  }
  const [cmsData, setCmsData] = useState<CMS>(cmsDefaults)
  const [cmsMsg, setCmsMsg] = useState('')
  const [cmsLoading, setCmsLoading] = useState(false)
  const [cmsImageUploading, setCmsImageUploading] = useState<string | null>(null)

  // FAQ state
  const [faqList, setFaqList] = useState<{ id: number; question: string; answer: string; sort_order: number }[]>([])
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', sort_order: 0 })
  const [faqEditId, setFaqEditId] = useState<number | null>(null)
  const [faqMsg, setFaqMsg] = useState('')

  // Footer Settings state
  type FooterSettings = {
    tagline_line1: string
    tagline_line2: string
    cta_line1: string
    cta_line2: string
    section_title: string
    website: string
    email: string
    role_line1: string
    role_line2: string
    linkedin_url: string
    facebook_url: string
    instagram_url: string
    twitter_url: string
    youtube_url: string
    tiktok_url: string
    copyright_text: string
  }
  const [footerSettings, setFooterSettings] = useState<FooterSettings>({
    tagline_line1: '',
    tagline_line2: '',
    cta_line1: '',
    cta_line2: '',
    section_title: '',
    website: '',
    email: '',
    role_line1: '',
    role_line2: '',
    linkedin_url: '',
    facebook_url: '',
    instagram_url: '',
    twitter_url: '',
    youtube_url: '',
    tiktok_url: '',
    copyright_text: '',
  })
  const [footerMsg, setFooterMsg] = useState('')
  const [footerLoading, setFooterLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user?.email === ADMIN_EMAIL) setAuthed(true)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(session?.user?.email === ADMIN_EMAIL)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => { if (authed) { fetchBooks(); fetchSubscribers(); fetchArticles(); fetchLanding(); fetchFaqs(); fetchFooterSettings() } }, [authed])

  async function fetchFaqs() {
    const { data } = await supabase.from('faqs').select('*').order('sort_order')
    if (data) setFaqList(data)
  }

  async function fetchFooterSettings() {
    const { data } = await supabase.from('footer_settings').select('*').eq('id', 1).single()
    if (data) setFooterSettings(data)
  }

  async function handleFooterSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFooterLoading(true)
    setFooterMsg('')
    const { error } = await supabase.from('footer_settings').update(footerSettings).eq('id', 1)
    if (error) {
      setFooterMsg('Error saving footer settings.')
      console.error(error)
    } else {
      setFooterMsg('Footer settings saved!')
    }
    setFooterLoading(false)
    setTimeout(() => setFooterMsg(''), 4000)
  }

  async function handleFaqSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { question: faqForm.question, answer: faqForm.answer || null, sort_order: faqForm.sort_order }
    if (faqEditId) {
      await supabase.from('faqs').update(payload).eq('id', faqEditId)
    } else {
      await supabase.from('faqs').insert(payload)
    }
    setFaqForm({ question: '', answer: '', sort_order: 0 })
    setFaqEditId(null)
    setFaqMsg(faqEditId ? 'FAQ updated!' : 'FAQ added!')
    setTimeout(() => setFaqMsg(''), 3000)
    fetchFaqs()
  }

  async function deleteFaq(id: number) {
    if (!confirm('Delete this FAQ?')) return
    await supabase.from('faqs').delete().eq('id', id)
    fetchFaqs()
  }

  async function fetchLanding() {
    const { data } = await supabase.from('landing_content').select('key,value')
    if (data?.length) {
      setCmsData(prev => {
        const map = { ...prev }
        data.forEach(({ key, value }: { key: string; value: string }) => { map[key] = value })
        return map
      })
    }
  }

  async function saveCmsField(key: string, value: string) {
    const { error } = await supabase.from('landing_content').upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' })
    return error
  }

  async function handleCmsSubmit(e: React.FormEvent) {
    e.preventDefault()
    setCmsLoading(true)
    setCmsMsg('')
    const entries = Object.entries(cmsData).filter(([, value]) => value !== undefined)
    let hasError = false
    for (const [key, value] of entries) {
      const error = await saveCmsField(key, value)
      if (error) { hasError = true; console.error('CMS save error:', key, error.message) }
    }
    setCmsMsg(hasError ? 'Some fields failed to save. Check console.' : 'All changes saved!')
    setCmsLoading(false)
    setTimeout(() => setCmsMsg(''), 4000)
  }

  async function handleCmsImageUpload(fieldKey: string, file: File) {
    setCmsImageUploading(fieldKey)
    const ext = file.name.split('.').pop()
    const path = `landing/${fieldKey}-${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('book-covers').upload(path, file)
    if (error) { setCmsMsg('Image upload failed: ' + error.message); setCmsImageUploading(null); return }
    const { data: urlData } = supabase.storage.from('book-covers').getPublicUrl(path)
    setCmsData(prev => ({ ...prev, [fieldKey]: urlData.publicUrl }))
    await saveCmsField(fieldKey, urlData.publicUrl)
    setCmsImageUploading(null)
    setCmsMsg('Image uploaded!')
    setTimeout(() => setCmsMsg(''), 3000)
  }

  async function fetchBooks() {
    const { data } = await supabase.from('books').select('*').order('created_at', { ascending: false })
    if (data) setBooks(data)
  }

  async function fetchSubscribers() {
    const { data } = await supabase.from('subscribers').select('*').order('created_at', { ascending: false })
    if (data) setSubscribers(data)
  }

  async function fetchArticles() {
    const { data } = await supabase.from('articles').select('*').order('created_at', { ascending: false })
    if (data) setArticles(data)
  }

  async function handleArticleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setArticleLoading(true)
    const payload = { tag: articleForm.tag, title: articleForm.title, excerpt: articleForm.excerpt, content: articleForm.content, published: articleForm.published }
    if (articleEditId) {
      const { error } = await supabase.from('articles').update(payload).eq('id', articleEditId)
      setArticleMsg(error ? 'Error updating.' : 'Article updated!')
    } else {
      const { error } = await supabase.from('articles').insert(payload)
      setArticleMsg(error ? 'Error adding.' : 'Article published!')
    }
    setArticleForm({ tag: '', title: '', excerpt: '', content: '', published: true })
    setArticleEditId(null)
    setArticleLoading(false)
    fetchArticles()
  }

  async function deleteArticle(id: number) {
    if (!confirm('Delete this article?')) return
    await supabase.from('articles').delete().eq('id', id)
    fetchArticles()
  }

  function startEditArticle(a: typeof articles[0]) {
    setArticleEditId(a.id)
    setArticleForm({ tag: a.tag, title: a.title, excerpt: a.excerpt, content: a.content, published: a.published })
    setArticleMsg('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    let cover_url = form.cover_url
    if (coverFile) {
      const ext = coverFile.name.split('.').pop()
      const path = `${Date.now()}.${ext}`
      const { error: upErr } = await supabase.storage.from('book-covers').upload(path, coverFile)
      if (upErr) { setMsg(`Image upload failed: ${upErr.message}`); setLoading(false); return }
      const { data: urlData } = supabase.storage.from('book-covers').getPublicUrl(path)
      cover_url = urlData.publicUrl
    }
    const buy_links = buyLinks.filter(l => l.store || l.url)
    const payload = { title: form.title, author: form.author, description: form.description, cover_url, price: form.price, buy_links, published: form.published }
    if (editId) {
      const { error } = await supabase.from('books').update(payload).eq('id', editId)
      setMsg(error ? 'Error updating.' : 'Book updated!')
    } else {
      const { error } = await supabase.from('books').insert(payload)
      setMsg(error ? 'Error adding.' : 'Book added!')
    }
    setForm(emptyForm); setCoverFile(null); setCoverPreview(''); setBuyLinks([{ store: '', url: '' }]); setEditId(null); setLoading(false); fetchBooks()
  }

  function startEdit(book: Book) {
    setEditId(book.id)
    setForm({ title: book.title, author: book.author, description: book.description, cover_url: book.cover_url, price: book.price || '', buy_links: '[]', published: book.published })
    setCoverFile(null)
    setCoverPreview(book.cover_url || '')
    setBuyLinks(book.buy_links?.length ? book.buy_links : [{ store: '', url: '' }])
    setMsg('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteBook(id: number) {
    if (!confirm('Delete this book?')) return
    await supabase.from('books').delete().eq('id', id)
    fetchBooks()
  }

  // LOGIN SCREEN
  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', borderRadius: 16, padding: '48px 40px', width: '100%', maxWidth: 380, boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
          <form onSubmit={async e => {
            e.preventDefault()
            setLoginLoading(true)
            const { data, error } = await supabase.auth.signInWithPassword({ email, password: pw })
            setLoginLoading(false)
            if (error || data.user?.email !== ADMIN_EMAIL) {
              await supabase.auth.signOut()
              setPwErr('Invalid email or password.')
            } else {
              setAuthed(true)
              setPwErr('')
            }
          }}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, outline: 'none', marginBottom: 12, boxSizing: 'border-box' }}
              autoFocus
            />
            <input
              type="password"
              placeholder="Password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              style={{ width: '100%', padding: '12px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, outline: 'none', marginBottom: 12, boxSizing: 'border-box' }}
            />
            {pwErr && <p style={{ color: 'red', fontSize: 13, marginBottom: 10 }}>{pwErr}</p>}
            <button type="submit" disabled={loginLoading} style={{ width: '100%', background: '#4b5320', color: '#fff', fontWeight: 900, padding: '12px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, letterSpacing: '0.08em', opacity: loginLoading ? 0.6 : 1 }}>
              {loginLoading ? 'Signing in...' : 'LOGIN →'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  // CMS DASHBOARD
  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div style={{ background: '#111', color: 'white', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>Theogene Sibomana — CMS</span>
          <a href="/" style={{ color: '#34d399', fontSize: 13, textDecoration: 'none' }}>← View Site</a>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => setTab('books')} style={{ padding: '7px 18px', borderRadius: 6, fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', background: tab === 'books' ? '#34d399' : '#374151', color: tab === 'books' ? '#000' : '#fff' }}>Books</button>
          <button onClick={() => setTab('articles')} style={{ padding: '7px 18px', borderRadius: 6, fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', background: tab === 'articles' ? '#34d399' : '#374151', color: tab === 'articles' ? '#000' : '#fff' }}>Articles</button>
          <button onClick={() => setTab('subscribers')} style={{ padding: '7px 18px', borderRadius: 6, fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', background: tab === 'subscribers' ? '#34d399' : '#374151', color: tab === 'subscribers' ? '#000' : '#fff' }}>Subscribers</button>
          <button onClick={() => setTab('landing')} style={{ padding: '7px 18px', borderRadius: 6, fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', background: tab === 'landing' ? '#34d399' : '#374151', color: tab === 'landing' ? '#000' : '#fff' }}>Landing Page</button>
          <button onClick={() => setTab('footer')} style={{ padding: '7px 18px', borderRadius: 6, fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer', background: tab === 'footer' ? '#34d399' : '#374151', color: tab === 'footer' ? '#000' : '#fff' }}>Footer</button>
          <button onClick={async () => { await supabase.auth.signOut(); setAuthed(false) }} style={{ padding: '7px 14px', borderRadius: 6, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer', background: '#ef4444', color: 'white', marginLeft: 8 }}>Logout</button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
        {tab === 'books' && (
          <>
            {/* Form */}
            <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px', marginBottom: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 24, marginTop: 0 }}>{editId ? 'Edit Book' : 'Add New Book'}</h2>
              {msg && <p style={{ color: '#16a34a', fontWeight: 700, fontSize: 13, marginBottom: 16 }}>{msg}</p>}
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Title *</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Author *</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} required />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Description</label>
                  <textarea rows={3} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'none', fontFamily: 'Arial, sans-serif' }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Cover Image</label>
                    <input type="file" accept="image/*" onChange={e => {
                      const file = e.target.files?.[0] || null
                      setCoverFile(file)
                      setCoverPreview(file ? URL.createObjectURL(file) : '')
                    }} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '8px 14px', fontSize: 13, outline: 'none', cursor: 'pointer' }} />
                    {coverPreview && <img src={coverPreview} alt="preview" style={{ width: 60, height: 80, objectFit: 'cover', borderRadius: 6, marginTop: 6 }} />}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Price (e.g. RWF 5,000)</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} placeholder="e.g. RWF 5,000" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Buy Links</label>
                  {buyLinks.map((link, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: 8, alignItems: 'center' }}>
                      <input placeholder="Store (e.g. Amazon)" value={link.store} onChange={e => { const u = [...buyLinks]; u[i].store = e.target.value; setBuyLinks(u) }} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }} />
                      <input placeholder="URL (https://...)" value={link.url} onChange={e => { const u = [...buyLinks]; u[i].url = e.target.value; setBuyLinks(u) }} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }} />
                      <button type="button" onClick={() => setBuyLinks(buyLinks.filter((_, j) => j !== i))} style={{ background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: 8, padding: '9px 12px', cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>✕</button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setBuyLinks([...buyLinks, { store: '', url: '' }])} style={{ alignSelf: 'flex-start', background: '#f3f4f6', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>+ Add Link</button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <input type="checkbox" id="published" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} style={{ width: 16, height: 16, accentColor: '#34d399' }} />
                  <label htmlFor="published" style={{ fontSize: 14, fontWeight: 600 }}>Published (visible on site)</label>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="submit" disabled={loading} style={{ background: '#34d399', color: '#000', fontWeight: 900, padding: '11px 28px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, opacity: loading ? 0.6 : 1 }}>
                    {loading ? 'Saving...' : editId ? 'Update Book' : 'Add Book'}
                  </button>
                  {editId && (
                    <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); setMsg('') }} style={{ background: '#e5e7eb', color: '#374151', fontWeight: 700, padding: '11px 22px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14 }}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Books List */}
            <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
              <div style={{ padding: '20px 28px', borderBottom: '1px solid #f3f4f6' }}>
                <h2 style={{ fontSize: 18, fontWeight: 900, margin: 0 }}>All Books ({books.length})</h2>
              </div>
              {books.length === 0 ? (
                <div style={{ padding: '48px', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>No books yet. Add your first book above.</div>
              ) : (
                books.map(book => (
                  <div key={book.id} style={{ padding: '20px 28px', borderBottom: '1px solid #f9fafb', display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                    {book.cover_url
                      ? <img src={book.cover_url} alt={book.title} style={{ width: 52, height: 72, objectFit: 'cover', borderRadius: 6, boxShadow: '0 2px 8px rgba(0,0,0,0.15)', flexShrink: 0 }} />
                      : <div style={{ width: 52, height: 72, background: '#e5e7eb', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#9ca3af', flexShrink: 0 }}>No img</div>
                    }
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontWeight: 700, fontSize: 15 }}>{book.title}</span>
                        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 999, fontWeight: 700, background: book.published ? '#d1fae5' : '#f3f4f6', color: book.published ? '#065f46' : '#6b7280' }}>
                          {book.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 4px' }}>by {book.author}</p>
                      <p style={{ fontSize: 13, color: '#374151', margin: 0, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const }}>{book.description}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button onClick={() => startEdit(book)} style={{ fontSize: 13, background: '#f3f4f6', padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                      <button onClick={() => deleteBook(book.id)} style={{ fontSize: 13, background: '#fef2f2', color: '#dc2626', padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {tab === 'articles' && (
          <>
            <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px', marginBottom: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 24, marginTop: 0 }}>{articleEditId ? 'Edit Article' : 'New Article'}</h2>
              {articleMsg && <p style={{ color: '#16a34a', fontWeight: 700, fontSize: 13, marginBottom: 16 }}>{articleMsg}</p>}
              <form onSubmit={handleArticleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Tag *</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} placeholder="e.g. Leadership" value={articleForm.tag} onChange={e => setArticleForm({ ...articleForm, tag: e.target.value })} required />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Title *</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={articleForm.title} onChange={e => setArticleForm({ ...articleForm, title: e.target.value })} required />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Excerpt * (short summary shown on card)</label>
                  <textarea rows={2} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'Arial, sans-serif' }} value={articleForm.excerpt} onChange={e => setArticleForm({ ...articleForm, excerpt: e.target.value })} required />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Full Content *</label>
                  <textarea rows={10} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'Arial, sans-serif', lineHeight: 1.7 }} value={articleForm.content} onChange={e => setArticleForm({ ...articleForm, content: e.target.value })} required />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <input type="checkbox" id="art-published" checked={articleForm.published} onChange={e => setArticleForm({ ...articleForm, published: e.target.checked })} style={{ width: 16, height: 16, accentColor: '#34d399' }} />
                  <label htmlFor="art-published" style={{ fontSize: 14, fontWeight: 600 }}>Published (visible on site)</label>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="submit" disabled={articleLoading} style={{ background: '#34d399', color: '#000', fontWeight: 900, padding: '11px 28px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, opacity: articleLoading ? 0.6 : 1 }}>
                    {articleLoading ? 'Saving...' : articleEditId ? 'Update Article' : 'Publish Article'}
                  </button>
                  {articleEditId && (
                    <button type="button" onClick={() => { setArticleEditId(null); setArticleForm({ tag: '', title: '', excerpt: '', content: '', published: true }); setArticleMsg('') }} style={{ background: '#e5e7eb', color: '#374151', fontWeight: 700, padding: '11px 22px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
                  )}
                </div>
              </form>
            </div>

            <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
              <div style={{ padding: '20px 28px', borderBottom: '1px solid #f3f4f6' }}>
                <h2 style={{ fontSize: 18, fontWeight: 900, margin: 0 }}>All Articles ({articles.length})</h2>
              </div>
              {articles.length === 0 ? (
                <div style={{ padding: '48px', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>No articles yet. Write your first article above.</div>
              ) : (
                articles.map(a => (
                  <div key={a.id} style={{ padding: '20px 28px', borderBottom: '1px solid #f9fafb', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4b5320' }}>{a.tag}</span>
                        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 999, fontWeight: 700, background: a.published ? '#d1fae5' : '#f3f4f6', color: a.published ? '#065f46' : '#6b7280' }}>{a.published ? 'Published' : 'Draft'}</span>
                      </div>
                      <p style={{ fontWeight: 700, fontSize: 15, margin: '0 0 4px' }}>{a.title}</p>
                      <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>{a.excerpt}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button onClick={() => startEditArticle(a)} style={{ fontSize: 13, background: '#f3f4f6', padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                      <button onClick={() => deleteArticle(a.id)} style={{ fontSize: 13, background: '#fef2f2', color: '#dc2626', padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {tab === 'subscribers' && (
          <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 28px', borderBottom: '1px solid #f3f4f6' }}>
              <h2 style={{ fontSize: 18, fontWeight: 900, margin: 0 }}>Subscribers ({subscribers.length})</h2>
            </div>
            {subscribers.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>No subscribers yet.</div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                  <thead>
                    <tr style={{ background: '#f9fafb' }}>
                      {['Name', 'Email', 'Type', 'Date'].map(h => (
                        <th key={h} style={{ padding: '12px 24px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map(s => (
                      <tr key={s.id} style={{ borderTop: '1px solid #f3f4f6' }}>
                        <td style={{ padding: '14px 24px' }}>{s.name}</td>
                        <td style={{ padding: '14px 24px' }}>{s.email}</td>
                        <td style={{ padding: '14px 24px' }}>
                          <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 999, fontWeight: 700, background: s.type === 'contact' ? '#dbeafe' : '#d1fae5', color: s.type === 'contact' ? '#1d4ed8' : '#065f46' }}>{s.type}</span>
                        </td>
                        <td style={{ padding: '14px 24px', color: '#9ca3af' }}>{new Date(s.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        {tab === 'landing' && (
          <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px' }}>
            <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 8, marginTop: 0 }}>Landing Page Content</h2>
            <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 24 }}>Edit any text or image on the landing page. Changes go live immediately after saving.</p>
            {cmsMsg && <p style={{ color: cmsMsg.includes('failed') ? '#dc2626' : '#16a34a', fontWeight: 700, fontSize: 13, marginBottom: 16 }}>{cmsMsg}</p>}
            <form onSubmit={handleCmsSubmit}>
              {([
                { section: 'Hero', fields: [
                  { key: 'hero_title', label: 'Hero Title', type: 'text' },
                  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'text' },
                  { key: 'hero_description', label: 'Hero Description', type: 'textarea' },
                  { key: 'hero_bg_image', label: 'Hero Background Image', type: 'image' },
                  { key: 'hero_profile_image', label: 'Hero Profile Photo', type: 'image' },
                ]},
                { section: 'Description', fields: [
                  { key: 'desc_heading', label: 'Section Heading', type: 'text' },
                  { key: 'desc_body', label: 'Section Body', type: 'textarea' },
                ]},
                { section: 'About', fields: [
                  { key: 'about_title', label: 'About Title', type: 'text' },
                  { key: 'about_text1', label: 'About Paragraph 1', type: 'textarea' },
                  { key: 'about_text2', label: 'About Paragraph 2', type: 'textarea' },
                  { key: 'about_profile_image', label: 'About Profile Photo', type: 'image' },
                ]},
                { section: 'Quote', fields: [
                  { key: 'quote_text1', label: 'Quote Paragraph 1', type: 'textarea' },
                  { key: 'quote_text2', label: 'Quote Paragraph 2', type: 'textarea' },
                ]},
                { section: 'Books', fields: [
                  { key: 'books_heading', label: 'Books Slider Heading', type: 'text' },
                  { key: 'order_cta_heading', label: 'Order CTA Heading', type: 'text' },
                  { key: 'order_cta_body', label: 'Order CTA Body', type: 'textarea' },
                  { key: 'book_tour_heading', label: 'Book Tour Heading', type: 'text' },
                  { key: 'book_tour_body', label: 'Book Tour Body', type: 'textarea' },
                ]},
                { section: '3 Steps', fields: [
                  { key: 'steps_heading', label: 'Section Heading', type: 'text' },
                  { key: 'steps_label1', label: 'Card 1 Label', type: 'text' },
                  { key: 'steps_label2', label: 'Card 2 Label', type: 'text' },
                  { key: 'steps_label3', label: 'Card 3 Label', type: 'text' },
                ]},
                { section: 'Newsletter', fields: [
                  { key: 'newsletter_heading', label: 'Newsletter Heading', type: 'text' },
                  { key: 'newsletter_body', label: 'Newsletter Body', type: 'textarea' },
                ]},
                { section: 'Footer', fields: [
                  { key: 'footer_tagline', label: 'Footer Tagline', type: 'text' },
                  { key: 'footer_cta', label: 'Footer CTA', type: 'text' },
                  { key: 'footer_email', label: 'Email Address', type: 'text' },
                  { key: 'footer_website', label: 'Website', type: 'text' },
                  { key: 'footer_copyright', label: 'Copyright Text', type: 'text' },
                ]},
                { section: 'About Page', fields: [
                  { key: 'about_hero_title', label: 'Hero Title', type: 'text' },
                  { key: 'about_bio_image', label: 'Bio Photo', type: 'image' },
                  { key: 'about_bio_heading', label: 'Bio Heading', type: 'text' },
                  { key: 'about_bio_p1', label: 'Bio Paragraph 1', type: 'textarea' },
                  { key: 'about_bio_p2', label: 'Bio Paragraph 2', type: 'textarea' },
                  { key: 'about_bio_p3', label: 'Bio Paragraph 3', type: 'textarea' },
                  { key: 'about_values_heading', label: 'Values Section Heading', type: 'text' },
                  { key: 'about_value1_title', label: 'Value 1 Title', type: 'text' },
                  { key: 'about_value1_desc', label: 'Value 1 Description', type: 'textarea' },
                  { key: 'about_value2_title', label: 'Value 2 Title', type: 'text' },
                  { key: 'about_value2_desc', label: 'Value 2 Description', type: 'textarea' },
                  { key: 'about_value3_title', label: 'Value 3 Title', type: 'text' },
                  { key: 'about_value3_desc', label: 'Value 3 Description', type: 'textarea' },
                ]},
                { section: 'My Work Page', fields: [
                  { key: 'mywork_hero_title', label: 'Hero Title', type: 'text' },
                  { key: 'mywork_intro', label: 'Intro Text', type: 'textarea' },
                  { key: 'mywork_org1_name', label: 'Initiative 1 Name', type: 'text' },
                  { key: 'mywork_org1_tagline', label: 'Initiative 1 Tagline', type: 'text' },
                  { key: 'mywork_org1_desc', label: 'Initiative 1 Description', type: 'textarea' },
                  { key: 'mywork_org1_pillars', label: 'Initiative 1 Pillars (comma separated)', type: 'text' },
                  { key: 'mywork_org1_image', label: 'Initiative 1 Image', type: 'image' },
                  { key: 'mywork_org2_name', label: 'Initiative 2 Name', type: 'text' },
                  { key: 'mywork_org2_tagline', label: 'Initiative 2 Tagline', type: 'text' },
                  { key: 'mywork_org2_desc', label: 'Initiative 2 Description', type: 'textarea' },
                  { key: 'mywork_org2_pillars', label: 'Initiative 2 Pillars (comma separated)', type: 'text' },
                  { key: 'mywork_org2_image', label: 'Initiative 2 Image', type: 'image' },
                ]},
                { section: 'Contact Page', fields: [
                  { key: 'contact_hero_title', label: 'Hero Title', type: 'text' },
                  { key: 'contact_heading', label: 'Section Heading', type: 'text' },
                  { key: 'contact_intro', label: 'Intro Text', type: 'textarea' },
                  { key: 'contact_email', label: 'Email', type: 'text' },
                  { key: 'contact_website', label: 'Website', type: 'text' },
                  { key: 'contact_location', label: 'Location', type: 'text' },
                ]},
              ] as { section: string; fields: { key: string; label: string; type: string }[] }[]).map(({ section, fields }) => (
                <div key={section} style={{ marginBottom: 32 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: '#4b5320', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16, paddingBottom: 8, borderBottom: '2px solid #f0f4f0' }}>{section}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {fields.map(({ key, label, type }) => (
                      <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</label>
                        {type === 'textarea' ? (
                          <textarea rows={3} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'Arial, sans-serif' }} value={cmsData[key] || ''} onChange={e => setCmsData(prev => ({ ...prev, [key]: e.target.value }))} />
                        ) : type === 'image' ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            {cmsData[key] && <img src={cmsData[key]} alt={label} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 6, border: '1px solid #e5e7eb' }} />}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                              <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) handleCmsImageUpload(key, f) }} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '8px 14px', fontSize: 13, cursor: 'pointer' }} />
                              <input placeholder="Or paste image URL" style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '9px 14px', fontSize: 13, outline: 'none' }} value={cmsData[key] || ''} onChange={e => setCmsData(prev => ({ ...prev, [key]: e.target.value }))} />
                            </div>
                            {cmsImageUploading === key && <span style={{ fontSize: 12, color: '#6b7280' }}>Uploading...</span>}
                          </div>
                        ) : (
                          <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={cmsData[key] || ''} onChange={e => setCmsData(prev => ({ ...prev, [key]: e.target.value }))} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <button type="submit" disabled={cmsLoading} style={{ background: '#34d399', color: '#000', fontWeight: 900, padding: '12px 32px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, opacity: cmsLoading ? 0.6 : 1 }}>
                {cmsLoading ? 'Saving...' : 'Save All Changes'}
              </button>
            </form>

            {/* FAQs Manager */}
            <div style={{ marginTop: 48 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: '#4b5320', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16, paddingBottom: 8, borderBottom: '2px solid #f0f4f0' }}>FAQs</h3>
              {faqMsg && <p style={{ color: '#16a34a', fontWeight: 700, fontSize: 13, marginBottom: 12 }}>{faqMsg}</p>}
              <form onSubmit={handleFaqSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                <input placeholder="Question *" required value={faqForm.question} onChange={e => setFaqForm(f => ({ ...f, question: e.target.value }))} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} />
                <textarea placeholder="Answer (leave blank to hide answer)" rows={3} value={faqForm.answer} onChange={e => setFaqForm(f => ({ ...f, answer: e.target.value }))} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', resize: 'vertical', fontFamily: 'Arial, sans-serif' }} />
                <input type="number" placeholder="Sort order (e.g. 1, 2, 3)" value={faqForm.sort_order} onChange={e => setFaqForm(f => ({ ...f, sort_order: Number(e.target.value) }))} style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none', width: 200 }} />
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" style={{ background: '#34d399', color: '#000', fontWeight: 900, padding: '10px 24px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13 }}>{faqEditId ? 'Update FAQ' : 'Add FAQ'}</button>
                  {faqEditId && <button type="button" onClick={() => { setFaqEditId(null); setFaqForm({ question: '', answer: '', sort_order: 0 }) }} style={{ background: '#e5e7eb', color: '#374151', fontWeight: 700, padding: '10px 20px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13 }}>Cancel</button>}
                </div>
              </form>
              {faqList.map(faq => (
                <div key={faq.id} style={{ padding: '14px 0', borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: 13, margin: '0 0 4px' }}>{faq.question}</p>
                    {faq.answer && <p style={{ fontSize: 12, color: '#6b7280', margin: 0 }}>{faq.answer.slice(0, 80)}{faq.answer.length > 80 ? '…' : ''}</p>}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button onClick={() => { setFaqEditId(faq.id); setFaqForm({ question: faq.question, answer: faq.answer || '', sort_order: faq.sort_order }); window.scrollTo({ top: 0, behavior: 'smooth' }) }} style={{ fontSize: 12, background: '#f3f4f6', padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                    <button onClick={() => deleteFaq(faq.id)} style={{ fontSize: 12, background: '#fef2f2', color: '#dc2626', padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === 'footer' && (
          <div style={{ background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px' }}>
            <h2 style={{ fontSize: 18, fontWeight: 900, marginBottom: 8, marginTop: 0 }}>Footer Settings</h2>
            <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 28 }}>Edit the footer content that appears on every page of the site. Changes go live immediately after saving.</p>
            {footerMsg && <p style={{ color: footerMsg.includes('Error') ? '#dc2626' : '#16a34a', fontWeight: 700, fontSize: 13, marginBottom: 16 }}>{footerMsg}</p>}
            <form onSubmit={handleFooterSubmit}>

              {/* Column 1 — Tagline */}
              <h3 style={{ fontSize: 12, fontWeight: 700, color: '#4b5320', textTransform: 'uppercase' as const, letterSpacing: '0.12em', marginBottom: 14, paddingBottom: 8, borderBottom: '2px solid #f0f4f0' }}>Tagline Column</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                {[
                  { key: 'tagline_line1' as const, label: 'Tagline Line 1' },
                  { key: 'tagline_line2' as const, label: 'Tagline Line 2' },
                  { key: 'cta_line1' as const, label: 'CTA Line 1 (e.g. "Let\'s make it happen.")' },
                  { key: 'cta_line2' as const, label: 'CTA Line 2 (e.g. "Connect with me today!")' },
                ].map(({ key, label }) => (
                  <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' as const, letterSpacing: '0.1em' }}>{label}</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={footerSettings[key]} onChange={e => setFooterSettings(prev => ({ ...prev, [key]: e.target.value }))} />
                  </div>
                ))}
              </div>

              {/* Column 2 — Contact */}
              <h3 style={{ fontSize: 12, fontWeight: 700, color: '#4b5320', textTransform: 'uppercase' as const, letterSpacing: '0.12em', marginBottom: 14, paddingBottom: 8, borderBottom: '2px solid #f0f4f0' }}>Contact Column</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                {[
                  { key: 'section_title' as const, label: 'Section Label (e.g. "Let\'s Talk")' },
                  { key: 'website' as const, label: 'Website' },
                  { key: 'email' as const, label: 'Email Address' },
                  { key: 'role_line1' as const, label: 'Role Line 1' },
                  { key: 'role_line2' as const, label: 'Role Line 2 (e.g. "(Based in Rwanda)")' },
                ].map(({ key, label }) => (
                  <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' as const, letterSpacing: '0.1em' }}>{label}</label>
                    <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={footerSettings[key]} onChange={e => setFooterSettings(prev => ({ ...prev, [key]: e.target.value }))} />
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <h3 style={{ fontSize: 12, fontWeight: 700, color: '#4b5320', textTransform: 'uppercase' as const, letterSpacing: '0.12em', marginBottom: 14, paddingBottom: 8, borderBottom: '2px solid #f0f4f0' }}>Social Media Links</h3>
              <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 16 }}>Leave a URL blank to hide that icon in the footer.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
                {[
                  { key: 'linkedin_url' as const, label: 'LinkedIn URL', icon: '🔗' },
                  { key: 'facebook_url' as const, label: 'Facebook URL', icon: '📘' },
                  { key: 'instagram_url' as const, label: 'Instagram URL', icon: '📸' },
                  { key: 'twitter_url' as const, label: 'X (Twitter) URL', icon: '🐦' },
                  { key: 'youtube_url' as const, label: 'YouTube URL', icon: '▶️' },
                  { key: 'tiktok_url' as const, label: 'TikTok URL', icon: '🎵' },
                ].map(({ key, label, icon }) => (
                  <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' as const, letterSpacing: '0.1em' }}>{icon} {label}</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }}
                      value={footerSettings[key]}
                      onChange={e => setFooterSettings(prev => ({ ...prev, [key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>

              {/* Bottom Bar */}
              <h3 style={{ fontSize: 12, fontWeight: 700, color: '#4b5320', textTransform: 'uppercase' as const, letterSpacing: '0.12em', marginBottom: 14, paddingBottom: 8, borderBottom: '2px solid #f0f4f0' }}>Bottom Bar</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 32 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' as const, letterSpacing: '0.1em' }}>Copyright Text</label>
                <input style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none' }} value={footerSettings.copyright_text} onChange={e => setFooterSettings(prev => ({ ...prev, copyright_text: e.target.value }))} />
              </div>

              <button type="submit" disabled={footerLoading} style={{ background: '#34d399', color: '#000', fontWeight: 900, padding: '12px 32px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, opacity: footerLoading ? 0.6 : 1 }}>
                {footerLoading ? 'Saving...' : 'Save Footer Settings'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
