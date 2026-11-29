'use client';
import { Logo } from '../components/Logo';

const C = {
  dark: '#15263A', gold: '#B4593A', cream: '#F6F1E9', white: '#ffffff',
  border: '#E6E0D5', text: '#3D4A55', textLight: '#56616B',
  blue: '#2E5F8A', bluePale: '#ffffff', blueDark: '#1A3D5C',
};

const SOURCES = [
  {
    sigle: "HAS",
    nom: "Haute Autorité de Santé",
    description: "Les recommandations de suivi de grossesse, le calendrier des consultations et les protocoles accouchement sont issus des guides de la HAS.",
    url: "https://www.has-sante.fr",
    couleur: "#1A3D5C",
  },
  {
    sigle: "OMS",
    nom: "Organisation Mondiale de la Santé",
    description: "Les données sur le développement foetal, la nutrition périnatale et les recommandations de suivi prénatal sont issues des publications de l'OMS.",
    url: "https://www.who.int/fr",
    couleur: "#1A3D5C",
  },
  {
    sigle: "ESPGHAN",
    nom: "Société Européenne de Gastroentérologie Pédiatrique",
    description: "Les recommandations sur l'allaitement, la diversification alimentaire et la nutrition du nourrisson sont tirées des guidelines ESPGHAN.",
    url: "https://www.espghan.org",
    couleur: "#1A3D5C",
  },
  {
    sigle: "Inserm",
    nom: "Institut national de la santé et de la recherche médicale",
    description: "Les données sur le développement neurologique, le baby blues et l'attachement père-enfant proviennent des publications de l'Inserm.",
    url: "https://www.inserm.fr",
    couleur: "#1A3D5C",
  },
];

const EXEMPLES = [
  {
    sujet: "Baby blues",
    contenu: "Le baby blues touche 50 à 80% des femmes dans les jours qui suivent l'accouchement. Il se distingue de la dépression post-partum par sa durée (moins de 2 semaines) et son intensité.",
    source: "Inserm, Dépression du post-partum, 2021",
  },
  {
    sujet: "Congé paternité",
    contenu: "Le congé paternité de 28 jours, dont 7 jours obligatoires, a été étendu en juillet 2021. Son impact positif sur l'implication du père dans les soins est documenté.",
    source: "DREES, Études et résultats n°1242, 2022",
  },
  {
    sujet: "Suivi prénatal",
    contenu: "La HAS recommande un minimum de 7 consultations prénatales et 3 échographies obligatoires. Chaque examen a un objectif précis que le père peut comprendre et anticiper.",
    source: "HAS, Suivi et orientation des femmes enceintes, 2016",
  },
];

// Comment sont écrits les contenus : 4 repères (titres courts, textes de longueur proche)
const METHODE = [
  { titre: "Écrits par l'équipe DadUp", texte: "Tous les contenus sont rédigés par nous, pour les pères.",
    icone: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" },
  { titre: "Sources officielles", texte: "Ils s'appuient sur les recommandations de la HAS, de l'OMS et de l'Inserm.",
    icone: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" },
  { titre: "Sans relecture médicale", texte: "Aucune à ce jour. Ils ne remplacent pas l'avis de ton équipe soignante.",
    icone: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v4M12 16h.01" },
  { titre: "Relus tous les 6 mois", texte: "Chaque contenu est revu deux fois par an pour rester à jour.",
    icone: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" },
];

export default function MethodologiePage() {
  return (
    <main style={{ minHeight: '100vh', background: C.cream, fontFamily: 'inherit' }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        .nl{display:flex;}.nc{display:flex;}
        .src-section{padding:88px 40px;}
        .src-blanc{background:#ffffff;border-top:1px solid #E6E0D5;border-bottom:1px solid #E6E0D5;}
        .src-grille{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);column-gap:80px;align-items:start;}
        .src-grille > header{position:sticky;top:100px;}
        .src-surtitre{color:#2E5F8A;font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase;margin:0 0 16px;}
        .src-titre{color:#15263A;font-size:30px;font-weight:800;line-height:1.22;letter-spacing:-0.3px;margin:0;}
        .src-texte p{color:#3D4A55;font-size:16px;line-height:1.8;margin:0 0 18px;}
        .src-texte p:last-child{margin-bottom:0;}
        .src-texte .src-chapo{color:#15263A;font-size:19px;line-height:1.65;font-weight:500;margin-bottom:26px;}
        .src-liste{list-style:none;border-top:1px solid #E6E0D5;}
        .src-liste li{display:grid;grid-template-columns:92px minmax(0,220px) minmax(0,1fr);column-gap:20px;align-items:center;padding:22px 0;border-bottom:1px solid #E6E0D5;}
        .src-icone{width:48px;height:48px;border-radius:50%;background:#F8E9DF;display:flex;align-items:center;justify-content:center;}
        .src-sigle{justify-self:start;background:#1A3D5C;color:#fff;border-radius:10px;padding:7px 10px;font-size:12.5px;font-weight:800;letter-spacing:.2px;}
        .src-liste-titre{color:#15263A;font-size:16px;font-weight:800;line-height:1.35;margin:0;}
        .src-liste-texte{color:#3D4A55;font-size:15px;line-height:1.65;margin:0;}
        .src-note{color:#56616B;font-size:14px;line-height:1.6;margin:22px 0 0;}
        @media(max-width:980px){
          .src-grille{grid-template-columns:1fr;row-gap:32px;}
          .src-grille > header{position:static;}
        }
        @media(max-width:768px){
          .nl{display:none!important;}.nc{display:none!important;}
          nav{padding:0 16px!important;}
          .sp{padding:48px 20px!important;}
          h1{font-size:32px!important;}
          .src-section{padding:56px 20px!important;}
          .src-titre{font-size:26px!important;}
          .src-texte .src-chapo{font-size:17px;}
          .src-liste li{grid-template-columns:64px minmax(0,1fr);row-gap:4px;align-items:start;padding:18px 0;}
          .src-liste-sigles li{grid-template-columns:92px minmax(0,1fr);}
          .src-liste li > :first-child{grid-row:1 / span 2;}
          .src-liste-titre,.src-liste-texte{grid-column:2;}
        }
      `}</style>

      {/* NAV */}
      <nav style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <Logo fond="creme" hauteur={24} />
          </a>
          <div className="nl" style={{ gap: '4px' }}>
            <a href="/pourquoi" style={{ color: C.text, fontSize: '14px', fontWeight: 500, padding: '8px 14px', textDecoration: 'none' }}>Pourquoi DadUp</a>
            <a href="/inclus" style={{ color: C.text, fontSize: '14px', fontWeight: 500, padding: '8px 14px', textDecoration: 'none' }}>Ce qui est inclus</a>
            <a href="/tarifs" style={{ color: C.text, fontSize: '14px', fontWeight: 500, padding: '8px 14px', textDecoration: 'none' }}>Tarifs</a>
            <a href="/contact" style={{ color: C.text, fontSize: '14px', fontWeight: 500, padding: '8px 14px', textDecoration: 'none' }}>Contactez-nous</a>
          </div>
        </div>
        <div className="nc" style={{ alignItems: 'center', gap: '16px' }}>
          <a href="/login" style={{ color: C.dark, fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Se connecter</a>
          <a href="/tarifs" style={{ background: C.dark, color: C.white, padding: '11px 22px', borderRadius: '32px', fontSize: '13px', fontWeight: 700, textDecoration: 'none' }}>Voir l'offre</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: C.dark, padding: '72px 40px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#C9D8C4', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', margin: '0 0 20px' }}>Notre approche</p>
          <h1 style={{ color: C.white, fontSize: '44px', fontWeight: 800, margin: '0 0 20px', lineHeight: 1.15 }}>
            Un contenu <span style={{ color: '#C9D8C4' }}>sourcé et vérifié.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '17px', lineHeight: 1.75, margin: 0 }}>
            Chaque information s'appuie sur des recommandations médicales publiées par des institutions reconnues.
          </p>
        </div>
      </section>

      {/* Les trois sections suivent la même grille : titre à gauche, contenu à droite */}

      {/* LE POURQUOI */}
      <section className="sp src-section">
        <div className="src-grille">
          <header>
            <p className="src-surtitre">Pourquoi DadUp existe</p>
            <h2 className="src-titre">Un père bien informé prend de meilleures décisions.</h2>
          </header>
          <div className="src-texte">
            <p className="src-chapo">
              Pendant la grossesse, l&apos;information s&apos;adresse surtout à la future mère. Les pères, eux, ont beaucoup de questions et peu de ressources pensées pour eux. DadUp a été conçu pour combler ce manque : un accompagnement dédié au père et à sa place, de la grossesse au premier anniversaire de bébé.
            </p>
            <p>
              Internet regorge de conseils contradictoires sur la grossesse. Forums, blogs, réseaux sociaux : il est difficile de savoir ce qui est fiable. DadUp fait ce travail de sélection et de vérification.
            </p>
            <p>
              Chaque semaine de contenu, chaque information sur le développement de bébé, chaque conseil pratique est issu de publications scientifiques ou de recommandations officielles. Si une information ne peut pas être sourcée, elle n&apos;est pas dans DadUp.
            </p>
          </div>
        </div>
      </section>

      {/* LA MÉTHODE */}
      <section className="sp src-section src-blanc">
        <div className="src-grille">
          <header>
            <p className="src-surtitre">Notre méthode</p>
            <h2 className="src-titre">Comment sont écrits les contenus</h2>
          </header>
          <div>
            <ul className="src-liste">
              {METHODE.map((m) => (
                <li key={m.titre}>
                  <span className="src-icone" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B4593A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={m.icone} /></svg>
                  </span>
                  <p className="src-liste-titre">{m.titre}</p>
                  <p className="src-liste-texte">{m.texte}</p>
                </li>
              ))}
            </ul>
            <p className="src-note">
              Tu as repéré une erreur ou une info dépassée ? Écris-nous à{' '}
              <a href="mailto:hello@dadup.fr" style={{ color: C.dark, fontWeight: 700 }}>hello@dadup.fr</a>.
            </p>
          </div>
        </div>
      </section>

      {/* LES INSTITUTIONS */}
      <section className="sp src-section">
        <div className="src-grille">
          <header>
            <p className="src-surtitre">Nos références</p>
            <h2 className="src-titre">Les institutions qui guident notre contenu</h2>
          </header>
          <ul className="src-liste src-liste-sigles">
            {SOURCES.map((s) => (
              <li key={s.sigle}>
                <span className="src-sigle">{s.sigle}</span>
                <p className="src-liste-titre">{s.nom}</p>
                <p className="src-liste-texte">
                  {s.description}{' '}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: C.blue, fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' }}>Visiter le site →</a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.dark, padding: '72px 40px', textAlign: 'center' as const }}>
        <p style={{ color: '#C9D8C4', fontSize: '12px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase' as const, margin: '0 0 16px' }}>Accéder à DadUp</p>
        
        <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '16px', margin: '0 0 36px' }}>49,99 € en paiement unique, accès immédiat</p>
        <a href="/tarifs" style={{ background: C.gold, color: '#ffffff', padding: '18px 48px', borderRadius: '32px', fontSize: '16px', fontWeight: 800, textDecoration: 'none', display: 'inline-block' }}>
          Voir l&apos;offre
        </a>
      </section>

      {/* FOOTER */}
      <footer style={{ background: C.dark, borderTop: '1px solid #2e3848', padding: '32px 40px' }}>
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
              <a href="/contact" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', textDecoration: 'none' }}>Contactez-nous</a>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: '12px', paddingTop: '12px', borderTop: '1px solid #2e3848' }}>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' as const }}>
              <a href="/cgv" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', textDecoration: 'none' }}>CGV</a>
              <a href="/confidentialite" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', textDecoration: 'none' }}>Confidentialité</a>
              <a href="/mentions-legales" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', textDecoration: 'none' }}>Mentions légales</a>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', margin: 0 }}>Il ne remplace pas l&apos;avis d&apos;un médecin.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
