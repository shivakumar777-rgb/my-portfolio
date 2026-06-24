import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-text">
          <h1 className="main-name">
            GUNTI SIVA KUMAR
          </h1>

          <h3 className="subtitle">
            Java Full Stack Developer
          </h3>

          <p className="tagline">
            Passionate about building scalable, secure and high-performance
            web applications using Spring Boot, REST APIs, MySQL and React.
            Focused on writing clean, maintainable code and delivering
            real-world impactful solutions.
          </p>

          <div className="hero-buttons">
            <a
              href="https://github.com/shivakumar777-rgb"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/siva-kumar-gunti-512b2a287/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Siva Kumar" />
        </div>

      </div>
    </section>
  );
}

export default Hero;