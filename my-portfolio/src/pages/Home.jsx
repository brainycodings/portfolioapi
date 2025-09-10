export default function Home() {
return (
<div className="container">
<h1>Bonjour, je m'appelle John Doe. Bienvenue sur mon portfolio !</h1>
<p>
Depuis quelques mois, j'apprends le développement web grâce à The Hacking Project. J'ai ainsi pu apprendre à
utiliser Ruby, Rails, JavaScript et React.
</p>
<div className="card" style={{ marginTop:16 }}>
<h2>Contact</h2>
<p>
Vous souhaitez discuter avec moi, que ce soit pour me proposer un poste ou pour passer le temps ? Remplissez
le formulaire ci-dessous, je vous contacterai dès que je le peux.
</p>
<form onSubmit={(e) => { e.preventDefault(); alert('Merci ! (envoi non implémenté)'); }}>
<div style={{ display:'grid', gap:8 }}>
<label>
Sujet
<input name="subject" placeholder="Sujet" />
</label>
<label>
Message
<textarea name="message" rows="5" placeholder="Votre message..." />
</label>
<button type="submit">Envoyer</button>
</div>
</form>
</div>
</div>
);
}