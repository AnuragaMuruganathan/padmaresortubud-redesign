import { BOOK, DISTANCES, EMAIL, PHONE, SITE, WHATSAPP } from "@/lib/content";
import { Opening } from "./Opening";
import { Pic } from "./Pic";

const MAP = "https://www.google.com/maps/search/?api=1&query=Padma+Resort+Ubud";
const LINKS = [
  ["About", "about-us.php"], ["Accolades", "accolades.php"], ["Gallery", "gallery.php"], ["Special Offers", "special-offers/rooms-suites.php"],
  ["FAQ", "frequently-asked-questions.php"], ["Newsletter", "newsletter-form.php"], ["Careers", "career.php"], ["Policy", "policy.php"],
];
const SOCIAL = [
  ["Instagram", "https://www.instagram.com/padmaubud/"], ["Facebook", "https://www.facebook.com/padmaresortubud/"], ["YouTube", "https://www.youtube.com/PadmaHotels"],
];

export function Visit() {
  return (
    <section id="visit" tabIndex={-1} className="sec visit">
      <Opening to="full" className="visit-bg" scale={0.4}>
        <Pic name="gapura" wide alt="A bride and groom walking hand in hand through the split gate at the resort entrance" sizes="(min-width: 900px) 106vw, 190vw" />
      </Opening>
      <div className="visit-main">
        <div className="visit-copy">
          <h2 data-lines>Follow the river north</h2>
          <address>Banjar Carik, Desa Puhu, Payangan, Ubud, Bali 80572, Indonesia</address>
          <ul className="contact">
            <li><a href={PHONE.href}>{PHONE.label}</a></li>
            <li><a href={WHATSAPP.href} target="_blank" rel="noopener">WhatsApp {WHATSAPP.label}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
          <div className="actions">
            <a className="btn btn-gold" href={BOOK} target="_blank" rel="noopener">Book Your Stay</a>
            <a className="link" href={MAP} target="_blank" rel="noopener">Open in Maps</a>
          </div>
        </div>
        <div className="roads">
          <h3>Distance from the resort</h3>
          <dl>
            {DISTANCES.map((d) => (
              <div key={d.name}><dt>{d.name}</dt><dd>{d.km}&nbsp;km</dd><i aria-hidden="true" style={{ width: `${(d.km / 63) * 100}%` }} /></div>
            ))}
          </dl>
        </div>
      </div>
      <footer className="foot">
        <ul>{LINKS.map(([t, h]) => <li key={t}><a href={`${SITE}/${h}`} target="_blank" rel="noopener">{t}</a></li>)}</ul>
        <ul>{SOCIAL.map(([t, h]) => <li key={t}><a href={h} target="_blank" rel="noopener">{t}</a></li>)}</ul>
        <p>© Padma Resort Ubud</p>
      </footer>
    </section>
  );
}
