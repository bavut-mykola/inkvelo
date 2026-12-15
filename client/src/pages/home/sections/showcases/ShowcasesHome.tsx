import webDesign from "./assets/web-design_figma.jpg";
import graphicDesign from "./assets/graphic_figma.jpg";
import brandIdentity from "./assets/brand_figma.jpg";
import illustration from "./assets/illustration_figma.jpg";

import "./showcasesHome.scss";

function ShowcaseHome() {
  const showcases = [
    { id: 1, text: "Web design", image: webDesign },
    { id: 2, text: "Graphic design", image: graphicDesign },
    { id: 3, text: "Brand identity", image: brandIdentity },
    { id: 4, text: "Illustrations", image: illustration },
  ];
  return (
    <section className="showcase">
      <div className="showcase-titile-box">
        <h2>Create what you imagine.</h2>
        <p>From a simple idea to something extraordinary</p>
      </div>

      <div className="showcases-box">
        {showcases.map((s) => (
          <div className="showcase-box" key={s.id}>
            <div className="image-box">
              <img src={s.image} alt={s.text} />
            </div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShowcaseHome;
