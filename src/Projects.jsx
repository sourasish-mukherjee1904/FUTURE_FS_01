export default function Projects() {
  const projects = [
    {
      title: "GURU SETU",
      description: "This is basically a startup idea which aims to connect online tutors with students.",
      details: "I have done the front end using HTML, CSS & JAVA SCRIPT. The backend is done using Python Flask, render_template, request, redirect, etc. I have faced a problem that I the developer could see the password of users, so to avoid it I hashed the password using werkzeug.security.",
      link: "https://gurusetureact.netlify.app"
    },
    {
      title: "MAA K HATH SE",
      description: "This is also a startup idea which aims at providing a little bit of income to the Indian moms.",
      details: "I have done the front end using HTML, CSS & JAVA SCRIPT. The backend is done using Python Flask, render_template, request, redirect, etc. With learning from GURU SETU this was a cake walk for me. I really enjoyed working on such an interesting project. It didn't take me much time to build.",
      link: "https://github.com/sourasish-mukherjee1904/Maa-K-Hath-Se.git"
    },
    {
      title: "SNAKE GAME",
      description: "This is a small attempt to build the legendary snake game.",
      details: "I have made the game completely with python. I have imported tkinter. Mainly used random which is used to set different locations to the food the snake needs to eat. As the game progresses the snake eats more the size of the snake increases, the game ends when the snake hits it's own body or any of the boundaries of the game.",
      link: "https://github.com/sourasish-mukherjee1904/Snake-Game.git"
    }
  ];

  return (
    <section id="projects" className="repo">
      <div className="container">
        <h2 className="section-title fade-in">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <a key={index} href={project.link} target="_blank" rel="noopener noreferrer" className="fade-in" style={{ height: '500px' }}>
              <div className="repo-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <h3>{project.title}</h3>
                <div className="institution">{project.description}</div>
                <div className="year" style={{ flex: 1 }}>{project.details}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
