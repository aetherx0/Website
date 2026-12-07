import StudioControls from './StudioControls'

export default function Home() {
  return (
    <>
<a className="skip" href="#work">Skip to selected work</a>
<header className="shell topbar" id="top">
      <a className="brand" href="#top">
      <b className="monogram">ar<span>.</span>
      </b>Ameya Raut</a>
      <nav aria-label="Main navigation">
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
      </nav>
      <a className="nav-github" href="https://github.com/aetherx0">GitHub</a>
      </header>
<main>
<section className="shell hero" id="home" aria-labelledby="title">
      <div className="hero-copy">
      <p className="kicker">
      <i>
      </i>Engineering portfolio</p>
      <h1 id="title">Ameya<br/>
      <em>Raut<span>.</span>
      </em>
      </h1>
      <p className="discipline">Mechanical engineering <b>×</b> Data science</p>
      <p className="intro">I build parametric models and write learning algorithms to explore how physical systems work.</p>
      <div className="hero-links">
      <a className="button" href="#work">Explore my work</a>
      <a className="quiet" href="#contact">Get in touch</a>
      </div>
      </div>
<figure className="specimen">
      <div className="plot-head">
      <span>Rotor study</span>
      <span>Axonometric view</span>
      </div>
      <div className="rotor-stage">
      <img className="rotor" src="/rotor-solid.svg" alt="Angled view of a swept-blade fan rotor" width="620" height="500"/>
      </div>
      <figcaption>
      <span className="micro">Surface view</span>
      <div className="switch" role="group" aria-label="Rotor surface view">
      <button type="button" data-mode="solid" aria-pressed={true}>Solid</button>
      <button type="button" data-mode="mesh" aria-pressed={false}>Mesh</button>
      </div>
      </figcaption>
      </figure>
      </section>
<section className="shell work section" id="work">
      <div className="section-title" id="projects">
      <h2>Selected work<span>.</span>
      </h2>
      <p>Design &amp; computation</p>
      </div>
      <div className="project-grid">
<article>
      <div className="project-visual cad-visual">
      <img src="/cad-study.svg" alt="Illustration of a constrained mechanical flange sketch" width="600" height="240"/>
      </div>
      <div className="project-body">
      <p className="kicker">Mechanical design</p>
      <h3>Parametric CAD studies</h3>
      <p>I use sketches, dimensions and assembly constraints to study how mechanical parts fit together.</p>
      <div className="tags">
      <span>Onshape</span>
      <span>Fusion 360</span>
      </div>
      <a className="project-link" href="https://cad.onshape.com/documents/b167629520a32646a986791a/w/4d608fc7dc0398692c4d161b/e/3cbbfde2b2bd54fc60d3868c">Open CAD model</a>
      </div>
      </article>
<article>
      <div className="project-visual digit-visual">
      <div className="digit-diagram" aria-hidden="true">
      <div className="pixels">
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="off">
      </i>
      <i className="off">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="off">
      </i>
      <i className="off">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      <i className="on">
      </i>
      </div>
      <div className="signal">
      </div>
      <strong>2</strong>
      </div>
      <div className="diagram-caption">15 inputs   /   12 hidden units   /   9 outputs</div>
      </div>
      <div className="project-body">
      <p className="kicker">Machine learning</p>
      <h3>Digit classifier from scratch</h3>
      <p>I wrote the forward pass and backpropagation in NumPy to recognize digits 1–9 drawn on a 3 × 5 grid.</p>
      <div className="tags">
      <span>Python</span>
      <span>NumPy</span>
      </div>
      <a className="project-link" href="https://github.com/aetherx0/Neural-Network/blob/main/neuralnetwork.py">Read the implementation</a>
      </div>
      </article>
      </div>
      </section>
<section className="shell section about" id="about">
      <div>
      <p className="kicker">About me</p>
      <h2>Two ways of<br/>
      <em>thinking.</em>
      </h2>
      </div>
      <div className="bio">
      <p>I’m studying Mechanical Engineering alongside the BS in Data Science and Applications at IIT Madras. I like problems I can investigate from both sides: how a part moves, and what its data can tell me.</p>
      <h3>Research interests</h3>
      <p>Aerodynamics, mechanical design and machine learning for physical systems.</p>
      <h3 id="skills">Tools I work with</h3>
      <dl>
      <div>
      <dt>Engineering</dt>
      <dd>Onshape, Fusion 360, Blender, CAD/CAM, mechanics and robotics</dd>
      </div>
      <div>
      <dt>Computation</dt>
      <dd>Python, C, MATLAB, machine learning and mathematics</dd>
      </div>
      <div>
      <dt>Development</dt>
      <dd>Git and HTML</dd>
      </div>
      </dl>
      <a className="quiet" href="/connectors/index.html">Explore the 3D connector scene</a>
      </div>
      </section>
<section className="shell section contact" id="contact">
      <p className="kicker">
      <i>
      </i>Contact</p>
      <h2>Let’s talk <em>engineering.</em>
      </h2>
      <p>I’m interested in research internships and hands-on engineering projects.</p>
      <a className="button" href="mailto:ameyaraut2708@gmail.com">Email me</a>
      <div className="social">
      <a href="https://github.com/aetherx0">GitHub</a>
      <a href="https://www.linkedin.com/in/ameyaraut/">LinkedIn</a>
      <a href="https://x.com/AmeyaRaut155567">X</a>
      <a href="https://discord.com/users/973825553540984902">Discord</a>
      </div>
      </section>
      </main>
<footer className="shell">
      <span>© 2026 Ameya Raut</span>
      <button type="button" className="sound" aria-pressed={false}>Sound off</button>
      <a href="#top">Back to top</a>
      </footer>
      <StudioControls />
    </>
  )
}
