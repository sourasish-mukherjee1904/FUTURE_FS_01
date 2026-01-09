export default function Portfolio() {
  const portfolioItems = [
    {
      title: "IITian School Website",
      description: "This website is a local coaching website aimed at providing educational resources and information about the coaching center and it an online presence.",
      tags: ["HTML", "CSS", "Java Script"],
      link: "https://iitian-school.netlify.app",
      image: "/logo1.png"
    },
    {
      title: "Resort Website",
      description: "This is a resort advertisement website. It is built basically to be sold to different websites which itself does not have a website of their own, or has a very basic non attractive website.",
      tags: ["HTML", "CSS", "Java Script"],
      link: "https://sourasish-mukherjee1904.github.io/dharna-resort/",
      image: "/deluxe.jpg"
    },
    {
      title: "Gravity Gym",
      description: "This website is a prototype for a gym's online presence, showcasing its facilities, trainers, and membership options. This is also a responsive website made with the intent of freelancing.",
      tags: ["HTML", "CSS", "Java Script"],
      link: "https://sourasish-mukherjee1904.github.io/Gravity-Gym/",
      image: "/gravity.jpg"
    },
    {
      title: "Dravin Global Website",
      description: "This website is basically a prototype of an international trading website. It was made in an attempt to fix bugs and non visually pleasing elements of an international trading website.",
      tags: ["HTML", "CSS", "Java Script"],
      link: "https://sourasish-mukherjee1904.github.io/drain/",
      image: "/about-us.jpg.avif"
    },
    {
      title: "Udaipur Marbles Website",
      description: "This is a website for a marble supplier based in Udaipur, showcasing their products and services. It is not hosted yet so here only google drive video link is provided. We are sorry for inconvenience.",
      tags: ["HTML", "CSS", "Java Script"],
      link: "https://udaipur-marbles.netlify.app",
      image: "/udaipur.jpeg"
    },
    {
      title: "Ami Bengali Website",
      description: "This website for a exquisite branch of restaurants. It website contains their menu items, their specialities. This has not been hosted yet so only google drive video link is provided. We are sorry for inconvenience.",
      tags: ["HTML", "CSS", "Java Script"],
      link: "https://ami-bengali.netlify.app",
      image: "/logo.png"
    }
  ];

  return (
    <section id="portfolio">
      <div className="container">
        <h2 className="section-title fade-in">Portfolio</h2>
        <div className="projects-grid">
          {portfolioItems.map((item, index) => (
            <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" className="fade-in">
              <div className="project-card">
                <div className="project-image">
                  <img src={item.image} alt={item.title} />


                </div>
                <div className="project-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="project-tags">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
