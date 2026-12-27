import type { ReactNode } from "react";
import { useGetStarted } from "../../hooks/useGetStarted";
import { animateButton } from "../../utils/buttonAnimation";
import styles from "./features.module.scss";

import poster from "../../assets/features/hero-weather-in-motion.png";
import cover from "../../assets/features/hero-field-notes-cover.png";
import pass from "../../assets/features/hero-exhibition-pass.png";
import canvasPoster from "../../assets/features/canvas-exhibition-poster.png";
import canvasCover from "../../assets/features/canvas-field-notes-cover.png";
import canvasStudy from "../../assets/features/canvas-colour-study.png";
import canvasPass from "../../assets/features/canvas-exhibition-pass.png";
import construction from "../../assets/features/vector-construction.png";
import mark from "../../assets/features/vector-exhibition-mark.png";
import spread from "../../assets/features/typography-field-notes-spread.png";
import lenses from "../../assets/features/appearance-translucent-lenses.png";
import programme from "../../assets/features/precision-programme.png";
import desktop from "../../assets/features/layout-exhibition-site-desktop.png";
import narrow from "../../assets/features/layout-exhibition-site-narrow.png";
import mainPass from "../../assets/features/reuse-main-exhibition-pass.png";
import newsletter from "../../assets/features/reuse-newsletter.png";
import guide from "../../assets/features/reuse-visitor-guide.png";
import specification from "../../assets/features/system-visual-specification.png";
import modes from "../../assets/features/system-light-and-dark-modes.png";
import reviewPoster from "../../assets/features/review-weather-in-motion.png";
import printPoster from "../../assets/features/export-weather-in-motion.png";
import detail from "../../assets/features/export-print-detail.png";

function StartCreating() {
  const getStarted = useGetStarted();
  return (
    <button
      type="button"
      className={styles.start}
      onClick={(event) => {
        animateButton(event, styles.active);
        getStarted();
      }}
    >
      Start creating
    </button>
  );
}

// Each editor example is one static illustration, including its tool panels.
function Demo({
  className,
  label,
  children,
}: {
  className: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={className} role="img" aria-label={label}>
      {children}
    </div>
  );
}

function Selection({ label }: { label?: string }) {
  return (
    <span className={styles.selection}>
      {label && <small>{label}</small>}
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

function Field({
  label,
  children,
  dropdown = false,
}: {
  label?: string;
  children: ReactNode;
  dropdown?: boolean;
}) {
  return (
    <div className={styles.field}>
      {label && <small>{label}</small>}
      <span className={dropdown ? styles.dropdown : undefined}>{children}</span>
    </div>
  );
}

function Tools() {
  return (
    <svg
      className={styles.tools}
      viewBox="0 0 315 36"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <rect width="36" height="36" rx="12" fill="#eae2f6" stroke="none" />
      <path stroke="#222" d="M12 12l13 5-6 2-2 6z" />
      <path d="M56 10v16m8-16v16m-12-12h16m-16 8h16M92 9h17v17H92zM174 26l13-17M211 9h16m-8 0v18" />
      <circle cx="141" cy="18" r="8.5" />
      <rect x="252" y="8" width="16" height="16" rx="2" />
      <circle cx="257" cy="13" r="2" />
      <path d="M252 21l4-4 3 2 5-5 4 4m26-6v11l5 3h5l4-4v-9m-9-6v14m5-11v11" />
    </svg>
  );
}

function Pages() {
  return (
    <div className={styles.pages}>
      <div>
        <span>Layers</span>
        <span>Assets</span>
      </div>
      <strong>
        Pages <span>+</span>
      </strong>
      <span>Campaign</span>
      <span>Editorial</span>
    </div>
  );
}

function TransformPanel({ component = false }: { component?: boolean }) {
  return (
    <div className={styles.transform}>
      {component && (
        <div>
          Component <span>❖</span>
        </div>
      )}
      <div>
        <strong>Alignment</strong>
        <svg viewBox="0 0 204 18" stroke="currentColor" fill="none">
          <g>
            <path d="M2 2v14M45 2v14M89 2v14" />
            {[4, 39, 75].map((x, i) => (
              <g key={x}>
                <rect x={x} y="4" width="12" height="4" rx="1.5" />
                <rect x={x + i * 3} y="11" width="6" height="4" rx="1.5" />
              </g>
            ))}
          </g>
          {[114, 151, 188].map((x, i) => (
            <g key={x}>
              <path d={`M0 ${2 + i * 7}h15`} transform={`translate(${x})`} />
              <rect x={x + 2} y={5 - i} width="4" height="11" rx="1.5" />
              <rect x={x + 9} y={5 + i * 1.5} width="4" height="6" rx="1.5" />
            </g>
          ))}
        </svg>
      </div>
      <div>
        <strong>Position</strong>
        <div className={styles.pair}>
          <Field>
            <small>X</small>120
          </Field>
          <Field>
            <small>Y</small>80
          </Field>
        </div>
      </div>
      <div>
        <strong>Dimensions</strong>
        <div className={styles.pair}>
          <Field>
            <small>W</small>320
          </Field>
          <Field>
            <small>H</small>160
          </Field>
        </div>
        <Field label="Rotation">
          <small>↻</small>0°
        </Field>
        <Field label="Corner radius">
          <small>╭</small>0
        </Field>
      </div>
      <strong>Appearance</strong>
    </div>
  );
}

function Editor() {
  return (
    <Demo
      className={styles.editor}
      label="Inkvelo workspace with a selected exhibition poster, Field Notes cover and print pass on the same canvas."
    >
      <div className={styles.editorBar}>
        <span>←</span> Weather Works <span className={styles.saved}>Saved</span>
        <Tools />
        <span className={styles.action}>Export</span>
        <span className={styles.avatar}>M</span>
      </div>
      <div className={styles.layers}>
        <Pages />
        <strong>
          Layers
          <svg viewBox="0 0 16 16">
            <circle cx="6" cy="6" r="4.5" />
            <path d="M9 9l5 5" />
          </svg>
        </strong>
        <span>
          <svg viewBox="0 0 16 16">
            <path d="M4 1v14m8-14v14M1 4h14M1 12h14" />
          </svg>
          Desktop
        </span>
        <span>
          <svg viewBox="0 0 16 16">
            <path d="M1 2h14M8 2v13" />
          </svg>
          Heading
        </span>
        <span>
          <svg viewBox="0 0 16 16">
            <rect x="1" y="1" width="14" height="14" />
          </svg>
          Poster artwork
          <svg viewBox="0 0 16 16">
            <path d="M5 6V5a3 3 0 1 1 6 0v1" />
            <rect x="3" y="6" width="10" height="7" rx="1" />
          </svg>
          <svg viewBox="0 0 16 16">
            <path d="M1 9C2 2 14 2 15 9" />
            <circle cx="8" cy="8" r="2.5" />
          </svg>
        </span>
        <span>
          <svg viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="7" />
          </svg>
          Ellipse 1
        </span>
        <span>
          <svg viewBox="0 0 16 16">
            <rect x="2" y="2" width="12" height="12" rx="1" />
            <circle cx="6" cy="6" r="1.5" />
            <path d="M2 12l3-3 2 2 4-4 3 3" />
          </svg>
          Image 1
        </span>
      </div>
      <div className={styles.project}>
        <img
          src={poster}
          width={1148}
          height={704}
          alt=""
          fetchPriority="high"
        />
        <div>
          <Selection label="Weather in motion" />
        </div>
        <img src={cover} width={496} height={558} alt="" />
        <img src={pass} width={416} height={122} alt="" />
        <div className={styles.floatingTools}>
          <Tools />
        </div>
      </div>
      <div className={styles.inspector}>
        <div>
          Rectangle <i />
        </div>
        <TransformPanel />
      </div>
    </Demo>
  );
}

function Canvas() {
  return (
    <Demo
      className={styles.canvas}
      label="Four campaign designs arranged at different scales, with Pages and the zoom menu open."
    >
      <div>
        <img
          loading="lazy"
          src={canvasPoster}
          width={936}
          height={604}
          alt=""
        />
        <Selection label="Exhibition poster" />
      </div>
      <div>
        <small>Field Notes cover</small>
        <img loading="lazy" src={canvasCover} width={402} height={422} alt="" />
      </div>
      <div>
        <small>Exhibition pass</small>
        <img loading="lazy" src={canvasPass} width={444} height={268} alt="" />
      </div>
      <div>
        <small>Colour study</small>
        <img loading="lazy" src={canvasStudy} width={288} height={362} alt="" />
      </div>
      <div className={styles.pagePicker}>
        <Pages />
      </div>
      <div className={styles.zoom}>
        <span className={styles.dropdown}>100%</span>
        <div>
          − <span>100%</span> +
        </div>
        <span>Zoom to fit</span>
        <span>Zoom to selection</span>
        <span>
          Actual size <b>✓</b>
        </span>
        <span>Zoom to 200%</span>
      </div>
    </Demo>
  );
}

function Typography() {
  return (
    <Demo
      className={styles.typography}
      label="A Field Notes spread with a 105 px Cormorant Garamond headline, 95 px line height and tight letter spacing."
    >
      <img loading="lazy" src={spread} width={2108} height={866} alt="" />
      <div className={styles.typePanel}>
        <strong>Typography</strong>
        <Field label="Font family" dropdown>
          Cormorant Garamond
        </Field>
        <div className={styles.pair}>
          <Field label="Weight and style" dropdown>
            SemiBold
          </Field>
          <Field label="Size">105</Field>
          <Field label="Line height" dropdown>
            95 px
          </Field>
          <Field label="Letter spacing">−5%</Field>
          <Field label="Paragraph spacing">0</Field>
          <Field label="Text case" dropdown>
            Original
          </Field>
        </div>
        <small>Text alignment</small>
        <div className={styles.alignText}>
          <i />
          <i />
          <i />
          <i />
        </div>
        <small>Vertical alignment</small>
        <div className={styles.alignVertical}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.pair}>
          <div>
            <small>Decoration</small>
            <div className={styles.decoration}>
              <span>T</span>
              <u>U</u>
              <s>S</s>
            </div>
          </div>
          <Field label="Resizing" dropdown>
            Fixed size
          </Field>
        </div>
      </div>
    </Demo>
  );
}

function Appearance() {
  return (
    <Demo
      className={styles.effects}
      label="Drop shadow and advanced stroke settings for the translucent shapes."
    >
      <div className={styles.shadowPanel}>
        <strong>Drop shadow</strong>
        <div className={styles.pair}>
          <Field label="X">0</Field>
          <Field label="Y">4</Field>
          <Field label="Blur">8</Field>
          <Field label="Spread">0</Field>
          <Field label="Color">
            <i />
            000000
          </Field>
          <Field label="Opacity">25%</Field>
        </div>
      </div>
      <div className={styles.strokePanel}>
        <strong>Advanced stroke</strong>
        <Field label="Style" dropdown>
          ┄ Dashed
        </Field>
        <div className={styles.pair}>
          <Field label="Dash">4</Field>
          <Field label="Gap">4</Field>
        </div>
        <Field label="Cap" dropdown>
          Round
        </Field>
        <Field label="Join" dropdown>
          Round
        </Field>
        <div>
          Independent sides <i className={styles.toggle} />
        </div>
      </div>
    </Demo>
  );
}

function Layouts() {
  return (
    <Demo
      className={styles.layout}
      label="The same exhibition website in a wide and narrow frame with a 12 px gap, wrapping and top-left constraints."
    >
      <div>
        <img loading="lazy" src={desktop} width={1236} height={606} alt="" />
        <Selection label="Desktop frame" />
      </div>
      <svg viewBox="0 0 80 165" fill="none" stroke="currentColor">
        <path d="M0 0l80 41M0 90h80M8 151h64M8 145v12m64-12v12" />
        <rect
          fill="white"
          stroke="none"
          x="26"
          y="142"
          width="28"
          height="18"
        />
        <text
          x="40"
          y="155"
          textAnchor="middle"
          fill="#675e72"
          stroke="none"
          fontSize="12"
        >
          12
        </text>
      </svg>
      <div>
        <img loading="lazy" src={narrow} width={454} height={622} alt="" />
        <Selection label="Narrow frame" />
      </div>
      <div className={styles.autoLayout}>
        <strong>Auto Layout</strong>
        <div>
          <span>→</span> <span>↓</span> Wrap <i className={styles.toggle} />
        </div>
        <div>
          <i />
          <Field label="Horizontal gap" dropdown>
            12
          </Field>
          <Field label="Vertical gap">12</Field>
        </div>
        <div className={styles.pair}>
          <Field label="Horizontal">16</Field>
          <Field label="Vertical">16</Field>
          <Field label="Width" dropdown>
            Fixed size
          </Field>
          <Field label="Height" dropdown>
            Fixed size
          </Field>
        </div>
      </div>
      <div className={styles.constraints}>
        <strong>Constraints</strong>
        <div>
          <i />
          <Field label="Horizontal" dropdown>
            Left
          </Field>
          <Field label="Vertical" dropdown>
            Top
          </Field>
        </div>
      </div>
    </Demo>
  );
}

function Passes() {
  return (
    <Demo
      className={styles.passes}
      label="A single exhibition pass component reused in a newsletter and a visitor guide."
    >
      <div>
        <img loading="lazy" src={mainPass} width={684} height={284} alt="" />
        <Selection label="Main component" />
      </div>
      <svg viewBox="0 0 445 96" stroke="currentColor" fill="none">
        <path d="M128 0v58M1 89V58h443v38" />
      </svg>
      <div>
        <img loading="lazy" src={newsletter} width={654} height={382} alt="" />
        <Selection />
      </div>
      <div>
        <img loading="lazy" src={guide} width={700} height={380} alt="" />
        <Selection />
      </div>
    </Demo>
  );
}

function DesignSystem() {
  return (
    <Demo
      className={styles.system}
      label="Weather Works type and colour specifications beside the Variables panel. The surface and text colours reverse in dark mode."
    >
      <img
        loading="lazy"
        src={specification}
        width={1652}
        height={846}
        alt=""
      />
      <img loading="lazy" src={modes} width={412} height={196} alt="" />
      <div className={styles.variables}>
        <strong>Variables</strong>
        <div>
          <div>
            <small>Collections +</small>
            <b>Theme</b>Spacing<span>Typography</span>
          </div>
          <div>
            <div>
              <small>Name</small>
              <b>Light ⌄</b>
              <b>Dark ⌄</b>
            </div>
            {[
              ["Accent", "394AD3", "F9BC8E"],
              ["Surface", "DDE7FE", "1A2261"],
              ["Text", "1A2261", "DDE7FE"],
            ].map(([name, light, dark]) => (
              <div key={name}>
                {name}
                <span>
                  <i style={{ backgroundColor: "#" + light }} />
                  {light}
                </span>
                <span>
                  <i style={{ backgroundColor: "#" + dark }} />
                  {dark}
                </span>
              </div>
            ))}
            <div>
              + Create variable <small>3 colors</small>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.createStyle}>
        <strong>Create color style</strong>
        <Field label="Name">Weather / Pressure blue</Field>
        <Field label="Fill">
          <i />
          394AD3 <span>100%</span>
        </Field>
        <span className={styles.action}>Create style</span>
      </div>
    </Demo>
  );
}

function Features() {
  return (
    <main className={styles.features}>
      <section className={styles.hero}>
        <h1>
          Everything you imagine.
          <br />
          Everything you create.
        </h1>
        <p>
          Design posters, interfaces and everything in between in one workspace
          for drawing, arranging and refining your ideas.
        </p>
        <StartCreating />
        <Editor />
        <small>Editor previews include planned features.</small>
      </section>

      <section className={styles.wide}>
        <div className={styles.intro}>
          <h2>Your canvas, your rules</h2>
          <p>
            Pan across the infinite canvas, zoom into details and organize
            related designs on separate Pages in the same project.
          </p>
        </div>
        <Canvas />
      </section>

      <section className={styles.shape}>
        <div>
          <h2>Shape your ideas</h2>
          <p>
            Draw the rough geometry, then use the Pen Tool to refine the
            outline. Move anchors and adjust Bézier handles until each curve
            sits where you want it.
          </p>
          <svg className={styles.pen} viewBox="0 0 311 170" aria-hidden="true">
            <g stroke="#9f87cc">
              <path
                d="M0 152C52 143 79 80 155 53S249 111 311 122V169H0Z"
                fill="#ebe4f6"
                strokeWidth="1.4"
              />
              <path d="M68 81L242 26" />
              <circle cx="68" cy="81" r="3.5" fill="white" />
              <circle cx="242" cy="26" r="3.5" fill="white" />
              <rect x="152" y="50" width="7" height="7" fill="#9f87cc" />
            </g>
            <path d="M244 28l15 6-7 2-3 7Z" stroke="white" fill="#222" />
          </svg>
        </div>
        <Demo
          className={styles.vector}
          label="Bézier handles and construction circles define the smooth curves of the finished Weather Works mark."
        >
          <div>
            <img
              loading="lazy"
              src={construction}
              width={882}
              height={708}
              alt=""
            />
            <small>Construction paths</small>
          </div>
          <div>
            <img loading="lazy" src={mark} width={842} height={822} alt="" />
            <small>Finished mark</small>
          </div>
        </Demo>
      </section>

      <section className={styles.wide}>
        <div className={styles.intro}>
          <h2>Make every word count</h2>
          <p>
            Build a clear reading order with type size and weight. Tune letter
            spacing, line height and alignment as you work on the canvas.
          </p>
        </div>
        <Typography />
      </section>

      <section className={styles.appearance}>
        <div>
          <h2>
            Bring designs
            <br />
            to life
          </h2>
          <p>
            Add depth with gradients, strokes and shadows. Adjust opacity and
            corner radius to change how overlapping shapes read.
          </p>
          <Appearance />
        </div>
        <Demo
          className={styles.lenses}
          label="Three overlapping lenses with curved edges, gradient fills and a selected shape."
        >
          <img loading="lazy" src={lenses} width={1654} height={978} alt="" />
          <div>
            <span>50%</span>
          </div>
        </Demo>
      </section>

      <section className={styles.wide}>
        <div className={styles.intro}>
          <h2>Design with precision</h2>
          <p>
            Snap to guides, distribute objects evenly and check spacing. Rulers
            and grids give you a reference for exact positions and dimensions.
          </p>
        </div>
        <Demo
          className={styles.precision}
          label="Three programme columns aligned on a layout grid with 24 px gutters, guides, rulers and transform controls."
        >
          <img
            loading="lazy"
            src={programme}
            width={2130}
            height={770}
            alt=""
          />
          <TransformPanel />
          <div className={styles.snapping}>
            <svg viewBox="0 0 16 16">
              <path d="M1 1l14 6-7 2-3 6Z" fill="#222" stroke="white" />
            </svg>
            <span>48</span>
            <i />
            <span>48</span>
          </div>
        </Demo>
      </section>

      <section className={styles.wide}>
        <div className={styles.intro}>
          <h2>Layouts that adapt</h2>
          <p>
            Arrange content in Frames, use Auto Layout to control gaps and
            wrapping, and set Constraints for elements that need to stay pinned
            when a frame changes size.
          </p>
        </div>
        <Layouts />
      </section>

      <section className={styles.reuse}>
        <div>
          <h2>
            Create once,
            <br />
            reuse everywhere
          </h2>
          <p>
            Make a Component for an item you use often. Place Instances to carry
            its structure into new compositions, or use Linked Elements to keep
            related copies in sync.
          </p>
          <Demo
            className={styles.components}
            label="Component properties and the option to create a linked copy."
          >
            <TransformPanel component />
            <div className={styles.linked}>
              <strong>Create linked element</strong>
              <span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M5 9l5-6a4 4 0 0 1 6 5l-3 3m2 0-5 6a4 4 0 0 1-6-5l3-3M7 13l6-6" />
                </svg>
                Card
              </span>
              Changes to this source will also update the linked copy.
              <span className={styles.action}>Create linked copy</span>
            </div>
          </Demo>
        </div>
        <Passes />
      </section>

      <section className={styles.wide}>
        <div className={styles.intro}>
          <h2>Build your design system</h2>
          <p>
            Store recurring treatments as Styles and bind values to Variables. A
            shared palette or type style makes it easier to change the look of a
            project across frames.
          </p>
        </div>
        <DesignSystem />
      </section>

      <section className={styles.review}>
        <div>
          <h2>Stay in control</h2>
          <p>
            Autosave keeps track of changes as you work. Name and preview
            important versions, and pin feedback to the object it concerns so
            you can find it again.
          </p>
          <Demo
            className={styles.history}
            label="Version history with the first layout selected for review."
          >
            <strong>Version history</strong>
            <div>
              Current version<small>Today, 11:08</small>
            </div>
            <div>
              First layout<small>Today, 10:24</small>
            </div>
            <div>
              Autosave<small>Today, 09:52</small>
            </div>
            <span className={styles.action}>Restore this version</span>
          </Demo>
        </div>
        <Demo
          className={styles.feedback}
          label="A saved orange poster with a comment pinned to its contour illustration."
        >
          <img
            loading="lazy"
            src={reviewPoster}
            width={1372}
            height={1008}
            alt=""
          />
          <div className={styles.saved}>Saved</div>
          <span>1</span>
          <div className={styles.comment}>
            <strong>Comment on Poster</strong>
            <div>
              <span className={styles.avatar}>M</span>
              <b>
                You<small>Today, 11:12</small>
              </b>
            </div>
            More room for the contour?
            <Field>
              Reply... <span>↑</span>
            </Field>
          </div>
        </Demo>
      </section>

      <section className={styles.export}>
        <div>
          <h2>Ready for the world</h2>
          <p>
            Choose the artwork, set a supported format and scale, then preview
            your export before saving.
          </p>
          <Demo
            className={styles.exportOptions}
            label="Poster preview at 1x with PNG selected. JPG, SVG and PDF are also shown."
          >
            <div>
              <div>
                Poster <i />
              </div>
              <strong>Export</strong>
              <div className={styles.pair}>
                <Field dropdown>1x</Field>
                <Field dropdown>PNG</Field>
              </div>
              <span className={styles.action}>Export poster</span>
              <small>⌄ Preview</small>
              <Field>
                <img
                  loading="lazy"
                  src={printPoster}
                  width={1592}
                  height={986}
                  alt=""
                />
              </Field>
            </div>
            <div>
              <span>
                PNG <b>✓</b>
              </span>
              JPG<span>SVG</span>PDF
            </div>
          </Demo>
        </div>
        <Demo
          className={styles.print}
          label="Weather in motion exhibition poster in night blue with a peach print detail."
        >
          <img
            loading="lazy"
            src={printPoster}
            width={1592}
            height={986}
            alt=""
          />
          <img loading="lazy" src={detail} width={368} height={442} alt="" />
        </Demo>
      </section>

      <section className={styles.closing}>
        <div>
          <h2>Your next idea starts here</h2>
          <p>Start with a letter, a line or a shape. See where it takes you.</p>
          <StartCreating />
        </div>
      </section>
    </main>
  );
}

export default Features;
