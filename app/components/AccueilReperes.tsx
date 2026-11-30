// ── Accueil : « Tu n'as pas besoin de tout savoir » et les 3 bénéfices ──
// Même grille que la page Sources : titre à gauche, contenu à droite.

const BENEFICES = [
  { titre: 'Comprendre', texte: 'Ce qui se passe pour bébé et ce que traverse ta partenaire, semaine après semaine.',
    icone: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
  { titre: 'Préparer', texte: 'Les rendez-vous, la valise, la maternité et les questions à poser.',
    icone: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
  { titre: 'Trouver ta place', texte: 'Des repères pour t’impliquer et construire ton lien avec bébé.',
    icone: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
];

export default function AccueilReperes() {
  return (
    <>
      <style>{`
        .ar-lien{display:inline-block;margin-top:22px;color:#15263A;font-size:15px;font-weight:700;text-decoration:none;border-bottom:2px solid #B4593A;padding-bottom:2px;}
        .ar-liste{list-style:none;border-top:1px solid #E6E0D5;margin:0;padding:0;}
        .ar-liste li{display:grid;grid-template-columns:76px minmax(0,190px) minmax(0,1fr);column-gap:20px;align-items:center;padding:22px 0;border-bottom:1px solid #E6E0D5;}
        .ar-icone{width:48px;height:48px;border-radius:50%;background:#F8E9DF;display:flex;align-items:center;justify-content:center;}
        .ar-b-titre{color:#15263A;font-size:17px;font-weight:800;line-height:1.3;margin:0;}
        .ar-b-texte{color:#3D4A55;font-size:15px;line-height:1.65;margin:0;}
        @media(max-width:768px){
          .ar-liste li{grid-template-columns:64px minmax(0,1fr);row-gap:6px;align-items:start;padding:18px 0;}
          .ar-liste li > :first-child{grid-row:1 / span 2;}
          .ar-liste li > :nth-child(n+2){grid-column:2;}
          }
      `}</style>

      {/* Reconnaissance + 3 bénéfices */}
      <section className="ar-section s-sec">
        <div className="s-wrap"><div className="ar-grille s-split">
          <header>
            <p className="ar-surtitre s-sur">À ton rythme</p>
            <h2 className="ar-titre s-h2">Tu n&apos;as pas besoin de tout savoir pour commencer.</h2>
            <p className="ar-intro s-lead">Tu peux avoir envie d&apos;être présent et te demander comment. DadUp te donne des repères, semaine après semaine.</p>
            <a className="ar-lien" href="/pourquoi">Pourquoi ça change tout →</a>
          </header>
          <ul className="ar-liste">
            {BENEFICES.map((b) => (
              <li key={b.titre}>
                <span className="ar-icone" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B4593A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={b.icone} /></svg>
                </span>
                <p className="ar-b-titre">{b.titre}</p>
                <p className="ar-b-texte">{b.texte}</p>
              </li>
            ))}
          </ul>
        </div></div>
      </section>
    </>
  );
}
