'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Layout from '../components/Layout'

type CMS = Record<string, string>

const defaults: CMS = {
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
}

export default function MyWorkPage() {
  const [cms, setCms] = useState<CMS>(defaults)

  useEffect(() => {
    supabase.from('landing_content').select('key,value').then(({ data }) => {
      if (data?.length) {
        const map = { ...defaults }
        data.forEach(({ key, value }: { key: string; value: string }) => { if (key in defaults) map[key] = value })
        setCms(map)
      }
    })
  }, [])

  const orgs = [
    { name: cms.mywork_org1_name, tagline: cms.mywork_org1_tagline, desc: cms.mywork_org1_desc, pillars: cms.mywork_org1_pillars.split(','), img: cms.mywork_org1_image, reverse: false },
    { name: cms.mywork_org2_name, tagline: cms.mywork_org2_tagline, desc: cms.mywork_org2_desc, pillars: cms.mywork_org2_pillars.split(','), img: cms.mywork_org2_image, reverse: true },
  ]

  return (
    <Layout>
      <main style={{ fontFamily: 'Arial, sans-serif', width: '100%', overflowX: 'hidden' }}>
        <section style={{ background: '#111', padding: '80px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#4b5320', marginBottom: 16 }}>My Work</p>
          <h1 style={{ color: 'white', fontSize: 48, fontWeight: 900, lineHeight: 1.1 }}>{cms.mywork_hero_title}</h1>
          <div style={{ width: 80, height: 3, background: '#4b5320', margin: '20px auto 0' }} />
        </section>

        <section style={{ maxWidth: 720, margin: '0 auto', padding: '72px 40px', textAlign: 'center' }}>
          <p style={{ color: '#555', lineHeight: 1.85, fontSize: 16 }}>{cms.mywork_intro}</p>
        </section>

        <style>{`
          .initiative-row { display: flex; gap: 56px; align-items: center; flex-wrap: wrap; }
          .initiative-row-reverse { flex-direction: row-reverse; }
          .initiative-img { width: 280px; height: 320px; overflow: hidden; flex-shrink: 0; box-shadow: 0 16px 48px rgba(0,0,0,0.12); }
          .initiative-text { flex: 1; min-width: 260px; }
          @media (max-width: 768px) {
            .initiative-row, .initiative-row-reverse { flex-direction: column !important; gap: 28px; }
            .initiative-img { width: 100% !important; height: 240px !important; }
            .initiative-text { min-width: unset; }
          }
        `}</style>

        <section style={{ maxWidth: 900, margin: '0 auto', padding: '0 40px 80px', display: 'flex', flexDirection: 'column', gap: 64 }}>
          {orgs.map(org => (
            <div key={org.name} className={`initiative-row${org.reverse ? ' initiative-row-reverse' : ''}`}>
              <div className="initiative-img">
                <Image src={org.img} alt={org.name} width={280} height={320} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="initiative-text">
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#999', marginBottom: 8 }}>{org.tagline}</p>
                <h2 style={{ fontSize: 30, fontWeight: 900, marginBottom: 20 }}>{org.name}</h2>
                <p style={{ color: '#555', lineHeight: 1.85, fontSize: 15, marginBottom: 24 }}>{org.desc}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {org.pillars.map(p => (
                    <span key={p} style={{ background: '#4b5320', color: '#fff', padding: '6px 16px', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{p.trim()}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </Layout>
  )
}
