import { SITE, YOGA } from "@/lib/content";
import { Opening } from "./Opening";
import { Pic } from "./Pic";

export function Spa() {
  return (
    <section id="spa" tabIndex={-1} className="sec spa">
      <Opening to="arch" className="spa-arch" scale={0.55}>
        <Pic name="spaarch" alt="Guest in a spa robe beside an arched window full of hanging greenery" sizes="(min-width: 900px) 36vw, 60vw" position="43% 50%" />
      </Opening>
      <div className="spa-copy">
        <h2 data-lines>Stone, water, stillness</h2>
        <p>
          Just above the infinity pool, The Spa pairs treatments inspired by authentic Asian rituals with natural products and
          impeccably trained therapists. Open daily, 9AM – 9PM.
        </p>
        <h3>Yoga, every morning</h3>
        <dl className="yoga">
          {YOGA.map((y) => (<div key={y.time}><dt>{y.time}</dt><dd>{y.name}</dd></div>))}
        </dl>
        <div className="actions">
          <a className="btn btn-dark" href={`${SITE}/wellness/the-spa.php`} target="_blank" rel="noopener">Explore the Spa</a>
          <a className="link" href={`${SITE}/wellness/yoga.php`} target="_blank" rel="noopener">Yoga Classes</a>
        </div>
      </div>
      <div className="spa-side">
        <Opening to="round" className="spa-round" scale={0.4}>
          <Pic name="spacave" alt="Guest walking through the stone-columned spa reception" sizes="(min-width: 900px) 26vw, 40vw" position="36% 50%" />
        </Opening>
        <Opening to="nest" className="spa-nest" scale={0.4}>
          <Pic name="yoga" alt="Morning yoga on the deck of the woven Bamboo Nest" sizes="(min-width: 900px) 26vw, 40vw" position="60% 50%" />
        </Opening>
      </div>
    </section>
  );
}
