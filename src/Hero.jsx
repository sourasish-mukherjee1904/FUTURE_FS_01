export default function Hero() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Sourasish Mukherjee</h1>
          <p className="subtitle">First Year Undergraduate Student @ IIT KHARAGPUR</p>
          <p className="description">
            Manufacturing Science & Engineering student at IIT Kharagpur, passionate about technology,
            innovation, and creating impactful solutions. Currently exploring the vast world of
            programming and engineering.
          </p>
          <button className="cta-button" onClick={() => scrollToSection('about')}>Learn More About Me</button>
        </div>
      </div>
    </section>
  );
}
