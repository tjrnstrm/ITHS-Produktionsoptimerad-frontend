import { useState } from 'react'

export default function Contact() {
    const [sent, setSent] = useState(false)
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: 'bestallning',
        message: ''
    })

    const update = (field) => (e) =>
        setForm({ ...form, [field]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        if (form.name && form.email) {
            setSent(true)
        }
    }
    return (
        <div className="page">
            <h1 className="page-title">Kontakta oss</h1>
            <div className="contact">
                <div>
                    <p>
                        Vill du beställa tårta, boka lokalen eller bara säga
                        hej? Fyll i formuläret så svarar vi inom ett dygn.
                    </p>
                    {sent ? (
                        <div className="success">
                            Tack för ditt meddelande, {form.name}! Vi återkommer
                            snart.
                        </div>
                    ) : (
                        <form className="form" onSubmit={handleSubmit}>
                            <label htmlFor="contact-name" className="sr-only">
                                Namn
                            </label>
                            <input
                                id="contact-name"
                                placeholder="Namn"
                                value={form.name}
                                required
                                onChange={update('name')}
                            />
                            <label htmlFor="contact-email" className="sr-only">
                                E-post
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                required
                                placeholder="E-post"
                                value={form.email}
                                onChange={update('email')}
                            />
                            <label
                                htmlFor="contact-subject"
                                className="sr-only"
                            >
                                Ärende
                            </label>
                            <select
                                id="contact-subject"
                                value={form.subject}
                                aria-label="Välj ärende"
                                onChange={update('subject')}
                            >
                                <option value="bestallning">
                                    Tårtbeställning
                                </option>
                                <option value="bokning">Boka lokalen</option>
                                <option value="ovrigt">Övrigt</option>
                            </select>
                            <label
                                htmlFor="contact-message"
                                className="sr-only"
                            >
                                Meddelande
                            </label>
                            <textarea
                                placeholder="Meddelande"
                                id="contact-message"
                                rows={6}
                                value={form.message}
                                onChange={update('message')}
                            />
                            <button type="submit" className="btn btn-primary">
                                Skicka
                            </button>
                        </form>
                    )}
                </div>
                <div>
                    <p>
                        <b>Adress:</b> Kanelgatan 12, 123 45 Bullerby
                    </p>
                    <p>
                        <b>Telefon:</b> 012-345 67 89
                    </p>
                    <p>
                        <b>E-post:</b> hej@fikabaren.se
                    </p>
                    <iframe
                        title="Karta till Fikabaren"
                        className="map"
                        src="https://www.google.com/maps?q=Stortorget%20Stockholm&output=embed"
                    />
                </div>
            </div>
        </div>
    )
}
