import "./heroHome.scss";

function HeroHome() {
  return (
    <section className="hero-section">
      <div className="hero-title-box">
        <h1>Give your ideas a shape.</h1>
        <p>
          Design, experiment and create in a workspace built for your
          imagination.
        </p>
      </div>

      <div className="hero-button-box">
        <button>start creating</button>
      </div>

      <div className="cards-main-box">
        <div className="card-box">
          <h3>Typography</h3>
          <h1>Aa</h1>
        </div>
        <div className="card-box">
          <h3>Your canvas</h3>

          <div className="selection-box">
            <span className="handle top-left"></span>
            <span className="handle top-right"></span>
            <span className="handle bottpm-left"></span>
            <span className="handle bottom-right"></span>

            <div className="rentacle"></div>
            <div className="circle"></div>
          </div>
        </div>
        <div className="card-box">
          <h3>Colours</h3>

          <div className="colors-blocks">
            <div className="color-block"></div>
            <div className="color-block"></div>
            <div className="color-block"></div>
            <div className="color-block"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default HeroHome;
