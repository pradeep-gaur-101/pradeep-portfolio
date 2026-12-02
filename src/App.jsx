import "./App.css";

function App(){
  return (
    <main className="portfolio">
      <nav className="navbar" aria-label="main navigation">
        <a href="#home" className="brand">
          PK<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>


      <section className="hero" id="home">

        <div className="hero-content">

          <p className="hero-title">Hello, I'M</p>

          <h1>
            Pradeep Kumar<span>.</span>
          </h1>

          <h2>Frontend Developer</h2>

          <p className="hero-description">
            I'm a BCA graduate focused on building responsive 
            and user-friendly web interfaces using HTML, CSS,
           JavaScript, and React.
          </p>

          <div className="hero-actions">

            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>

            <a href="#contact" className="btn btn-secondary"  >
              Contact Me
            </a>

          </div>


        </div>

      </section>
    </main>
  );
}

export default App;