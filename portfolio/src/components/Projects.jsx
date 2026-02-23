function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Student Management System</h3>
        <p>Spring Boot | Thymeleaf | MySQL</p>
        <p>Role-based login, Student CRUD operations.</p>
      </div>

      <div className="project-card">
        <h3>MediBook - Medical Management System</h3>
        <p>Spring Boot | React | MySQL</p>
        <p>Appointment booking, payment module, admin dashboard.</p>
      </div>

      <div className="project-card">
        <h3>E-Commerce Application</h3>
        <p>Spring Boot | MySQL</p>
        <p>Product catalog, cart, authentication and order management.</p>
      </div>
    </section>
  );
}

export default Projects;