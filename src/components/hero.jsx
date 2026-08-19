import profile from "../assets/profile.jpg";

function Hero() {

  return (
    <section id="home" className="hero">

      <div className="hero-grid"></div>

      <div className="hero-content">

        <div className="availability">
          <span></span>
          Available for opportunities
        </div>

        <p className="hero-intro">
          HELLO, I'M
        </p>

       <h1>
  Anvith <span>BG</span>
</h1>

<p className="full-name">
  Anvith Khanderoy B G
</p>

<h2>
  AI/ML & Full Stack Developer
</h2>
        <p className="hero-description">
          I build intelligent applications, data-driven systems
          and modern web experiences that solve real-world problems.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="btn-primary">
            Explore Projects
            <span>↗</span>
          </a>

          <a href="/resume.pdf" className="btn-secondary" download>
            Download Resume
            <span>↓</span>
          </a>

        </div>

        <div className="hero-socials">

          <div className="hero-socials">

  <a
    href="https://github.com/Anvith123-u"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/anvith-khanderoy-b-g-4a402741a"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn ↗
  </a>

</div>

        </div>

      </div>


      <div className="hero-visual">

        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="profile-container">

          <div className="profile-glow"></div>

          <img
            src={profile}
            alt="Anvith BG"
            className="profile-image"
          />

        </div>

        <div className="floating-card card-python">
          Python
        </div>

        <div className="floating-card card-ai">
          AI / ML
        </div>

        <div className="floating-card card-react">
          React
        </div>

      </div>

    </section>
  );
}

export default Hero;