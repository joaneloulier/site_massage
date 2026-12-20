function Contact() {
  return (
    <main className="contact">
      <h1>Contact</h1>
      <section>
        <h2>Adresse</h2>
        <p>5 Rue des Joncs, Lanta</p>
      </section>
      <section>
        <h2>Téléphone</h2>
        {/* tel: ouvre l'appel directement sur un téléphone */}
        <p>
          <a href="tel:+33752456932">07 52 45 69 32</a>
        </p>
      </section>
      <section>
        <h2>Horaires</h2>
        <p>Du lundi au samedi, de 10 h à 19 h</p>
      </section>
    </main>
  )
}

export default Contact
