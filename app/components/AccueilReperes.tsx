// ── Accueil : « Tu n'as pas besoin de tout savoir » + extrait lisible d'une semaine ──
// Même grille que la page Sources : titre à gauche, contenu à droite.

const BENEFICES = [
  { titre: 'Comprendre', onglet: 'Onglet Bébé', texte: 'Ce qui se passe pour bébé et ce que traverse ta partenaire, semaine après semaine.',
    icone: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
  { titre: 'Préparer', onglet: 'Onglet Préparer', texte: 'Les rendez-vous, la valise, la maternité et les questions à poser.',
    icone: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
  { titre: 'Trouver ta place', onglet: 'Onglet Toi', texte: 'Des repères pour t’impliquer et construire ton lien avec bébé.',
    icone: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z' },
];

const MISSIONS = [
  'Bloquer une demi-journée pour l’échographie T1 et filmer si c’est autorisé',
  'Rester disponible quand les résultats arrivent',
  'Décider ensemble de l’annonce : quand, à qui, comment',
];

export default function AccueilReperes() {
  return (
    <>
      <style>{`
        .ar-section{padding:88px 40px;}
        .ar-blanc{background:#ffffff;border-top:1px solid #E6E0D5;border-bottom:1px solid #E6E0D5;}
        .ar-grille{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);column-gap:80px;align-items:start;}
        .ar-surtitre{color:#9C4A2E;font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase;margin:0 0 16px;}
        .ar-titre{color:#15263A;font-size:30px!important;font-weight:800;line-height:1.22;letter-spacing:-0.3px;margin:0 0 16px;}
        .ar-intro{color:#3D4A55;font-size:16px;line-height:1.75;margin:0;}
        .ar-liste{list-style:none;border-top:1px solid #E6E0D5;margin:0;padding:0;}
        .ar-liste li{display:grid;grid-template-columns:76px minmax(0,190px) minmax(0,1fr);column-gap:20px;align-items:center;padding:22px 0;border-bottom:1px solid #E6E0D5;}
        .ar-icone{width:48px;height:48px;border-radius:50%;background:#F8E9DF;display:flex;align-items:center;justify-content:center;}
        .ar-b-titre{color:#15263A;font-size:17px;font-weight:800;line-height:1.3;margin:0;}
        .ar-b-onglet{color:#56616B;font-size:12.5px;font-weight:700;margin:4px 0 0;}
        .ar-b-texte{color:#3D4A55;font-size:15px;line-height:1.65;margin:0;}
        .ar-extrait{background:#F6F1E9;border:1px solid #E6E0D5;border-radius:22px;padding:30px 32px;}
        .ar-ex-tete{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:18px;border-bottom:1px solid #E6E0D5;}
        .ar-ex-bloc{padding:20px 0;border-bottom:1px solid #E6E0D5;}
        .ar-ex-bloc:last-child{border-bottom:0;padding-bottom:0;}
        .ar-ex-label{color:#9C4A2E;font-size:12px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 8px;}
        .ar-ex-texte{color:#15263A;font-size:16px;line-height:1.7;margin:0;}
        .ar-case{display:flex;gap:12px;align-items:flex-start;color:#15263A;font-size:15.5px;line-height:1.55;margin:0 0 10px;}
        .ar-case:last-child{margin-bottom:0;}
        .ar-case span{width:20px;height:20px;border-radius:6px;border:2px solid #B4593A;flex-shrink:0;margin-top:2px;background:#fff;}
        @media(max-width:980px){.ar-grille{grid-template-columns:1fr;row-gap:32px;}}
        @media(max-width:768px){
          .ar-section{padding:56px 20px;}
          .ar-titre{font-size:26px!important;}
          .ar-liste li{grid-template-columns:64px minmax(0,1fr);row-gap:6px;align-items:start;padding:18px 0;}
          .ar-liste li > :first-child{grid-row:1 / span 2;}
          .ar-liste li > :nth-child(n+2){grid-column:2;}
          .ar-extrait{padding:22px 20px;}
        }
      `}</style>

      {/* Reconnaissance + 3 bénéfices */}
      <section className="ar-section">
        <div className="ar-grille">
          <header>
            <p className="ar-surtitre">À ton rythme</p>
            <h2 className="ar-titre">Tu n&apos;as pas besoin de tout savoir pour commencer.</h2>
            <p className="ar-intro">Tu peux avoir envie d&apos;être présent et te demander comment. DadUp te donne des repères, semaine après semaine.</p>
          </header>
          <ul className="ar-liste">
            {BENEFICES.map((b) => (
              <li key={b.titre}>
                <span className="ar-icone" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B4593A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={b.icone} /></svg>
                </span>
                <div>
                  <p className="ar-b-titre">{b.titre}</p>
                  <p className="ar-b-onglet">{b.onglet}</p>
                </div>
                <p className="ar-b-texte">{b.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extrait lisible d'une semaine */}
      <section className="ar-section ar-blanc">
        <div className="ar-grille">
          <header>
            <p className="ar-surtitre">Un extrait</p>
            <h2 className="ar-titre">À quoi ressemble une semaine dans DadUp</h2>
            <p className="ar-intro">Voici ce que tu lis à la 12e semaine. Chaque semaine suit le même principe : bébé, ton rôle, tes missions.</p>
          </header>
          <div className="ar-extrait">
            <div className="ar-ex-tete">
              <p style={{ color: '#15263A', fontSize: '20px', fontWeight: 800, margin: 0 }}>Semaine 12, la fin du 1er trimestre</p>
              <p style={{ color: '#56616B', fontSize: '14px', fontWeight: 700, margin: 0 }}>5,4 cm, 14 g</p>
            </div>
            <div className="ar-ex-bloc">
              <p className="ar-ex-label">Bébé cette semaine</p>
              <p className="ar-ex-texte">Le visage est pleinement reconnaissable. Bébé peut avaler, sucer et faire des grimaces. L&apos;échographie du premier trimestre a lieu cette semaine.</p>
            </div>
            <div className="ar-ex-bloc">
              <p className="ar-ex-label">Ton rôle</p>
              <p className="ar-ex-texte">Les résultats de l&apos;échographie peuvent prendre quelques jours et générer de l&apos;anxiété. Sois disponible, pas envahissant.</p>
            </div>
            <div className="ar-ex-bloc">
              <p className="ar-ex-label">Tes missions</p>
              {MISSIONS.map((m) => <p key={m} className="ar-case"><span aria-hidden="true" />{m}</p>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
