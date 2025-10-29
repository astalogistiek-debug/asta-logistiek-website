import { useState } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", bot: "" });
  const [status, setStatus] = useState({ sending: false, ok: null, msg: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.bot) return; // honeypot
    setStatus({ sending: true, ok: null, msg: "" });
    try {
      const res = await fetch("https://formspree.io/f/REPLACE_FORM_ID", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          to: "asta.logistiek@gmail.com",
        }),
      });
      if (res.ok) {
        setStatus({ sending: false, ok: true, msg: "Bedankt! We nemen snel contact op." });
        setForm({ name: "", email: "", phone: "", message: "", bot: "" });
      } else {
        setStatus({ sending: false, ok: false, msg: "Er ging iets mis. Probeer het later opnieuw." });
      }
    } catch (err) {
      setStatus({ sending: false, ok: false, msg: "Er ging iets mis. Probeer het later opnieuw." });
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900" style={{ scrollBehavior: 'smooth' }}>
      {/* Header */}
      <header className="p-6 shadow-md bg-[#0C2844] text-white flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img src="/ASTA TRANSPORT BLAUW 2.png" alt="Asta Logistiek Logo" className="h-16" />
          <div>
            <h1 className="text-3xl font-bold">Asta Logistiek</h1>
            <p className="text-lg text-[#4B8BDA]">Transport en Logistiek</p>
          </div>
        </div>
        <nav className="space-x-6 text-lg">
          <a href="#home" className="hover:text-[#4B8BDA]">Home</a>
          <a href="#diensten" className="hover:text-[#4B8BDA]">Diensten</a>
          <a href="#over-ons" className="hover:text-[#4B8BDA]">Over ons</a>
          <a href="#contact" className="hover:text-[#4B8BDA]">Contact</a>
        </nav>
      </header>

      <main className="p-0">
        {/* Hero */}
        <section id="home" className="bg-cover bg-center h-[500px] flex items-center justify-center" style={{ backgroundImage: 'url(/transport-bg.jpg)' }}>
          <div className="text-center text-white bg-black/60 p-8 rounded-2xl">
            <h2 className="text-4xl font-bold mb-4">24/7 Beschikbaar voor al uw transportbehoeften</h2>
            <p className="text-xl mb-6">Snel, betrouwbaar en professioneel transport – dag én nacht</p>
            <a href="#offerte" className="inline-block bg-[#4B8BDA] px-6 py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#4B8BDA]/60">Direct transport aanvragen</a>
          </div>
        </section>

        {/* Diensten */}
        <section id="diensten" className="p-8 space-y-6 bg-gray-50 text-gray-900">
          <h2 className="text-2xl font-semibold mb-6 text-center">Onze Diensten</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Spoedtransport</h3>
              <p>Voor dringende zendingen die direct geleverd moeten worden. Snel en zonder tussenstops.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Night Transport</h3>
              <p>Leveringen tijdens de nachtelijke uren. Ideaal voor bedrijven die buiten kantooruren werken.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Gekoeld Transport</h3>
              <p>Temperatuur gecontroleerd vervoer voor producten die extra zorg nodig hebben.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Klein tot Groot Transport</h3>
              <p>Van pakketten tot pallets en grotere zendingen – wij regelen het van A tot Z.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Verhuizingen</h3>
              <p>Professionele verhuizingen voor particulieren en bedrijven, met zorg en efficiëntie.</p>
            </div>
          </div>
        </section>

        {/* USP's */}
        <section className="p-8 bg-white text-gray-900">
          <h2 className="text-2xl font-semibold mb-6 text-center">Waarom kiezen voor Asta Logistiek?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="bg-[#0C2844] text-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">24/7 Beschikbaar</h3>
              <p>Dag en nacht bereikbaar voor spoed en planning.</p>
            </div>
            <div className="bg-[#0C2844] text-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">Landelijke Dekking</h3>
              <p>Wij rijden door heel Nederland – altijd dichtbij.</p>
            </div>
            <div className="bg-[#0C2844] text-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">Betrouwbaar & Snel</h3>
              <p>Uw zending komt veilig en op tijd aan.</p>
            </div>
            <div className="bg-[#0C2844] text-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">Persoonlijke Service</h3>
              <p>Korte lijnen, duidelijke afspraken en flexibiliteit.</p>
            </div>
          </div>
        </section>

        {/* Over ons */}
        <section id="over-ons" className="p-8 bg-white text-gray-900">
          <h2 className="text-2xl font-semibold mb-4">Over ons</h2>
          <p className="mb-4">Asta Logistiek is uw betrouwbare partner voor transport door heel Nederland. Wij staan 24/7 klaar om uw zending veilig, snel en professioneel van A naar B te brengen — zowel voor particulieren als bedrijven. Met oog voor kwaliteit en punctualiteit zorgen wij ervoor dat elke rit zorgvuldig wordt uitgevoerd.</p>
        </section>

        {/* Contact */}
        <section id="contact" className="p-8 bg-gray-50 text-gray-900">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p className="mb-2"><strong>Telefoon:</strong> <a href="tel:+31627414199" className="text-[#4B8BDA] hover:underline">06 27 41 41 99</a></p>
          <p className="mb-2"><strong>Email:</strong> <a href="mailto:asta.logistiek@gmail.com" className="text-[#4B8BDA] hover:underline">asta.logistiek@gmail.com</a></p>
          <p className="mb-4"><strong>Locatie:</strong> Amersfoort, Nederland</p>
          <div className="flex space-x-4 mt-4">
            <a href="tel:+31627414199" className="bg-[#4B8BDA] px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#4B8BDA]/60">Bel nu</a>
            <a href="https://wa.me/31627414199" target="_blank" className="bg-green-500 px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500/60">WhatsApp</a>
          </div>
        </section>

        {/* Offerte - direct boven footer */}
        <section id="offerte" className="p-10 bg-gray-100 text-gray-900 text-center">
          <h2 className="text-2xl font-semibold mb-4">Offerte of transportaanvraag</h2>
          <p className="mb-6 max-w-2xl mx-auto">Wilt u snel een aanvraag doen voor spoedtransport, gekoeld vervoer, verhuizing of nachtlevering? Vul het formulier in of neem direct telefonisch of via WhatsApp contact op.</p>
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
            <a href="tel:+31627414199" className="bg-[#4B8BDA] px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90">Bel nu</a>
            <a href="https://wa.me/31627414199" target="_blank" className="bg-green-500 px-8 py-3 rounded-xl text-white font-semibold hover:opacity-90">WhatsApp</a>
          </div>

          <form onSubmit={onSubmit} className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Naam"
              className="w-full p-3 border rounded-xl"
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="E-mail"
              className="w-full p-3 border rounded-xl"
              required
            />
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="Telefoonnummer"
              className="w-full p-3 border rounded-xl"
              pattern="[0-9 +()-]{6,}"
              required
            />
            {/* honeypot */}
            <input type="text" name="bot" value={form.bot} onChange={onChange} className="hidden" tabIndex={-1} autoComplete="off" />
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder="Beschrijving van transport / locatie / datum"
              className="w-full p-3 border rounded-xl h-28"
              required
            ></textarea>
            <button
              type="submit"
              disabled={status.sending}
              className="w-full bg-[#0C2844] text-white py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-60"
            >
              {status.sending ? "Verzenden..." : "Verzenden"}
            </button>
            {status.msg && (
              <p className={`text-sm ${status.ok ? "text-green-600" : "text-red-600"}`}>{status.msg}</p>
            )}
          </form>
        </section>
      </main>

      {/* Uitgebreide footer met iconen */}
      <footer className="bg-[#0C2844] text-white mt-10">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <img src="/ASTA TRANSPORT BLAUW 2.png" alt="Asta Logistiek Logo" className="h-10" />
              <span className="text-xl font-semibold">Asta Logistiek</span>
            </div>
            <p className="text-white/80">Transport van klein tot groot, dag en nacht. Landelijke dekking vanuit Amersfoort.</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-lg font-semibold">Contact</h4>
            <p className="flex items-center space-x-2"><Phone className="w-5 h-5" /><a href="tel:+31627414199" className="hover:underline">06 27 41 41 99</a></p>
            <p className="flex items-center space-x-2"><Mail className="w-5 h-5" /><a href="mailto:asta.logistiek@gmail.com" className="hover:underline">asta.logistiek@gmail.com</a></p>
            <p className="flex items-center space-x-2"><MapPin className="w-5 h-5" /><span>Amersfoort, Nederland</span></p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Direct contact</h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="tel:+31627414199" className="inline-flex items-center justify-center rounded-xl px-4 py-2 bg-white text-[#0C2844] font-semibold hover:bg-white/90 transition transform hover:-translate-y-0.5 hover:shadow">Bel nu</a>
              <a href="https://wa.me/31627414199" target="_blank" className="inline-flex items-center justify-center rounded-xl px-4 py-2 bg-green-500 text-white font-semibold hover:bg-green-500/90 transition transform hover:-translate-y-0.5 hover:shadow">WhatsApp</a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/80 text-sm">Volg ons:</span>
              <a href="#" aria-disabled="true" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-white/80 pointer-events-none select-none">
                <Facebook className="w-5 h-5" /> <span>Facebook (volgt)</span>
              </a>
              <a href="#" aria-disabled="true" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-white/80 pointer-events-none select-none">
                <Instagram className="w-5 h-5" /> <span>Instagram (volgt)</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-4 text-center text-sm">
          <p><strong>KVK:</strong> 92816177 • © {new Date().getFullYear()} Asta Logistiek. Alle rechten voorbehouden.</p>
        </div>
      </footer>
    </div>
  );
}

// .gitignore
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# production
/build
/dist

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

# vercel
.vercel

# logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

// README.md
# 🏗️ Asta Logistiek Website

Dit project bevat de website van **Asta Logistiek**, een professioneel transportbedrijf dat zich richt op:
- Spoedtransport
- Night transport
- Gekoeld transport
- Verhuizingen (particulier & zakelijk)
- Transport van klein tot groot

## 🚀 Deployen via Vercel

1. **Zorg voor een GitHub repository**  
   Ga naar [GitHub](https://github.com/new) → Maak een nieuwe repository aan.

2. **Upload het project**  
   Open een terminal in de projectmap en voer uit:
   ```bash
   git init
   git add .
   git commit -m "Eerste upload van Asta Logistiek website"
   git branch -M main
   git remote add origin https://github.com/<jouw-gebruikersnaam>/asta-logistiek-website.git
   git push -u origin main
   ```

3. **Deploy naar Vercel**  
   - Ga naar [Vercel.com](https://vercel.com)
   - Log in met GitHub
   - Klik **New Project → Import**
   - Selecteer je repo en klik **Deploy**

Na enkele minuten is je site online, bijvoorbeeld:  
➡️ `https://asta-logistiek.vercel.app`

## 📁 Structuur
```
/public
  ├─ ASTA TRANSPORT BLAUW 2.png  (logo)
  ├─ transport-bg.jpg              (hero achtergrond)
/src
  └─ App.jsx (of App.js)
```

## 🧾 Formulier (Formspree)
Ga naar [Formspree.io](https://formspree.io) → Maak een formulier aan en kopieer je **Form ID**.  
Vervang in `App.jsx`:
```js
https://formspree.io/f/REPLACE_FORM_ID
```
met jouw eigen ID.

## 📦 Installatie lokaal
```bash
npm install
npm run dev
```
Bezoek daarna: `http://localhost:5173`

---
© Asta Logistiek — alle rechten voorbehouden.
