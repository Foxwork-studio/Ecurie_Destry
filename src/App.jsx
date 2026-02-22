import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, message } = formData;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback("Il manque quelques infos, pense à remplir tous les champs.");
      return;
    }

    setFeedback("Top, votre message est bien parti. On vous répond vite.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a href="#accueil" className="brand">Écurie des Prés Dorés</a>
          <nav>
            <ul className="menu">
              <li><a href="#prestations">Prestations</a></li>
              <li><a href="#pension">Pension</a></li>
              <li><a href="#tarifs">Tarifs</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="container hero-layout">
            <div className="hero-content">
              <p className="eyebrow">Écurie conviviale à la campagne</p>
              <h1>Une pension où votre cheval se sent comme à la maison</h1>
              <p className="subtitle">
                Chez nous, ça vit au rythme des chevaux : grand air, attention
                quotidienne, installations propres et ambiance simple, pro et sympa.
              </p>
              <div className="hero-cta">
                <a href="#contact" className="btn btn-primary">Demander une visite</a>
                <a href="#tarifs" className="btn btn-outline">Voir les tarifs</a>
              </div>
            </div>
            <figure className="hero-image-wrap">
              <img
                className="hero-image"
                src="/images/20241126_164258.jpg"
                alt="Cheval à l'écurie"
              />
              <figcaption className="hero-note">
                Les rateliers et les abreuvoirs dans les boxes sont vérifiés chaque jour.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="prestations" className="section">
          <div className="container">
            <h2>Nos prestations</h2>
            <div className="grid cards-3">
              <article className="card">
                <h3>Soins quotidiens</h3>
                <p>
                  Foin et rations chaque jour, œil attentif matin et soir,
                  couvertures gérées et suivi régulier de l’état général.
                </p>
              </article>
              <article className="card">
                <h3>Installations</h3>
                <p>
                  Carrière, aire de pansage, sellerie sécurisée, douche et accès
                  direct aux balades autour de l’écurie.
                </p>
              </article>
              <article className="card">
                <h3>Accompagnement</h3>
                <p>
                  Conseils adaptés à votre duo, organisation simple du quotidien et
                  échanges réguliers avec les propriétaires.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="pension" className="section section-alt">
          <div className="container">
            <h2>Formules de pension</h2>
            <div className="grid cards-2">
              <article className="card">
                <h3>Pension Pré</h3>
                <p>Vie au pré avec abri, foin selon la saison et routine stable.</p>
                <ul>
                  <li>Surveillance quotidienne</li>
                  <li>Eau contrôlée et clôtures vérifiées</li>
                  <li>Distribution des compléments (si fournis)</li>
                </ul>
              </article>
              <article className="card">
                <h3>Pension Box / Pré</h3>
                <p>
                  Box paillé confortable avec sorties régulières au paddock.
                </p>
                <ul>
                  <li>Curage et paillage inclus</li>
                  <li>2 repas + foin quotidien</li>
                  <li>Sortie et rentrée encadrées</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="tarifs" className="section">
          <div className="container">
            <h2>Tarifs indicatifs</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Formule</th>
                    <th>Contenu</th>
                    <th>Prix / mois</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Pension Pré</td>
                    <td>Hébergement extérieur + surveillance</td>
                    <td>à partir de 280 €</td>
                  </tr>
                  <tr>
                    <td>Pension Box / Pré</td>
                    <td>Box paillé + sorties paddock + soins courants</td>
                    <td>à partir de 460 €</td>
                  </tr>
                  <tr>
                    <td>Options</td>
                    <td>Travail du cheval, couvertures, soins spécifiques</td>
                    <td>sur devis</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="muted">
              Tarifs indicatifs : on s’adapte toujours aux besoins réels de votre
              cheval et de votre organisation.
            </p>
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container contact-layout">
            <div>
              <h2>Contact</h2>
              <p>
                Une question, une visite, un projet pension ? Écrivez-nous,
                on vous répond avec plaisir.
              </p>
              <ul className="contact-list">
                <li><strong>Téléphone :</strong> 06 00 00 00 00</li>
                <li><strong>Email :</strong> contact@ecurie-pres-dores.fr</li>
                <li><strong>Adresse :</strong> 12 route des Cavaliers, 00000</li>
              </ul>
            </div>
            <form id="contact-form" className="contact-form" noValidate onSubmit={handleSubmit}>
              <label htmlFor="name">Nom</label>
              <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} />

              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} />

              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" required value={formData.message} onChange={handleChange} />

              <button type="submit" className="btn btn-primary">Envoyer</button>
              <p id="form-feedback" className="muted" aria-live="polite">{feedback}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Écurie des Prés Dorés — À bientôt aux écuries.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
