/* eslint-disable @next/next/no-img-element */
export default function Desktop() {
  return (
    <div className="desktop">
<div style={{ fontFamily: 'var(--font-geist-sans), Inter, system-ui, sans-serif', color: '#52525B', fontSize: '15px', lineHeight: '1.6', background: '#fff' }}>

{/* Nav */}
<header style={{ position: 'sticky', top: '0', zIndex: '10', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #E4E4E7' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '12px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
<div style={{ display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}>
<a href="#top" aria-label="Tikeo, accueil"><img src="logo.svg" alt="Tikeo" style={{ height: '28px', width: 'auto', display: 'block' }} /></a>
<nav aria-label="Navigation principale" style={{ display: 'flex', flexWrap: 'wrap', gap: '2px', fontSize: '14px', fontWeight: '500' }}>
<a className="ghost" href="#comparaison" style={{ padding: '8px 12px', borderRadius: '6px', color: '#52525B' }}>Comparer</a>
<a className="ghost" href="#fonctionnalites" style={{ padding: '8px 12px', borderRadius: '6px', color: '#52525B' }}>Fonctionnalités</a>
<a className="ghost" href="#secteurs" style={{ padding: '8px 12px', borderRadius: '6px', color: '#52525B' }}>Secteurs</a>
<a className="ghost" href="#tarifs" style={{ padding: '8px 12px', borderRadius: '6px', color: '#52525B' }}>Tarifs</a>
<a className="ghost" href="#faq" style={{ padding: '8px 12px', borderRadius: '6px', color: '#52525B' }}>FAQ</a>
</nav>
</div>
<div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
<a className="ghost" href="#" style={{ fontSize: '14px', fontWeight: '500', padding: '8px 14px', borderRadius: '6px' }}>Se connecter</a>
<a className="btn" href="#tarifs" style={{ background: '#09090B', color: '#FAFAFA', fontSize: '14px', fontWeight: '500', padding: '8px 16px', borderRadius: '6px' }}>Créer ma page</a>
</div>
</div>
</header>

{/* Hero */}
<section id="top" style={{ backgroundImage: 'linear-gradient(#F4F4F5 1px, transparent 1px), linear-gradient(90deg, #F4F4F5 1px, transparent 1px)', backgroundSize: '48px 48px' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '104px 24px 64px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '22px' }}>
<span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fff', border: '1px solid #E4E4E7', borderRadius: '999px', padding: '4px 12px 4px 4px', fontSize: '13px', fontWeight: '500', color: '#09090B' }}><span style={{ background: '#E61C5A', color: '#fff', borderRadius: '999px', padding: '1px 8px', fontSize: '12px' }}>Nouveau</span>Paiement Mobile Money intégré</span>
<h1 style={{ fontSize: '64px', lineHeight: '1.05', letterSpacing: '-2px', maxWidth: '860px', fontWeight: '700' }}>Vos clients réservent et paient. Vous, vous travaillez.</h1>
<p style={{ fontSize: '18px', maxWidth: '620px' }}>Une page de réservation à votre nom, un agenda toujours à jour et l'acompte payé par Mobile Money. Fini les rendez-vous gérés sur WhatsApp.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '6px' }}>
<a className="btn" href="#tarifs" style={{ background: '#09090B', color: '#FAFAFA', fontSize: '15px', fontWeight: '500', padding: '11px 22px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>Créer ma page gratuitement<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
<a className="ghost" href="#etapes" style={{ background: '#fff', border: '1px solid #E4E4E7', color: '#09090B', fontSize: '15px', fontWeight: '500', padding: '11px 22px', borderRadius: '8px' }}>Voir comment ça marche</a>
</div>
<p style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A' }}>Gratuit pour démarrer · Sans abonnement · Prêt en quelques minutes</p>

{/* Aperçu produit */}
<div style={{ width: '100%', marginTop: '40px', background: '#fff', border: '1px solid #E4E4E7', borderRadius: '14px', boxShadow: '0 24px 60px -30px rgba(9,9,11,0.25)', overflow: 'hidden', textAlign: 'left' }}>
<div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #E4E4E7', padding: '10px 16px' }}>
<span style={{ display: 'flex', gap: '6px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E4E4E7' }}></span><span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E4E4E7' }}></span><span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E4E4E7' }}></span></span>
<span style={{ flex: '1', maxWidth: '320px', margin: '0 auto', background: '#F4F4F5', borderRadius: '6px', padding: '4px 12px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', textAlign: 'center' }}>tikeo.pro/dashboard</span>
</div>
<div style={{ display: 'flex', flexWrap: 'wrap' }}>
<div style={{ flex: '0 0 210px', borderRight: '1px solid #E4E4E7', padding: '18px 14px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '14px' }}>
<p style={{ fontSize: '12px', fontWeight: '500', color: '#71717A', padding: '0 10px 6px' }}>Studio Beauté</p>
<span style={{ background: '#F4F4F5', color: '#09090B', fontWeight: '500', borderRadius: '6px', padding: '7px 10px' }}>Agenda</span>
<span style={{ padding: '7px 10px' }}>Réservations</span>
<span style={{ padding: '7px 10px' }}>Prestations</span>
<span style={{ padding: '7px 10px' }}>Paiements</span>
<span style={{ padding: '7px 10px' }}>Ma page</span>
</div>
<div style={{ flex: '999 1 600px', minWidth: '0', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '10px', padding: '14px' }}><p style={{ fontSize: '13px' }}>Réservations cette semaine</p><p style={{ fontSize: '26px', fontWeight: '600', color: '#09090B', letterSpacing: '-0.5px' }}>[X]</p></div>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '10px', padding: '14px' }}><p style={{ fontSize: '13px' }}>Acomptes encaissés</p><p style={{ fontSize: '26px', fontWeight: '600', color: '#09090B', letterSpacing: '-0.5px' }}>[MONTANT] FCFA</p></div>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '10px', padding: '14px' }}><p style={{ fontSize: '13px' }}>Solde disponible</p><p style={{ fontSize: '26px', fontWeight: '600', color: '#09090B', letterSpacing: '-0.5px' }}>[MONTANT] FCFA</p></div>
</div>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '10px', overflow: 'hidden', fontSize: '14px' }}>
<div style={{ display: 'grid', gridTemplateColumns: '90px minmax(0, 2fr) minmax(0, 2fr) 130px', gap: '12px', padding: '10px 14px', background: '#FAFAFA', borderBottom: '1px solid #E4E4E7', fontSize: '12px', fontWeight: '500', color: '#71717A' }}><span>Heure</span><span>Client</span><span>Prestation</span><span>Paiement</span></div>
<div style={{ display: 'grid', gridTemplateColumns: '90px minmax(0, 2fr) minmax(0, 2fr) 130px', gap: '12px', padding: '11px 14px', borderBottom: '1px solid #F4F4F5', alignItems: 'center' }}><span style={{ fontFamily: 'var(--font-geist-mono), monospace', color: '#09090B' }}>09:00</span><span style={{ color: '#09090B' }}>Aïcha K.</span><span>Tresses + soin</span><span style={{ justifySelf: 'start', background: '#DCFCE7', color: '#166534', borderRadius: '999px', padding: '1px 9px', fontSize: '12px', fontWeight: '500' }}>Acompte payé</span></div>
<div style={{ display: 'grid', gridTemplateColumns: '90px minmax(0, 2fr) minmax(0, 2fr) 130px', gap: '12px', padding: '11px 14px', borderBottom: '1px solid #F4F4F5', alignItems: 'center' }}><span style={{ fontFamily: 'var(--font-geist-mono), monospace', color: '#09090B' }}>10:30</span><span style={{ color: '#09090B' }}>Mariam D.</span><span>Brushing</span><span style={{ justifySelf: 'start', background: '#DCFCE7', color: '#166534', borderRadius: '999px', padding: '1px 9px', fontSize: '12px', fontWeight: '500' }}>Payé</span></div>
<div style={{ display: 'grid', gridTemplateColumns: '90px minmax(0, 2fr) minmax(0, 2fr) 130px', gap: '12px', padding: '11px 14px', alignItems: 'center' }}><span style={{ fontFamily: 'var(--font-geist-mono), monospace', color: '#09090B' }}>14:00</span><span style={{ color: '#09090B' }}>Fatou S.</span><span>Tresses + soin</span><span style={{ justifySelf: 'start', border: '1px solid #E4E4E7', color: '#3F3F46', borderRadius: '999px', padding: '0 9px', fontSize: '12px', fontWeight: '500' }}>En attente</span></div>
</div>
</div>
</div>
</div>
</div>
</section>

{/* Comparaison */}
<section id="comparaison" style={{ borderTop: '1px solid #E4E4E7', background: '#FAFAFA' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '96px 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
<div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
<p style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#E61C5A' }}>Le constat</p>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px', width: '660px' }}>Gérer ses rendez-vous sur WhatsApp, c'est un deuxième métier</h2>
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '16px' }}>
<div style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}><h3 style={{ fontSize: '20px' }}>Sans Tikeo</h3><span style={{ border: '1px solid #E4E4E7', borderRadius: '999px', padding: '1px 10px', fontSize: '12px', fontWeight: '500', color: '#52525B' }}>WhatsApp &amp; carnet</span></div>
<div style={{ height: '1px', background: '#E4E4E7' }}></div>
<div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#52525B' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>Le téléphone sonne en pleine prestation.</p>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#52525B' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>Des clients réservent, puis ne viennent pas.</p>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#52525B' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>Deux clients sur le même créneau, le carnet resté à la maison.</p>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#52525B' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>Des demandes à 23 h, sans réponse le matin.</p>
</div>
</div>
<div style={{ background: '#09090B', border: '1px solid #09090B', borderRadius: '12px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}><h3 style={{ fontSize: '20px', color: '#FAFAFA' }}>Avec Tikeo</h3><span style={{ background: '#E61C5A', color: '#fff', borderRadius: '999px', padding: '1px 10px', fontSize: '12px', fontWeight: '500' }}>recommandé</span></div>
<div style={{ height: '1px', background: '#27272A' }}></div>
<div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#E4E4E7' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>Vos clients réservent seuls, sur votre page.</p>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#E4E4E7' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>L'acompte est payé à la réservation : il vient, ou vous êtes payé.</p>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#E4E4E7' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>Chaque créneau pris disparaît aussitôt de votre page.</p>
<p style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '15px', color: '#E4E4E7' }}><svg aria-hidden="true" style={{ flex: 'none', marginTop: '3px' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>La confirmation part automatiquement, de jour comme de nuit.</p>
</div>
<p style={{ marginTop: 'auto', paddingTop: '8px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#A1A1AA' }}>24 h/24 · votre agenda reste ouvert</p>
</div>
</div>
</div>
</section>

{/* Comment ça marche */}
<section id="etapes" style={{ borderTop: '1px solid #E4E4E7' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '96px 24px', display: 'flex', flexDirection: 'column', gap: '48px' }}>
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '12px' }}>
<p style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#E61C5A' }}>En 03 étapes</p>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px' }}>Comment ça marche</h2>
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>

{/* Étape 1 */}
<div className="step" style={{ border: '1px solid #E4E4E7', borderRadius: '16px', background: 'linear-gradient(#FAFAFA, #fff)', height: '600px', boxSizing: 'border-box', padding: '44px 28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px', overflow: 'hidden' }}>
<span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A', border: '1px solid #E4E4E7', borderRadius: '999px', padding: '1px 10px', background: '#fff' }}>01</span>
<h3 style={{ fontSize: '24px', letterSpacing: '-0.6px' }}>Créez votre page</h3>
<p style={{ fontSize: '15px', maxWidth: '280px' }}>Nom, téléphone et vos prestations. Votre page est prête en quelques minutes.</p>
<div className="phone" aria-hidden="true" style={{ marginTop: 'auto', width: '250px', height: '340px', boxSizing: 'border-box', background: '#09090B', borderRadius: '40px 40px 0 0', padding: '9px 9px 0' }}>
<div style={{ height: '100%', background: '#fff', borderRadius: '32px 32px 0 0', padding: '12px 16px 0', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '9px', textAlign: 'left', overflow: 'hidden' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', fontWeight: '600', color: '#09090B' }}><span>10:16</span><span style={{ width: '72px', height: '20px', borderRadius: '999px', background: '#09090B' }}></span><span style={{ display: 'flex', gap: '3px' }}><span style={{ width: '12px', height: '7px', borderRadius: '2px', background: '#09090B' }}></span><span style={{ width: '16px', height: '7px', borderRadius: '2px', background: '#09090B' }}></span></span></div>
<img src="logo.svg" alt="" style={{ height: '20px', width: 'auto', alignSelf: 'center', marginTop: '6px' }} />
<p style={{ fontSize: '17px', fontWeight: '700', color: '#09090B', textAlign: 'center', letterSpacing: '-0.4px' }}>Créer ma page</p>
<div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}><span style={{ fontSize: '10px', fontWeight: '600', color: '#09090B' }}>Nom de l'activité</span><span style={{ border: '1.5px solid #09090B', borderRadius: '7px', padding: '6px 8px', fontSize: '11px', color: '#09090B', display: 'flex', alignItems: 'center' }}><span className="typing">Studio Beauté</span><span className="caret" style={{ width: '1px', height: '12px', background: '#09090B', marginLeft: '1px' }}></span></span></div>
<div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}><span style={{ fontSize: '10px', fontWeight: '600', color: '#09090B' }}>Téléphone</span><span style={{ border: '1px solid #E4E4E7', borderRadius: '7px', padding: '6px 8px', fontSize: '11px', color: '#A1A1AA' }}>Ex : 01 97 00 00 00</span></div>
<div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}><span style={{ fontSize: '10px', fontWeight: '600', color: '#09090B' }}>Prestations</span><span className="pop" style={{ border: '1px solid #E4E4E7', borderRadius: '7px', padding: '6px 8px', fontSize: '11px', display: 'flex', justifyContent: 'space-between', color: '#09090B', animationDelay: '1.6s' }}><span>Tresses + soin</span><span style={{ color: '#71717A' }}>2 h</span></span><span className="pop" style={{ border: '1px solid #E4E4E7', borderRadius: '7px', padding: '6px 8px', fontSize: '11px', display: 'flex', justifyContent: 'space-between', color: '#09090B', animationDelay: '2s' }}><span>Brushing</span><span style={{ color: '#71717A' }}>45 min</span></span></div>
<span style={{ background: '#09090B', color: '#fff', borderRadius: '8px', padding: '8px', fontSize: '11px', fontWeight: '600', textAlign: 'center' }}>Continuer</span>
</div>
</div>
</div>

{/* Étape 2 */}
<div className="step" style={{ border: '1px solid #E4E4E7', borderRadius: '16px', background: 'linear-gradient(#FAFAFA, #fff)', height: '600px', boxSizing: 'border-box', padding: '44px 28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px', overflow: 'hidden', animationDelay: '.12s' }}>
<span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A', border: '1px solid #E4E4E7', borderRadius: '999px', padding: '1px 10px', background: '#fff' }}>02</span>
<h3 style={{ fontSize: '24px', letterSpacing: '-0.6px' }}>Partagez votre lien</h3>
<p style={{ fontSize: '15px', maxWidth: '280px' }}>Dans votre statut WhatsApp, votre bio Instagram ou sur votre site.</p>
<div className="phone" aria-hidden="true" style={{ marginTop: 'auto', width: '250px', height: '340px', boxSizing: 'border-box', background: '#09090B', borderRadius: '40px 40px 0 0', padding: '9px 9px 0' }}>
<div style={{ height: '100%', background: '#fff', borderRadius: '32px 32px 0 0', padding: '12px 16px 0', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left', overflow: 'hidden' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', fontWeight: '600', color: '#09090B' }}><span>10:16</span><span style={{ width: '72px', height: '20px', borderRadius: '999px', background: '#09090B' }}></span><span style={{ display: 'flex', gap: '3px' }}><span style={{ width: '12px', height: '7px', borderRadius: '2px', background: '#09090B' }}></span><span style={{ width: '16px', height: '7px', borderRadius: '2px', background: '#09090B' }}></span></span></div>
<img src="logo.svg" alt="" style={{ height: '20px', width: 'auto', alignSelf: 'flex-start', marginTop: '6px' }} />
<p style={{ fontSize: '13px', fontWeight: '600', color: '#09090B' }}>Ma page</p>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '10px', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px', background: '#FAFAFA' }}>
<p style={{ fontSize: '10px', fontWeight: '600', color: '#09090B' }}>Votre lien de réservation</p>
<span style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '7px', padding: '6px 8px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: '10px', color: '#09090B' }}>tikeo.pro/<span style={{ color: '#E61C5A' }}>studio-beaute</span></span>
<span className="pulse" style={{ alignSelf: 'flex-start', background: '#E61C5A', color: '#fff', borderRadius: '999px', padding: '5px 12px', fontSize: '10px', fontWeight: '600' }}>Copier le lien</span>
</div>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '10px', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
<p style={{ fontSize: '10px', fontWeight: '600', color: '#09090B' }}>Partager sur</p>
<div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', fontSize: '10px', fontWeight: '500', color: '#09090B' }}>
<span className="pop" style={{ border: '1px solid #E4E4E7', borderRadius: '999px', padding: '3px 9px', animationDelay: '.6s' }}>WhatsApp</span>
<span className="pop" style={{ border: '1px solid #E4E4E7', borderRadius: '999px', padding: '3px 9px', animationDelay: '.8s' }}>Instagram</span>
<span className="pop" style={{ border: '1px solid #E4E4E7', borderRadius: '999px', padding: '3px 9px', animationDelay: '1s' }}>Facebook</span>
<span className="pop" style={{ border: '1px solid #E4E4E7', borderRadius: '999px', padding: '3px 9px', animationDelay: '1.2s' }}>Mon site</span>
</div>
</div>
</div>
</div>
</div>

{/* Étape 3 */}
<div className="step" style={{ border: '1px solid #E4E4E7', borderRadius: '16px', background: 'linear-gradient(#FAFAFA, #fff)', height: '600px', boxSizing: 'border-box', padding: '44px 28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px', overflow: 'hidden', animationDelay: '.24s' }}>
<span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A', border: '1px solid #E4E4E7', borderRadius: '999px', padding: '1px 10px', background: '#fff' }}>03</span>
<h3 style={{ fontSize: '24px', letterSpacing: '-0.6px' }}>Recevez et encaissez</h3>
<p style={{ fontSize: '15px', maxWidth: '280px' }}>Le client réserve et paie l'acompte. Vous êtes notifié, même quand vous travaillez.</p>
<div className="phone" aria-hidden="true" style={{ marginTop: 'auto', width: '250px', height: '340px', boxSizing: 'border-box', background: '#09090B', borderRadius: '40px 40px 0 0', padding: '9px 9px 0' }}>
<div style={{ height: '100%', background: '#18181B', borderRadius: '32px 32px 0 0', padding: '12px 10px 0', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '7px', textAlign: 'left', overflow: 'hidden' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', fontWeight: '600', color: '#fff', padding: '0 6px' }}><span>21:49</span><span style={{ width: '72px', height: '20px', borderRadius: '999px', background: '#000' }}></span><span style={{ display: 'flex', gap: '3px' }}><span style={{ width: '12px', height: '7px', borderRadius: '2px', background: '#fff' }}></span><span style={{ width: '16px', height: '7px', borderRadius: '2px', background: '#fff' }}></span></span></div>
<div className="notif" style={{ marginTop: '8px', background: 'rgba(255,255,255,0.12)', borderRadius: '14px', padding: '8px 10px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}><span style={{ flex: 'none', width: '24px', height: '24px', borderRadius: '6px', background: '#E61C5A' }}></span><span style={{ fontSize: '10px', lineHeight: '1.35', color: '#E4E4E7' }}><b style={{ color: '#fff' }}>Nouvelle réservation</b> · maintenant<br />Aïcha K. · Tresses + soin · Sam. 10:30</span></div>
<div className="notif" style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '14px', padding: '8px 10px', display: 'flex', gap: '8px', alignItems: 'flex-start', animationDelay: '.5s' }}><span style={{ flex: 'none', width: '24px', height: '24px', borderRadius: '6px', background: '#16A34A' }}></span><span style={{ fontSize: '10px', lineHeight: '1.35', color: '#E4E4E7' }}><b style={{ color: '#fff' }}>Acompte reçu</b> · maintenant<br />[MONTANT] FCFA par Mobile Money</span></div>
<div className="notif" style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '14px', padding: '8px 10px', display: 'flex', gap: '8px', alignItems: 'flex-start', animationDelay: '1s' }}><span style={{ flex: 'none', width: '24px', height: '24px', borderRadius: '6px', background: '#E61C5A' }}></span><span style={{ fontSize: '10px', lineHeight: '1.35', color: '#E4E4E7' }}><b style={{ color: '#fff' }}>Nouvelle réservation</b> · il y a 2 min<br />Mariam D. · Brushing · Sam. 14:00</span></div>
<div className="notif" style={{ background: 'rgba(255,255,255,0.12)', borderRadius: '14px', padding: '8px 10px', display: 'flex', gap: '8px', alignItems: 'flex-start', animationDelay: '1.5s' }}><span style={{ flex: 'none', width: '24px', height: '24px', borderRadius: '6px', background: '#F9B118' }}></span><span style={{ fontSize: '10px', lineHeight: '1.35', color: '#E4E4E7' }}><b style={{ color: '#fff' }}>Rappel envoyé</b> · il y a 1 h<br />Fatou S. · demain 09:00</span></div>
</div>
</div>
</div>

</div>
</div>
</section>

{/* Fonctionnalités */}
<section id="fonctionnalites" style={{ borderTop: '1px solid #E4E4E7' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '96px 24px', display: 'flex', flexDirection: 'column', gap: '48px' }}>
<div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
<p style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#E61C5A' }}>Fonctionnalités</p>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px' }}>Tout ce qu'il faut pour remplir votre agenda</h2>
<p style={{ fontSize: '17px' }}>Une interface claire, pensée pour les indépendant·es et les petites équipes.</p>
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1px', background: '#E4E4E7', border: '1px solid #E4E4E7', borderRadius: '12px', overflow: 'hidden' }}>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 14h4" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Page de réservation</h3><p style={{ fontSize: '14px' }}>Un lien à votre nom avec vos prestations, prix et horaires.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 18h4" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Paiement Mobile Money</h3><p style={{ fontSize: '14px' }}>Acompte ou totalité, depuis le téléphone du client.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Moins de lapins</h3><p style={{ fontSize: '14px' }}>L'acompte engage le client avant le rendez-vous.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Agenda partagé</h3><p style={{ fontSize: '14px' }}>À jour sur téléphone et ordinateur, pour toute l'équipe.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.9 1.9 0 003.4 0" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Confirmations auto</h3><p style={{ fontSize: '14px' }}>Le client reçoit sa confirmation, vous êtes notifié.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><rect x="2" y="6" width="20" height="13" rx="2" /><path d="M2 10h20" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Solde et retraits</h3><p style={{ fontSize: '14px' }}>Retirez vers votre compte Mobile Money quand vous voulez.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Widget pour votre site</h3><p style={{ fontSize: '14px' }}>Une ligne à coller, et on réserve directement chez vous.</p></div>
<div style={{ padding: '24px', background: '#fff', display: 'flex', flexDirection: 'column', gap: '6px' }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg><h3 style={{ fontSize: '16px', marginTop: '10px' }}>Données protégées</h3><p style={{ fontSize: '14px' }}>Vos informations et celles de vos clients restent confidentielles.</p></div>
</div>

</div>
</section>

{/* Secteurs */}
<section id="secteurs" style={{ borderTop: '1px solid #E4E4E7', background: '#FAFAFA' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '96px 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
<div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
<p style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#E61C5A' }}>Secteurs</p>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px' }}>Pensé pour tous les métiers sur rendez-vous</h2>
<p style={{ fontSize: '17px' }}>Si vos clients réservent à l'avance, Tikeo est fait pour vous.</p>
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
<div className="card" style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', minHeight: '200px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #E4E4E7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12" /></svg></span><span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A' }}>01</span></div><h3 style={{ fontSize: '22px', letterSpacing: '-0.5px', marginTop: 'auto', paddingTop: '40px' }}>Beauté</h3><p style={{ fontSize: '14px', marginTop: '4px' }}>Salons, coiffure, barber, nail artists.</p></div>
<div className="card" style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', minHeight: '200px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #E4E4E7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg></span><span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A' }}>02</span></div><h3 style={{ fontSize: '22px', letterSpacing: '-0.5px', marginTop: 'auto', paddingTop: '40px' }}>Bien-être</h3><p style={{ fontSize: '14px', marginTop: '4px' }}>Spas, soins, massages et praticiens.</p></div>
<div className="card" style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', minHeight: '200px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #E4E4E7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span><span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A' }}>03</span></div><h3 style={{ fontSize: '22px', letterSpacing: '-0.5px', marginTop: 'auto', paddingTop: '40px' }}>Santé</h3><p style={{ fontSize: '14px', marginTop: '4px' }}>Cabinets et consultations sur rendez-vous.</p></div>
<div className="card" style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', minHeight: '200px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #E4E4E7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4.5" /></svg></span><span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A' }}>04</span></div><h3 style={{ fontSize: '22px', letterSpacing: '-0.5px', marginTop: 'auto', paddingTop: '40px' }}>Sport</h3><p style={{ fontSize: '14px', marginTop: '4px' }}>Coaching, cours et réservations individuelles.</p></div>
<div className="card" style={{ background: '#fff', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', minHeight: '200px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #E4E4E7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="1.8" strokeLinecap="round"><rect x="5" y="4" width="14" height="16" rx="1.5" /><path d="M8 8h8M8 11h8M8 14h8M8 17h5" /></svg></span><span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#71717A' }}>05</span></div><h3 style={{ fontSize: '22px', letterSpacing: '-0.5px', marginTop: 'auto', paddingTop: '40px' }}>Formation</h3><p style={{ fontSize: '14px', marginTop: '4px' }}>Sessions, ateliers et créneaux programmés.</p></div>
<a href="#" style={{ background: '#09090B', border: '1px solid #09090B', borderRadius: '12px', padding: '24px', minHeight: '200px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', color: '#FAFAFA' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><span style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#FAFAFA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span><span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', color: '#A1A1AA' }}>06</span></div><h3 style={{ fontSize: '22px', letterSpacing: '-0.5px', marginTop: 'auto', paddingTop: '40px', color: '#FAFAFA' }}>Et vous ?</h3><p style={{ fontSize: '14px', marginTop: '4px', color: '#A1A1AA' }}>Si votre activité se réserve, parlons-en.</p></a>
</div>
</div>
</section>

{/* Tarifs */}
<section id="tarifs" style={{ borderTop: '1px solid #E4E4E7' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '96px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
<div style={{ maxWidth: '640px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
<p style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#E61C5A' }}>Tarifs</p>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px' }}>Pas d'abonnement. Vous payez quand vous êtes payé.</h2>
</div>
<div style={{ width: '100%', maxWidth: '440px', display: 'flex', flexDirection: 'column' }}>
<div style={{ border: '1px solid #E4E4E7', borderRadius: '12px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
<div><h3 style={{ fontSize: '18px' }}>Tout inclus</h3><p style={{ fontSize: '14px' }}>Un seul tarif, pour tous les prestataires.</p></div>
<p style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}><span style={{ fontSize: '44px', fontWeight: '700', color: '#09090B', letterSpacing: '-1.5px', lineHeight: '1' }}>[X] %</span><span style={{ fontSize: '14px' }}>par paiement encaissé</span></p>
<div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: '#09090B' }}>
<span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2.4"><path d="M5 12l5 5 9-10" /></svg>Page de réservation et agenda</span>
<span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2.4"><path d="M5 12l5 5 9-10" /></svg>Réservations illimitées</span>
<span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2.4"><path d="M5 12l5 5 9-10" /></svg>Widget pour votre site</span>
<span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2.4"><path d="M5 12l5 5 9-10" /></svg>Sans abonnement, sans engagement</span>
</div>
<a className="btn" href="#" style={{ marginTop: 'auto', background: '#09090B', color: '#FAFAFA', fontSize: '14px', fontWeight: '500', padding: '11px', borderRadius: '8px', textAlign: 'center' }}>Créer ma page gratuitement</a>
</div>
</div>
</div>
</section>

{/* FAQ */}
<section id="faq" style={{ borderTop: '1px solid #E4E4E7' }}>
<div style={{ maxWidth: '720px', margin: '0 auto', padding: '96px 24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px', textAlign: 'center' }}>Questions fréquentes</h2>
<div style={{ borderTop: '1px solid #E4E4E7' }}>
<details style={{ borderBottom: '1px solid #E4E4E7', padding: '16px 0' }}><summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontWeight: '500', fontSize: '15px', color: '#09090B' }}>Faut-il payer un abonnement ?<svg className="chev" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg></summary><p style={{ marginTop: '8px', fontSize: '14px' }}>Non. Créer votre page et recevoir des réservations est gratuit. Une commission s'applique seulement sur les paiements encaissés en ligne.</p></details>
<details style={{ borderBottom: '1px solid #E4E4E7', padding: '16px 0' }}><summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontWeight: '500', fontSize: '15px', color: '#09090B' }}>Comment mes clients paient-ils ?<svg className="chev" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg></summary><p style={{ marginTop: '8px', fontSize: '14px' }}>Par Mobile Money, depuis leur téléphone, au moment de réserver. Vous choisissez un acompte ou la totalité.</p></details>
<details style={{ borderBottom: '1px solid #E4E4E7', padding: '16px 0' }}><summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontWeight: '500', fontSize: '15px', color: '#09090B' }}>Quand est-ce que je reçois mon argent ?<svg className="chev" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg></summary><p style={{ marginTop: '8px', fontSize: '14px' }}>Les paiements s'ajoutent à votre solde Tikeo. Vous demandez un retrait vers votre compte Mobile Money quand vous le souhaitez.</p></details>
<details style={{ borderBottom: '1px solid #E4E4E7', padding: '16px 0' }}><summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontWeight: '500', fontSize: '15px', color: '#09090B' }}>J'ai déjà un site, puis-je l'utiliser ?<svg className="chev" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg></summary><p style={{ marginTop: '8px', fontSize: '14px' }}>Oui. Le widget Tikeo s'ajoute à votre site avec un copier-coller, et vos clients réservent sans le quitter.</p></details>
</div>
</div>
</section>

{/* CTA */}
<section style={{ padding: '0 24px 96px' }}>
<div style={{ maxWidth: '1104px', margin: '0 auto', background: '#09090B', borderRadius: '16px', padding: '64px 32px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
<h2 style={{ fontSize: '40px', lineHeight: '1.1', letterSpacing: '-1.2px', color: '#FAFAFA', maxWidth: '640px' }}>Votre prochain client peut réserver ce soir</h2>
<p style={{ fontSize: '16px', color: '#A1A1AA', maxWidth: '480px' }}>Créez votre page gratuitement et partagez votre lien dès aujourd'hui.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '8px' }}>
<a className="btn" href="#" style={{ background: '#FAFAFA', color: '#09090B', fontSize: '15px', fontWeight: '500', padding: '11px 22px', borderRadius: '8px' }}>Créer ma page gratuitement</a>
<a href="#" style={{ border: '1px solid #3F3F46', color: '#FAFAFA', fontSize: '15px', fontWeight: '500', padding: '11px 22px', borderRadius: '8px' }}>Demander une démo</a>
</div>
</div>
</section>

{/* Footer */}
<footer style={{ borderTop: '1px solid #E4E4E7' }}>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '56px 24px 32px', display: 'flex', flexWrap: 'wrap', gap: '40px', fontSize: '14px' }}>
<div style={{ flex: '2 1 280px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
<img src="logo.svg" alt="Tikeo" style={{ height: '28px', width: 'auto', alignSelf: 'flex-start' }} />
<p style={{ maxWidth: '300px' }}>Réservation et paiement en ligne pour les métiers sur rendez-vous.</p>
</div>
<div style={{ flex: '1 1 140px', display: 'flex', flexDirection: 'column', gap: '8px' }}><p style={{ color: '#09090B', fontWeight: '500' }}>Produit</p><a href="#fonctionnalites" style={{ color: '#52525B' }}>Fonctionnalités</a><a href="#tarifs" style={{ color: '#52525B' }}>Tarifs</a><a href="#faq" style={{ color: '#52525B' }}>FAQ</a></div>
<div style={{ flex: '1 1 140px', display: 'flex', flexDirection: 'column', gap: '8px' }}><p style={{ color: '#09090B', fontWeight: '500' }}>Contact</p><a href="#" style={{ color: '#52525B' }}>[E-MAIL SUPPORT]</a><a href="#" style={{ color: '#52525B' }}>Demander une démo</a></div>
<div style={{ flex: '1 1 140px', display: 'flex', flexDirection: 'column', gap: '8px' }}><p style={{ color: '#09090B', fontWeight: '500' }}>Légal</p><a href="#" style={{ color: '#52525B' }}>Mentions légales</a><a href="#" style={{ color: '#52525B' }}>Confidentialité</a></div>
</div>
<div style={{ maxWidth: '1152px', margin: '0 auto', padding: '16px 24px 32px', fontSize: '13px', color: '#71717A' }}>© 2026 Tikeo</div>
</footer>

</div>

    </div>
  );
}
