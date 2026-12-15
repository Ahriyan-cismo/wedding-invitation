import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import mp3 from "./song.mp3"
import couplePhoto from "./1Img.jpeg";
import end from "./2mg.jpeg";

const wedding = {
  bride: "Shifa",
  groom: "Ahriyan",
  date: new Date("2027-01-01T19:00:00+05:30"),
  dateText: "01 January 2027",
  time: "7:00 PM onwards",
  venue: "Cheeta Camp",
  address: "Cheeta Camp, Mumbai, Maharashtra, India",
  map: "https://maps.app.goo.gl/Kae9QXAz1gpxhX1f9?g_st=ac",
  music: mp3,
  // Replace this with your WhatsApp number, including country code.
  // Example: 919876543210
  whatsapp: "919004015234",
  backgrounds: [
    "/images/slide1.jpg",
    "/images/slide2.jpg",
    "/images/slide3.jpg",
    "/images/slide4.jpg",
    "/images/slide5.jpg",
    "/images/slide6.jpg",
    "/images/slide7.jpg",
  ],
};

function GlitterIntro({ onOpen }) {
  const canvasRef = useRef(null);
  const openedRef = useRef(false);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0
      );

      // Golden glitter layer
      ctx.fillStyle = "rgba(210, 153, 67, 0.20)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = 0; i < 650; i++) {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const size = Math.random() * 2.5;

        ctx.fillStyle =
          Math.random() > 0.5
            ? "rgba(255,220,140,0.9)"
            : "rgba(255,255,255,0.75)";

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const brush = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 75, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      // Sparkles around the brush
      for (let i = 0; i < 5; i++) {
        const sx = x + (Math.random() - 0.5) * 100;
        const sy = y + (Math.random() - 0.5) * 100;

        ctx.fillStyle = "#fff0b5";
        ctx.beginPath();
        ctx.arc(sx, sy, Math.random() * 2 + 1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    canvas.addEventListener("pointermove", brush);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", brush);
    };
  }, []);

  const openInvitation = () => {
    if (openedRef.current) return;

    openedRef.current = true;
    setIsOpening(true);

    // Keep the curtain visible until the sliding animation finishes.
    setTimeout(() => {
      onOpen();
    }, 2500);
  };

  return (
    <div className={`cover-screen ${isOpening ? "opening" : ""}`}>
      <div className="curtain-left">
        <div className="curtain-folds" />
      </div>

      <div className="curtain-right">
        <div className="curtain-folds" />
      </div>

      <div className="intro-content">
        <p className="intro-small">YOU ARE CORDIALLY INVITED TO</p>

        <div className="intro-ornament">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>

        <h1 className="couple-name-line">
          <span className="love-light-name">{wedding.groom}</span>
          <span className="name-ampersand">&</span>
          <span className="love-light-name">{wedding.bride}</span>
        </h1>

        <p className="intro-date">{wedding.dateText}</p>

        <div className="intro-ornament">♥</div>

        <button
          className="open-invitation"
          onClick={openInvitation}
          disabled={isOpening}
        >
          {isOpening ? "Opening..." : "✦ Open Invitation ✦"}
        </button>

        <p className="intro-hint">
          Move your mouse or finger to brush the golden glitter
        </p>
      </div>
    </div>
  );
}

function FloatingEffects() {
  useEffect(() => {
    const container = document.querySelector(".floating-effects");
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 25; i++) {
      const petal = document.createElement("span");
      petal.className = "rose-petal";
      petal.innerHTML = "❀";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${8 + Math.random() * 12}s`;
      petal.style.animationDelay = `${Math.random() * 10}s`;
      petal.style.fontSize = `${12 + Math.random() * 15}px`;
      container.appendChild(petal);
    }

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("span");
      particle.className = "gold-particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(particle);
    }
  }, []);

  return <div className="floating-effects" />;
}

function Countdown() {
  const calculateTime = () => {
    const now = new Date();
    const difference = wedding.date.getTime() - now.getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ];

  return (
    <div className="countdown">
      {units.map(([label, value]) => (
        <div className="countdown-box" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function WeddingCalendar() {
  const year = 2027;
  const month = 0; // January
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return (
    <div className="calendar-card">
      <h3>January 2027</h3>

      <div className="calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <span className="calendar-day-name" key={day}>
            {day}
          </span>
        ))}

        {Array.from({ length: firstDay }).map((_, index) => (
          <span key={`empty-${index}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;

          return (
            <span
              key={day}
              className={day === 1 ? "wedding-day" : "calendar-day"}
            >
              {day === 1 ? <b>{day}</b> : day}
            </span>
          );
        })}
      </div>

      <p className="calendar-note">✦ Our special day — 1 January ✦</p>
    </div>
  );
}

function Schedule() {
  const events = [
    {
      id: "aaghaz-e-rang",
      time: "7:00 PM onwards",
      date: "Wednesday, 30 December 2026",
      title: "The Haldi Ceremony",
      venue: "Lakhani Exotica, A wing - 101, Sector 2, Ulwe",
      description: "Followed by Dinner",
      locations: [
        { label: "Get Location", query: "Lakhani Exotica, Sector 2, Ulwe, Wahal, Maharashtra 410206" },
      ],
    },
        {
      id: "nikkah",
      time: "11:30 AM",
      date: "Friday, 01 January 2027",
      title: "Nikkah Ceremony",
      venue: "Jama Masjid",
      description: "Two locations have been arranged for the ceremony.",
      locations: [
        {
          label: "Men's Location",
          query: "Jama Masjid, Nerul East, Navi Mumbai",
        },
        {
          label: "Women's Location",
          query: "Air India Colony, Building B-9, Flat No. 10, Sector 27, Seawoods East, Navi Mumbai 400706",
        },
      ],
    },
    {
      id: "reception",
      time: "7:30 PM onwards",
      date: "Friday, 01 January 2027",
      title: "The Reception Ceremony",
      venue: "Wedding Land",
      address: "No. 7, MIDC Area, Pawne, Turbhe, Navi Mumbai 400705",
      description: "We would be delighted to celebrate this special occasion with you.",
      locations: [
        {
          label: "Get Location",
          query: "Wedding Land, No. 7, MIDC Area, Pawne, Turbhe, Navi Mumbai 400705",
        },
      ],
    },
    {
      id: "walima",
      time: "8 PM onwards",
      date: "Sunday, 03 January 2027",
      title: "Dawat-e-Walima",
      venue: "Sky Banquets",
      address: "Kharghar, Navi Mumbai",
      description: "Join us for the Walima feast and blessings.",
      locations: [
        { label: "Get Location", query: "Sky Banquets, Kharghar, Navi Mumbai" },
      ],
    },

  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef(null);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const slideWidth = track.clientWidth;
    if (!slideWidth) return;

    const index = Math.round(track.scrollLeft / slideWidth);
    setActiveSlide(Math.max(0, Math.min(index, events.length - 1)));
  };

  const goToSlide = (index) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollTo({
      left: index * track.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="schedule-carousel">
      <div
        className="schedule-track"
        ref={trackRef}
        onScroll={handleScroll}
        aria-label="Wedding celebration events"
      >
        {events.map((event, index) => (
          <article className="schedule-slide" key={event.id}>
            <span className="schedule-slide-number">EVENT 0{index + 1}</span>
            <div className="schedule-slide-icon" aria-hidden="true">
              {event.icon}
            </div>
            <h3>{event.title}</h3>
            {event.subtitle && (
              <p className="schedule-slide-subtitle">{event.subtitle}</p>
            )}
            <p className="schedule-slide-date">{event.date}</p>
            <p className="schedule-slide-time">{event.time}</p>
            {event.venue && <p className="schedule-slide-venue">{event.venue}</p>}
            {event.address && (
              <p className="schedule-slide-address">{event.address}</p>
            )}
            <p className="schedule-slide-description">{event.description}</p>

            <div className="schedule-location-buttons">
              {event.locations.map((location) => (
                <a
                  className="schedule-location-button"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.query)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={location.label}
                >
                  <span aria-hidden="true">⌖</span> {location.label}
                </a>
              ))}
            </div>

            <div className="schedule-arrows" aria-label="Event navigation">
              <button
                type="button"
                onClick={() => goToSlide(Math.max(0, activeSlide - 1))}
                disabled={activeSlide === 0}
                aria-label="Previous event"
              >
                &#10094;
              </button>
              <button
                type="button"
                onClick={() => goToSlide(Math.min(events.length - 1, activeSlide + 1))}
                disabled={activeSlide === events.length - 1}
                aria-label="Next event"
              >
                &#10095;
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="schedule-navigation">
        <div className="schedule-dots" aria-label="Choose an event">
          {events.map((event, index) => (
            <button
              type="button"
              key={event.id}
              className={activeSlide === index ? "active" : ""}
              onClick={() => goToSlide(index)}
              aria-label={`Go to event ${index + 1}: ${event.title}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>
      </div>

      <p className="swipe-hint">&#8596; Swipe left or right to explore</p>
    </div>
  );
}

function RSVP() {
  const [guestName, setGuestName] = useState("");
  const [guests, setGuests] = useState("1");
  const [response, setResponse] = useState("Joyfully accepts");

  const submitRSVP = () => {
    if (!guestName.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!wedding.whatsapp) {
      alert("Please add your WhatsApp number in App.jsx first.");
      return;
    }

    const message = `Wedding RSVP%0AName: ${encodeURIComponent(
      guestName
    )}%0AGuests: ${guests}%0AResponse: ${encodeURIComponent(response)}`;

    window.open(
      `https://wa.me/${wedding.whatsapp}?text=${message}`,
      "_blank"
    );
  };

  return (
    <div className="rsvp-card">
      <h2>Kindly Respond</h2>
      <p>We would love to celebrate this special day with you.</p>

      <input
        type="text"
        placeholder="Your Name"
        value={guestName}
        onChange={(e) => setGuestName(e.target.value)}
      />

      <select value={guests} onChange={(e) => setGuests(e.target.value)}>
        <option value="1">1 Guest</option>
        <option value="2">2 Guests</option>
        <option value="3">3 Guests</option>
        <option value="4">4 Guests</option>
        <option value="5">5 Guests</option>
      </select>

      <select
        value={response}
        onChange={(e) => setResponse(e.target.value)}
      >
        <option>Joyfully accepts</option>
        <option>Regretfully declines</option>
      </select>

      <button onClick={submitRSVP}>Send RSVP on WhatsApp</button>
    </div>
  );
}

function Section({ id, number, title, subtitle, background, children }) {
  return (
    <section
      id={id}
      className="wedding-section"
      style={{ "--slide-bg": `url("${background}")` }}
    >
      <div className="section-overlay" />

      <div className="section-content reveal">
        {number && <span className="section-number">{number}</span>}
        {title && <h2 className="section-title">{title}</h2>}
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("invitation-open", opened);
    return () => document.body.classList.remove("invitation-open");
  }, [opened]);

  useEffect(() => {
    if (!opened) return;

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [opened]);

  return (
    <>
      {!opened && <GlitterIntro onOpen={() => setOpened(true)} />}

      {opened && <FloatingEffects />}

      <main className={`invitation ${opened ? "invitation-visible" : ""}`}>
        {/* SLIDE 1 - HERO */}
        <Section
          background={wedding.backgrounds[0]}
          title=""
        >
          <div className="hero-content">
            <p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
            <div className="hero-flower"></div>

            <h1 className="couple-name-line">
              <span className="love-light-name">{wedding.groom}</span>
              <span className="name-ampersand">&</span>
              <span className="love-light-name">{wedding.bride}</span>
            </h1>

            <p className="hero-description">
              Together with our families, we invite you to celebrate our
              wedding.
            </p>

            <div className="hero-date">
              <span>{wedding.dateText}</span>
              <span>{wedding.time}</span>
            </div>

            <a href="#story" className="gold-button">
              Discover Our Invitation ↓
            </a>
          </div>
        </Section>

        {/* SLIDE 2 - INVITATION */}
        <Section
          id="story"
          number="01"
          title="Start  Of  forever"
          subtitle="Two hearts, one beautiful journey"
          background={wedding.backgrounds[1]}
        >
          <div className="invitation-card">
            <div className="ornament">✦ ♥ ✦</div>

            <p>
              With immense joy and happiness, we invite you to join us as we
              celebrate the beginning of our new journey together.
            </p>

            <h2 className="couple-name-line"><span className="love-light-name">{wedding.groom}</span> <span className="name-ampersand">&</span> <span className="love-light-name">{wedding.bride}</span></h2>

            <p>
              Your presence and blessings will make our special day even more
              memorable.
            </p>

            <div className="ornament">♥</div>
          </div>
        </Section>

        {/* SLIDE 3 - COUPLE */}
        <Section
          number="02"
          title="The Celebration"
          subtitle="A day filled with love, laughter and memories"
          background={wedding.backgrounds[2]}
        >
          <div className="couple-photo-frame" style={{height:'490'}}>
            <img
              src={couplePhoto}
              alt="Ahriyan and Shifa"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="photo-placeholder">
              <span>♥</span>
              <p>Our Beautiful Moment</p>
              <small>Add your couple photo as couple.jpg</small>
            </div>
          </div>
          {/* <p className="couple-names">
            <span className="love-light-name">{wedding.groom}</span> <span className="couple-heart">♥</span> <span className="love-light-name">{wedding.bride}</span>
          </p> */}
        </Section>

        {/* SLIDE 4 - COUNTDOWN */}
        <Section
          number="03"
          title="Counting Down to Forever"
          subtitle="The countdown to our special day begins"
          background={wedding.backgrounds[3]}
        >
          <Countdown />

          <WeddingCalendar />
        </Section>

        {/* SLIDE 5 - SCHEDULE */}
        <Section
          number="04"
          title="Wedding Celebration"
          subtitle="Four celebrations, one beautiful beginning"
          background={wedding.backgrounds[4]}
        >
          <Schedule />
        </Section>

        {/* SLIDE 6 - VENUE */}
        <Section
          number="05"
          title="Join Us"
          subtitle="We look forward to welcoming you"
          background={wedding.backgrounds[5]}
        >
          <div className="couple-photo-frame">
              <img
              src={end}
              alt="Ahriyan and Shifa"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

          </div>
        </Section>

        {/* SLIDE 7 - RSVP */}
        <Section
          number="06"
          title="Be Our Guest"
          subtitle="Your presence is the greatest gift"
          background={wedding.backgrounds[6]}
        >
          <RSVP />

          <div className="final-message">
            <div className="ornament">✦ ♥ ✦</div>
            <h2>With Love</h2>
            <h1 className="couple-name-line"><span className="love-light-name">{wedding.groom}</span> <span className="name-ampersand">&</span> <span className="love-light-name">{wedding.bride}</span></h1>
            <p>We can't wait to celebrate with you!</p>
            <div className="ornament">♥</div>
          </div>
        </Section>
      </main>

      {/* Local MP3 player. Browsers may block autoplay until the visitor interacts. */}
      {opened && (
        <div className="music-player" aria-label="Wedding music">
          <audio src={wedding.music} autoPlay loop controls />
        </div>
      )}
    </>
  );
}