import { useEffect, useRef, useState } from 'react';

function Counter({ end, icon, label, sublabel }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 1000;
          const startTime = performance.now();

          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div className="col-lg-3 col-md-6" ref={ref}>
      <div className="stats-item">
        <i className={icon}></i>
        <span className="purecounter">{count}</span>
        <p>
          <strong>{label}</strong> <span>{sublabel}</span>
        </p>
      </div>
    </div>
  );
}

function SkillBar({ name, value }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(value);
        }
      },
      { threshold: 0.3 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="progress" ref={ref}>
      <span className="skill">
        <span>{name}</span> <i className="val">{value}%</i>
      </span>
      <div className="progress-bar-wrap">
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${width}%`, transition: 'width 1s ease-in-out' }}
          aria-valuenow={value}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="about section">
        <div className="container section-title">
          <h2>About</h2>
          <p>
            All my designs are a blend of art and the practical needs of users. I strive to create something new to consistently deliver an exceptional experience to my clients.
          </p>
        </div>

        <div className="container">
          <div className="row gy-4 justify-content-center">
            <div className="col-lg-4">
              <img src="/assets/img/my-profile-img.jpg" className="img-fluid" alt="" />
            </div>
            <div className="col-lg-8 content">
              <h2>UI/UX Designer &amp; Web Developer.</h2>
              <p className="fst-italic py-3">
                I focus on creative graphic design and digital media development, leveraging workflow automation. I am always ready to transform your ideas into outstanding, tangible results.
              </p>
              <div className="row">
                <div className="col-lg-6">
                  <ul>
                    <li><i className="bi bi-chevron-right"></i> <strong>Birthday:</strong> <span>05 August</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Website:</strong> <span>davit.edukh@gmail.com</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Phone:</strong> <span>+855 66 262 029</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>City:</strong> <span>phnom penh, cambodia</span></li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <ul>
                    <li><i className="bi bi-chevron-right"></i> <strong>Age:</strong> <span>20</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Degree:</strong> <span>Bachelor's degree</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Email:</strong> <span>davit.edukh@gmail.com</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Freelance:</strong> <span>Available</span></li>
                  </ul>
                </div>
              </div>
              <p className="py-3">

                Responsibility and meticulous attention to detail are the keys to creating successful work. Our team believes that every design and development project must reflect precision and high quality, while truly meeting the client's objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="stats section">
        <div className="container">
          <div className="row gy-4">
            <Counter end={232} icon="bi bi-emoji-smile" label="Happy Clients" sublabel="consequuntur quae" />
            <Counter end={521} icon="bi bi-journal-richtext" label="Projects" sublabel="adipisci atque cum quia aut" />
            <Counter end={1453} icon="bi bi-headset" label="Hours Of Support" sublabel="aut commodi quaerat" />
            <Counter end={32} icon="bi bi-people" label="Hard Workers" sublabel="rerum asperiores dolor" />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills section light-background">
        <div className="container section-title">
          <h2>Skills</h2>
          <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
        </div>

        <div className="container">
          <div className="row skills-content">
            <div className="col-lg-6">
              <SkillBar name="HTML" value={100} />
              <SkillBar name="CSS" value={90} />
              <SkillBar name="JavaScript" value={75} />
            </div>
            <div className="col-lg-6">
              <SkillBar name="PHP" value={80} />
              <SkillBar name="WordPress/CMS" value={90} />
              <SkillBar name="Photoshop" value={55} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
