'use client';
import React, { useState } from 'react';
import CheckoutModal from '@/app/components/CheckoutModal';
import { Logo } from '../components/Logo';

const C = {
  dark: '#15263A', gold: '#B4593A', cream: '#F6F1E9', white: '#ffffff',
  border: '#E6E0D5', text: '#3D4A55', textLight: '#56616B',
  blue: '#2E5F8A', bluePale: '#ffffff', blueDark: '#1A3D5C',
};

const FEATURES = [
  "Suivi de bébé semaine par semaine, du début de la grossesse au terme",
  "Calendrier des rendez-vous calé sur ta date prévue d'accouchement",
  "Guide accouchement",
  "Valise maternité",
  "Mode post-partum",
  "Première année bébé, mois par mois",
];


function FaqItem({ question, reponse }: { question: string; reponse: string }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  return (
    <div style={{ background: '#ffffff', borderRadius: '16px', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-${id}`}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' as const }}
      >
        <span style={{ color: '#1e2535', fontSize: '15px', fontWeight: 600, lineHeight: 1.5 }}>{question}</span>
        <span aria-hidden="true" style={{ color: '#9C4A2E', fontSize: '22px', flexShrink: 0, marginLeft: '16px', fontWeight: 400 }}>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div id={`faq-${id}`} role="region" aria-label={question} style={{ padding: '0 24px 20px' }}>
          <p style={{ color: '#4a5568', fontSize: '14px', lineHeight: 1.75, margin: 0 }}>{reponse}</p>
        </div>
      )}
    </div>
  );
}

export default function TarifsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const goToStripe = () => setShowModal(true);

  return (
    <main style={{ minHeight: '100vh', background: '#F6F1E9', fontFamily: 'inherit' }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        .nl{display:flex;}.nc{display:flex;}
        .grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch;}
        @media(max-width:900px){
          .nl{display:none!important;}.nc{display:none!important;}
          .grid{grid-template-columns:1fr!important;}
          nav{padding:0 20px!important;}
          h1{font-size:36px!important;}
          .hero{padding:48px 24px!important;}
          .main{padding:40px 24px 80px!important;}
        }
      
        .hamburger{display:none;}
        .mobile-nav{display:none;}
        @media(max-width:768px){
          .hamburger{display:flex!important;}
          .mobile-nav{display:flex!important;}
        }
      `}</style>

            {/* NAV */}
      <nav style={{background:'#F6F1E9', borderBottom:'none', position:'sticky', top:0, zIndex:50, padding:'0 40px', display:'flex', alignItems:'center', justifyContent:'space-between', height:'68px'}}>
        <div style={{display:'flex', alignItems:'center', gap:'48px'}}>
          <a href="/" style={{display:'flex', alignItems:'center', gap:'10px', textDecoration:'none'}}>
            <Logo fond="creme" hauteur={24} />
          </a>
          <div className="nl" style={{gap:'4px'}}>
            <a href="/pourquoi" style={{color:C.dark, fontSize:'14px', fontWeight:700, padding:'8px 14px', borderRadius:'8px', textDecoration:'none'}}>Pourquoi DadUp</a>
            <a href="/inclus" style={{color:C.dark, fontSize:'14px', fontWeight:700, padding:'8px 14px', borderRadius:'8px', textDecoration:'none'}}>Ce qui est inclus</a>
            <a href="/tarifs" style={{color:C.dark, fontSize:'14px', fontWeight:700, padding:'8px 14px', borderRadius:'8px', textDecoration:'none'}}>Tarifs</a>
            <a href="/contact" style={{color:C.dark, fontSize:'14px', fontWeight:700, padding:'8px 14px', borderRadius:'8px', textDecoration:'none'}}>Contact</a>
          </div>
        </div>
        <div className="nc" style={{alignItems:'center', gap:'16px'}}>
          <a href="/login" style={{color:C.dark, fontSize:'14px', fontWeight:600, textDecoration:'none'}}>Se connecter</a>
          <button onClick={goToStripe} style={{background:'#1e2535', color:'#ffffff', border:'none', padding:'11px 22px', borderRadius:'32px', fontSize:'13px', fontWeight:700, cursor:'pointer'}}>Commencer</button>
        </div>
        <button className="hamburger" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} style={{display:'none', minWidth:'44px', minHeight:'44px', background:'none', border:`1px solid ${C.border}`, padding:'8px 12px', borderRadius:'8px', cursor:'pointer'}}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {menuOpen ? <path d="M4 4L16 16M16 4L4 16" stroke={C.dark} strokeWidth="2" strokeLinecap="round"/> : <path d="M3 5h14M3 10h14M3 15h14" stroke={C.dark} strokeWidth="2" strokeLinecap="round"/>}
          </svg>
        </button>
      </nav>
{menuOpen && (
        <div className="mobile-nav" style={{ flexDirection: 'column', background: '#F6F1E9', borderBottom: 'none', padding: '16px 20px', gap: '4px', position: 'sticky', top: '68px', zIndex: 49 }}>
          <a href="/pourquoi" style={{ color: C.text, fontSize: '15px', fontWeight: 500, padding: '10px 8px', textDecoration: 'none', borderBottom: `1px solid ${C.cream}` }}>Pourquoi DadUp</a>
          <a href="/inclus" style={{ color: C.text, fontSize: '15px', fontWeight: 500, padding: '10px 8px', textDecoration: 'none', borderBottom: `1px solid ${C.cream}` }}>Ce qui est inclus</a>
          <a href="/tarifs" style={{ color: C.text, fontSize: '15px', fontWeight: 500, padding: '10px 8px', textDecoration: 'none', borderBottom: `1px solid ${C.cream}` }}>Tarifs</a>
          <a href="/contact" style={{ color: C.text, fontSize: '15px', fontWeight: 500, padding: '10px 8px', textDecoration: 'none', borderBottom: `1px solid ${C.cream}` }}>Contact</a>
          <a href="/login" style={{ color: C.dark, fontSize: '15px', fontWeight: 700, padding: '10px 8px', textDecoration: 'none' }}>Se connecter</a>
        </div>
      )}

      {/* HERO */}
      <section className="hero" style={{ background: 'linear-gradient(135deg,#0a1f32 0%,#1A3D5C 50%,#1d4d72 100%)', padding: '72px 40px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#C9D8C4', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 20px' }}>Tarifs</p>
          <h1 style={{ color: C.white, fontSize: '44px', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.1 }}>
            Une offre claire, <span style={{ color: '#C9D8C4' }}>un prix unique</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '17px', lineHeight: 1.7, margin: 0 }}>Tout est inclus. Rien de caché</p>
        </div>
      </section>

      {/* CONTENU PRINCIPAL */}
      <div className="main" style={{ maxWidth: '1100px', margin: '0 auto', padding: '64px 40px 80px' }}>
        <div className="grid">

          {/* COLONNE GAUCHE, carte prix */}
          <div style={{ background: 'linear-gradient(135deg,#0a1f32 0%,#1A3D5C 50%,#1d4d72 100%)', borderRadius: '24px', padding: '40px', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(157,176,154,0.25) 0%,transparent 65%)', pointerEvents: 'none' }}></div>
            <div style={{ position: 'absolute', bottom: '-40px', left: '-20px', width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(100,200,160,0.12) 0%,transparent 70%)', pointerEvents: 'none' }}></div>
            <p style={{ color: '#C9D8C4', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 20px', position: 'relative', zIndex: 1 }}>Accès jusqu&apos;au 1er anniversaire de bébé</p>
            <div style={{ marginBottom: '6px', position: 'relative', zIndex: 1 }}>
              <span style={{ color: C.white, fontSize: '68px', fontWeight: 800, lineHeight: 1 }}>49,99€</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '14px', margin: '0 0 36px', position: 'relative', zIndex: 1 }}>paiement unique, accès immédiat</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px', flex: 1 }}>
              {FEATURES.map(f => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(184,240,216,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><span style={{ color: '#96F0C8', fontSize: '12px', fontWeight: 800 }}>✓</span></div>
                  <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', fontWeight: 600, margin: 0, lineHeight: 1.55 }}>{f}</p>
                </div>
              ))}
            </div>

            <button onClick={goToStripe} style={{ background: '#B4593A', color: '#ffffff', border: 'none', padding: '16px', borderRadius: '32px', fontSize: '15px', fontWeight: 800, cursor: 'pointer', width: '100%', marginBottom: '10px' }}>
              Commencer
            </button>
            <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '12px', textAlign: 'center', margin: 0 }}>Paiement sécurisé par Stripe</p>
            <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '12px', margin: '6px 0 0', textAlign: 'center' }}>Satisfait ou remboursé sous 14 jours</p>
          </div>

          {/* COLONNE DROITE, infos */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', boxSizing: 'border-box' }}>

            {/* À SAVOIR */}
            <div style={{ background:'#ffffff', borderRadius: '24px', padding: '36px', boxShadow: '0 12px 40px rgba(46,95,138,0.15)', border: '1px solid rgba(46,95,138,0.15)' }}>
              <p style={{ color: '#1A3D5C', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 16px' }}>À savoir</p>
              <p style={{ color: '#0a1f32', fontSize: '17px', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.4 }}>DadUp ne remplace pas ton médecin ni ta sage-femme</p>
              <p style={{ color: '#1A3D5C', fontSize: '15px', lineHeight: 1.75, margin: 0 }}>C&apos;est un outil de préparation et d&apos;information, conçu pour que tu arrives à chaque étape en sachant ce qui t&apos;attend</p>
            </div>

            {/* INFOS PRATIQUES */}
            <div style={{ background:'#ffffff', borderRadius: '24px', padding: '36px', boxShadow: '0 12px 40px rgba(46,95,138,0.12)', border: '1px solid rgba(46,95,138,0.12)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <p style={{ color: '#1A3D5C', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 20px' }}>Informations pratiques</p>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {[
                  { label: "Accès", val: "Disponible sur web + mobile (PWA)" },
                  { label: "Durée", val: "Du paiement jusqu'au 1er anniversaire de bébé" },
                  { label: "Données", val: "Email, prénom (facultatif) et date prévue d'accouchement. Aucune revente, aucune publicité" },
                  { label: "Support", val: "hello@dadup.fr" },
                ].map(({ label, val }, i, arr) => (
                  <div key={label} style={{ display: 'flex', gap: '16px', padding: '13px 0', borderBottom: i < arr.length - 1 ? '1px solid rgba(46,95,138,0.12)' : 'none' }}>
                    <p style={{ color: '#0a1f32', fontSize: '14px', fontWeight: 800, margin: 0, minWidth: '120px', flexShrink: 0 }}>{label}</p>
                    <p style={{ color: '#1A3D5C', fontSize: '14px', margin: 0, lineHeight: 1.5 }}>{val}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>


      {/* FAQ */}
      <section style={{ maxWidth: '760px', margin: '0 auto', padding: '72px 40px 80px' }}>
        <p style={{ color: C.blue, fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase' as const, margin: '0 0 20px' }}>Questions fréquentes</p>
        <h2 style={{ color: C.dark, fontSize: '30px', fontWeight: 800, margin: '0 0 40px' }}>Tout ce qu&apos;il faut savoir</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            {
              q: "L'accès dure combien de temps ?",
              r: "Jusqu'au 1er anniversaire de bébé. Quand tu déclares la naissance dans l'app, la fin de l'accès est calée sur la vraie date de naissance. Si la naissance n'est pas déclarée, l'accès court jusqu'à 15 mois après la date prévue d'accouchement. Tu as accès à tout le contenu pendant cette période, sans restriction."
            },
            {
              q: "Que se passe-t-il au 1er anniversaire de bébé ?",
              r: "L'accès s'arrête, tout simplement. Aucun prélèvement automatique, aucune reconduction tacite. Tu n'as rien à faire."
            },
            {
              q: "Le paiement est-il sécurisé ?",
              r: "Oui. Le paiement est géré par Stripe, une référence du paiement en ligne. Nous ne stockons aucune donnée bancaire."
            },
            {
              q: "Y a-t-il un renouvellement automatique ?",
              r: "Non. DadUp est un paiement unique : tu paies une fois et tu as accès jusqu'au 1er anniversaire de bébé. Pas de surprise."
            },
            {
              q: "Je suis déjà bien avancé dans la grossesse, c'est encore utile ?",
              r: "Oui. DadUp se cale sur ta date prévue d'accouchement : tu arrives directement sur ta semaine en cours, avec la valise, le Jour J et l'après-naissance."
            },
            {
              q: "Que se passe-t-il juste après le paiement ?",
              r: "Tu reçois un email pour créer ton mot de passe. Ton espace s'ouvre dès que c'est fait. Si l'email n'arrive pas, regarde dans tes spams ou écris-nous à hello@dadup.fr."
            },
            {
              q: "Que se passe-t-il si bébé naît avant la date prévue d'accouchement ?",
              r: "Le contenu s'adapte à ta situation réelle. Tu peux déclarer la naissance à tout moment depuis ton espace."
            },
            {
              q: "Qui écrit les contenus ?",
              r: "L'équipe DadUp, à partir des recommandations officielles (HAS, OMS, Inserm…). Les contenus sont relus tous les 6 mois et ne remplacent pas l'avis de ton équipe soignante."
            },
            {
              q: "Est-ce utilisable sur mon téléphone ?",
              r: "Oui. DadUp fonctionne sur téléphone, tablette et ordinateur, directement dans ton navigateur. Tu peux aussi l'installer sur ton écran d'accueil pour l'ouvrir comme une app."
            },
            {
              q: "Comment installer DadUp sur mon téléphone ?",
              r: "Sur iPhone : ouvre dadup.fr dans Safari, touche le bouton Partager, puis « Sur l'écran d'accueil ». Sur Android : ouvre dadup.fr dans Chrome, touche le menu en haut à droite, puis « Installer l'application »."
            },
            {
              q: "Pourquoi payer plutôt que chercher gratuitement ?",
              r: "Tout existe quelque part en ligne, mais dispersé et rarement écrit pour les pères. DadUp réunit l'essentiel au même endroit, dans l'ordre où tu en as besoin, avec ce que tu peux faire concrètement chaque semaine."
            },
            {
              q: "Comment fonctionne la garantie 14 jours ?",
              r: "Si DadUp ne te convient pas, écris-nous à hello@dadup.fr dans les 14 jours suivant ton achat. On te rembourse intégralement, sans condition et sans question."
            },
            {
              q: "Ma partenaire peut-elle accéder à mon compte ?",
              r: "DadUp est conçu pour le père et le compte est personnel. Un accès partagé n'est pas prévu pour l'instant."
            },
          ].map((item, i) => (
            <FaqItem key={i} question={item.q} reponse={item.r} />
          ))}
        </div>
      </section>

      {/* CTA BAS */}
      <section style={{ padding: '40px', background: '#F6F1E9' }}>
        <div style={{ background: 'linear-gradient(135deg,#0a1f32 0%,#1A3D5C 50%,#1d4d72 100%)', borderRadius: '24px', padding: '72px 48px', position: 'relative', overflow: 'hidden', textAlign: 'center' as const, maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ position: 'absolute', top: '-60px', right: '100px', width: '320px', height: '320px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(157,176,154,0.22) 0%,transparent 65%)', pointerEvents: 'none' }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ color: C.white, fontSize: '40px', fontWeight: 800, margin: '0 0 8px' }}>Tout est là. Il ne manque plus que toi</h2>
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '15px', margin: '0 0 32px' }}>Paiement unique, accès immédiat</p>
        <p style={{ color: '#C9D8C4', fontSize: '56px', fontWeight: 800, margin: '0 0 24px', lineHeight: 1 }}>49,99€</p>
          <button onClick={goToStripe} style={{ background: '#B4593A', color: '#ffffff', border: 'none', padding: '20px 56px', borderRadius: '32px', fontSize: '20px', fontWeight: 800, cursor: 'pointer', boxShadow: '0 8px 32px rgba(157,176,154,0.5)' }}>
            Commencer
          </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#1A3D5C', padding: '40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Logo fond="marine" hauteur={22} />
            </div>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' as const }}>
              <a href="/pourquoi" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Pourquoi DadUp</a>
              <a href="/inclus" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Ce qui est inclus</a>
              <a href="/tarifs" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Tarifs</a>
              <a href="/professionnels" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Professionnels</a>
              <a href="/sources" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Sources</a>
              <a href="/contact" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Contact</a>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: '12px', paddingTop: '12px', borderTop: '1px solid #2e3848' }}>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' as const }}>
              <a href="/cgv" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', textDecoration: 'none' }}>CGV</a>
              <a href="/confidentialite" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', textDecoration: 'none' }}>Confidentialité</a>
              <a href="/mentions-legales" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', textDecoration: 'none' }}>Mentions légales</a>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', margin: 0 }}>Il ne remplace pas l&apos;avis d&apos;un médecin</p>
          </div>
        </div>
      </footer>
      {showModal && <CheckoutModal onClose={() => setShowModal(false)} />}
    </main>
  );
}
