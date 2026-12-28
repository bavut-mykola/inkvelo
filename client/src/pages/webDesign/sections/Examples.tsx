import store from "../../../assets/web-design/examples/still-goods-store.png";
import dashboard from "../../../assets/web-design/examples/meter-dashboard.png";
import portfolio from "../../../assets/web-design/examples/elian-reed-portfolio.png";
import landing from "../../../assets/web-design/examples/pulse-landing-page.png";
import styles from "../webDesign.module.scss";

export default function Examples() {
  return (
    <section className={styles.examples}>
      <h2>Designed for every kind of website.</h2>
      <div>
        <figure>
          <figcaption>E-commerce / Still Goods</figcaption>
          <img src={store} width="600" height="258" loading="lazy" alt="Homeware catalog" />
        </figure>
        <figure>
          <figcaption>Dashboard / Meter</figcaption>
          <img src={dashboard} width="631" height="243" loading="lazy" alt="Weekly activity chart" />
        </figure>
      </div>
      <div>
        <figure>
          <figcaption>Portfolio / Elian Reed</figcaption>
          <img src={portfolio} width="490" height="224" loading="lazy" alt="Architectural studies" />
        </figure>
        <figure>
          <figcaption>Landing page / Pulse</figcaption>
          <img src={landing} width="735" height="196" loading="lazy" alt="Studio landing page with a waveform" />
        </figure>
      </div>
    </section>
  );
}
