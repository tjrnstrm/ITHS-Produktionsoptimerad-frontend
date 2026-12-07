import { useState } from 'react'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [done, setDone] = useState(false)

    return (
        <div className="newsletter">
            <h2>Få veckans bakverk i inkorgen</h2>
            {done ? (
                <p>Tack! Vi hör av oss snart.</p>
            ) : (
                <form
                    className="newsletter-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        if (email) setDone(true)
                    }}
                >
                    <label className="sr-only" htmlFor="email">
                        Ange din e-postadress
                    </label>
                    <input
                        id="email"
                        type="email"
                        required
                        tabIndex={1}
                        placeholder="Din e-postadress"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">
                        Prenumerera
                    </button>
                </form>
            )}
        </div>
    )
}
