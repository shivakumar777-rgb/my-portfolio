import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        
        <div className="hero-text">
          <h1>Hi, I'm <span>Gunti Siva Kumar</span></h1>
          <h2>Java Full Stack Developer</h2>
          <p>
            I build scalable web applications using Spring Boot,
            REST APIs, MySQL and React.
          </p>

          <div className="hero-buttons">
            <a href="https://github.com/shivakumar777-rgb" target="_blank">
              <FaGithub /> GitHub
            </a>

            <a href="https://www.linkedin.com/in/siva-kumar-gunti-512b2a287" target="_blank">
              <FaLinkedin /> LinkedIn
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