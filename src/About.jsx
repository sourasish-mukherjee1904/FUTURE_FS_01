export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title fade-in">About Me</h2>
        <div className="about-content">
          <div className="about-image fade-in">
            <div className="story-image">
              <img
                src="/profile_pic.jpg"
                alt="Profile"
                className="profile-image"
              />
            </div>
          </div>
          <div className="about-text fade-in">
            <h3>Hello, I'm Sourasish!</h3>
            <p>
              I am a first-year undergraduate student at the prestigious Indian Institute of Technology, Kharagpur,
              pursuing Manufacturing Science & Engineering in the Department of Mechanical Engineering. Having cleared
              one of India's most competitive exams, JEE Advanced, I bring with me a strong foundation of dedication,
              problem-solving, and discipline—qualities that I now channel into building and delivering high-quality web
              solutions for clients.
            </p>
            <p>
              Alongside my academic pursuits, I have been actively working on creating, customizing, and selling websites
              tailored to businesses, startups, and individuals. From intuitive user interfaces to robust backend functionality,
              I specialize in designing websites that are not only visually appealing but also aligned with my clients' goals—whether
              that's boosting sales, improving online presence, or streamlining operations.
            </p>
            <p>
              I believe in combining technical expertise with a client-focused approach. By collaborating closely with businesses
              and understanding their unique needs, I develop digital solutions that deliver real value. My aim is to help
              organizations establish a strong online footprint with cost-effective and scalable websites, while continuously
              improving my skills and staying updated with the latest web technologies.
            </p>
            <a
              href="/Sourasish_Mukherjee_Resume.pdf"
              download
              className="resume-btn"
            >
              Download Resume
            </a>
          </div>


        </div>
      </div>
    </section>
  );
}
