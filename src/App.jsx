import React, { useEffect, useMemo, useRef, useState } from "react";

const FALLBACK_IMAGE = "/editorial/01-rooftop-hour.png";

const people = [
  {
    id: "selene",
    name: "Selene Brooks",
    role: "URBAN CYCLIST & STRATEGIST",
    city: "LONDON",
    story: "One more lap",
    chapter: "01 - MOVEMENT",
    tag: "Movement",
    image: "/editorial/08-one-more-lap.png",
    coverImage: "/editorial/04-adventure-found.png",
    coverAlt: "A dog in the open trunk of a vintage car on a desert road",
    detailImage: "/editorial/10-laundry-therapy.png",
    detailAlt: "A young man sitting in a dark green laundromat",
    position: "cluster-card--one",
    size: "tall",
  },
  {
    id: "nora",
    name: "Nora Hale",
    role: "PERFORMER & ESSAYIST",
    city: "VIENNA",
    story: "Mirror talk",
    chapter: "02 - SELF",
    tag: "Mindset",
    image: "/editorial/09-mirror-talk.png",
    coverImage: "/editorial/05-silence-speaks.png",
    coverAlt: "A woman in a dark coat looking out to sea",
    detailImage: "/editorial/05-silence-speaks.png",
    detailAlt: "A woman in a dark coat looking over a grey-blue sea",
    position: "cluster-card--two",
    size: "small",
  },
  {
    id: "claire",
    name: "Claire Mercier",
    role: "CHOREOGRAPHER",
    city: "PARIS",
    story: "The body is a memory",
    chapter: "03 - BODY",
    tag: "Movement",
    image: "/editorial/03-body-memory.png",
    coverImage: "/editorial/06-salad-self-love.png",
    coverAlt: "A woman holding a bowl of salad in a softly lit kitchen",
    detailImage: "/editorial/18-unfinished-design.png",
    detailAlt: "A woman in a black and white dress in a concrete structure",
    position: "cluster-card--three",
    size: "wide",
  },
  {
    id: "elise",
    name: "Elise Nordin",
    role: "URBANIST & RESEARCHER",
    city: "BERLIN",
    story: "Where progress meets resistance",
    chapter: "04 - CRAFT",
    tag: "Craft",
    image: "/editorial/12-friction.png",
    coverImage: "/editorial/07-minimal-mine.png",
    coverAlt: "A woman in a dark tailored suit in a quiet room",
    detailImage: "/editorial/16-drift.png",
    detailAlt: "A man passing through a dark teal and orange corridor",
    position: "cluster-card--four",
    size: "small",
  },
  {
    id: "theo",
    name: "Theo Grant",
    role: "MATERIAL DESIGNER",
    city: "MANCHESTER",
    story: "The future is patched",
    chapter: "05 - REPAIR",
    tag: "Craft",
    image: "/editorial/13-future-patched.png",
    coverImage: "/editorial/10-laundry-therapy.png",
    coverAlt: "A young man sitting in a dark green laundromat",
    detailImage: "/editorial/17-whose-future.png",
    detailAlt: "Two people standing back to back in a dark urban passage",
    position: "cluster-card--five",
    size: "tall",
  },
  {
    id: "jude-mara",
    name: "Jude & Mara",
    role: "DIRECTOR & COMPOSER",
    city: "LOS ANGELES",
    story: "The rooftop hour",
    chapter: "06 - RELATIONSHIP",
    tag: "Home",
    image: "/editorial/01-rooftop-hour.png",
    coverImage: "/editorial/02-unboxed.png",
    coverAlt: "A woman standing in a minimal white room with moving boxes",
    detailImage: "/editorial/14-everything-stage.png",
    detailAlt: "A person standing still in a dimly lit domestic room",
    position: "cluster-card--six",
    size: "wide",
  },
];

const fieldNotes = [
  {
    src: "/editorial/13-future-patched.png",
    title: "The future is patched",
    alt: "A man in a patched jacket standing in a city street",
  },
  {
    src: "/editorial/14-everything-stage.png",
    title: "Everything is a stage",
    alt: "A monochrome figure performing in a domestic room",
  },
  {
    src: "/editorial/20-reminiscence.png",
    title: "Rebirth by the sea",
    alt: "A woman in a floral dress standing by the sea at sunset",
  },
];

const filters = ["All", "Movement", "Home", "Craft", "Mindset", "London"];

function imageFallback(event) {
  event.currentTarget.src = FALLBACK_IMAGE;
}

function CursorTrail() {
  const pixelsRef = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (reduced || !finePointer) {
      return undefined;
    }

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pixels = Array.from({ length: 18 }, () => ({ ...pointer }));
    let frame = 0;
    let visible = false;

    const show = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!visible) {
        visible = true;
        pixelsRef.current.forEach((pixel) => pixel?.classList.add("is-visible"));
      }
    };

    const hide = () => {
      visible = false;
      pixelsRef.current.forEach((pixel) => pixel?.classList.remove("is-visible"));
    };

    const animate = () => {
      let x = pointer.x;
      let y = pointer.y;
      pixels.forEach((pixel, index) => {
        const ease = index === 0 ? 0.3 : 0.42;
        pixel.x += (x - pixel.x) * ease;
        pixel.y += (y - pixel.y) * ease;
        pixelsRef.current[index]?.style.setProperty(
          "transform",
          `translate3d(${pixel.x}px, ${pixel.y}px, 0) rotate(${index * 11}deg)`,
        );
        x = pixel.x;
        y = pixel.y;
      });
      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", show, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", show);
      document.documentElement.removeEventListener("mouseleave", hide);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="cursor-trail" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <span
          className={`cursor-pixel cursor-pixel--${index + 1}`}
          key={index}
          ref={(node) => {
            pixelsRef.current[index] = node;
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [saved, setSaved] = useState([]);
  const [readerStory, setReaderStory] = useState(null);
  const [fontScale, setFontScale] = useState(1);
  const [toast, setToast] = useState("");
  const [progress, setProgress] = useState(0);
  const [formStatus, setFormStatus] = useState("idle");
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const readerRef = useRef(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("noema-saved");
    if (stored) {
      setSaved(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      revealTargets.forEach((target) => target.classList.add("is-revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8%" },
    );

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scroller = readerStory ? readerRef.current : document.documentElement;
      if (!scroller) {
        return;
      }
      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
      const current = readerStory ? scroller.scrollTop : window.scrollY;
      setProgress(maxScroll > 0 ? Math.min(100, (current / maxScroll) * 100) : 0);
    };

    const target = readerStory ? readerRef.current : window;
    target?.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => target?.removeEventListener("scroll", updateProgress);
  }, [readerStory]);

  useEffect(() => {
    const onKeydown = (event) => {
      if (event.key === "Escape") {
        setReaderStory(null);
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  }, []);

  const filteredPeople = useMemo(() => {
    const normalizedQuery = query.toLowerCase();

    return people.filter((person) => {
      const matchesFilter =
        activeFilter === "All" ||
        person.tag === activeFilter ||
        person.city.includes(activeFilter.toUpperCase());
      const searchable = `${person.name} ${person.role} ${person.city} ${person.story} ${person.tag}`.toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [activeFilter, query]);

  const openReader = (person) => {
    setReaderStory(person);
    window.setTimeout(() => readerRef.current?.focus(), 30);
  };

  const toggleSaved = (id) => {
    const next = saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id];
    setSaved(next);
    window.localStorage.setItem("noema-saved", JSON.stringify(next));
    setToast(saved.includes(id) ? "Removed from your collection" : "Saved to your collection");
    window.setTimeout(() => setToast(""), 2200);
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setFormStatus("error");
      return;
    }

    setFormStatus("success");
    event.currentTarget.reset();
  };

  return (
    <>
      <CursorTrail />
      <div className="reading-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to stories
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="NOEMA home">
          NOEMA<span>JOURNAL</span>
        </a>
        <button className="menu-toggle" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
        <nav className={menuOpen ? "nav nav--open" : "nav"} aria-label="Main navigation">
          {["Issues", "People", "Stories", "Journal", "About"].map((item) => (
            <a href={`#${item === "Issues" ? "issue" : item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="text-button" onClick={() => setSearchOpen(true)}>
            Search
          </button>
          <a className="subscribe-link" href="#subscribe">
            Subscribe
          </a>
        </div>
      </header>

      <main id="main">
        <section
          id="top"
          className="hero"
          style={{ "--mx": mouseOffset.x, "--my": mouseOffset.y }}
          onMouseMove={(event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              return;
            }
            const rect = event.currentTarget.getBoundingClientRect();
            setMouseOffset({
              x: (event.clientX - rect.left) / rect.width - 0.5,
              y: (event.clientY - rect.top) / rect.height - 0.5,
            });
          }}
          onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
        >
          <div className="hero-kicker">
            <span>ISSUE NO. 07</span>
            <span>JUL-SEP 2026</span>
            <span>PEOPLE / PLACE / PACE</span>
          </div>
          <div className="cluster">
            {people.slice(0, 4).map((person, index) => (
              <button
                className={`cluster-card ${person.position}`}
                key={person.id}
                onClick={() => openReader(person)}
                aria-label={`Read ${person.name}: ${person.story}`}
                style={{ "--depth": index + 1 }}
              >
                <img src={person.image} alt={`${person.name}, ${person.role.toLowerCase()}, photographed in ${person.city}`} onError={imageFallback} />
                <span className="cluster-caption">
                  <b>{person.name}</b>
                  <span>
                    {person.city} · {person.role}
                  </span>
                  <em>{person.story}</em>
                </span>
              </button>
            ))}
          </div>
          <div className="hero-title-wrap">
            <h1>
              THE PACE
              <br />
              OF LIVING
            </h1>
            <p>
              Life is not where we arrive, but how we pass through.
              <br />
              Six people, six ways of moving through time.
            </p>
          </div>
          <a className="hero-cta" href="#issue">
            EXPLORE THE ISSUE <span>↓</span>
          </a>
        </section>

        <section id="issue" className="editor-letter section-pad" data-reveal>
          <div className="section-index">00 / EDITOR'S LETTER</div>
          <div className="editor-letter-title">
            <h2>
              Not faster.
              <br />
              <i>More awake.</i>
            </h2>
          </div>
          <figure className="editor-letter-image">
            <img src="/editorial/16-drift.png" alt="A person moving through a dark teal and ember-orange passage" loading="lazy" onError={imageFallback} />
            <figcaption>FIELD NOTE / A DIFFERENT TEMPO</figcaption>
          </figure>
          <div className="editor-copy">
            <p>
              This issue turns toward people who keep a rhythm of their own. They ride, make, perform, repair and leave room for uncertainty. They are not escaping
              contemporary life; they are shaping a more deliberate sense of time within it.
            </p>
            <p>
              From streets at first light to mirrored rooms, patched garments and shared rooftops, we reconsider lifestyle as something deeper than a set of
              objects: a sequence of conscious choices.
            </p>
            <p className="signature">Ariane Lo - Editor in Chief</p>
          </div>
        </section>

        <nav className="chapter-nav" aria-label="Issue chapters" data-reveal>
          <a href="#stories">
            <span>01</span>STORIES <i>Six lived rhythms</i>
          </a>
          <a href="#field-notes">
            <span>02</span>FIELD NOTES <i>Images that hold a thought</i>
          </a>
          <a href="#people">
            <span>03</span>PEOPLE <i>Find a point of view</i>
          </a>
        </nav>

        <section id="stories" className="issue-contents section-pad" data-reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURRENT ISSUE / 07</span>
              <h2>
                Six lives,
                <br />
                in their own time.
              </h2>
            </div>
            <p>Stories on movement, home, craft, travel and the small decisions that shape a life.</p>
          </div>
          <div className="story-grid">
            {people.map((person, index) => (
              <article className={`story-card story-card--${person.size}`} key={person.id}>
                <button className="story-image" onClick={() => openReader(person)} aria-label={`Open story about ${person.name}`}>
                  <img src={person.coverImage} loading="lazy" alt={person.coverAlt} onError={imageFallback} />
                  <span className="story-number">0{index + 1}</span>
                </button>
                <div className="story-meta">
                  <span>{person.chapter}</span>
                  <span>{person.city}</span>
                </div>
                <h3>
                  <button onClick={() => openReader(person)}>{person.story}</button>
                </h3>
                <p>
                  {person.name} - {person.role.toLowerCase()}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto section-pad" aria-label="Featured quote" data-reveal>
          <span>ON INTENTION</span>
          <blockquote>"A full life is not one with no empty space. It is one where the space has been chosen."</blockquote>
          <p>- CLAIRE MERCIER, CHOREOGRAPHER</p>
        </section>

        <section id="field-notes" className="visual-archive section-pad" aria-labelledby="visual-archive-title" data-reveal>
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">VISUAL FIELD NOTES / 08</span>
              <h2 id="visual-archive-title">
                Ideas, held
                <br />
                in an image.
              </h2>
            </div>
            <p>Fragments on care, control, stillness, repair and the ways a life is framed.</p>
          </div>
          <div className="visual-rail">
            {fieldNotes.map((note, index) => (
              <figure key={note.src}>
                <img src={note.src} alt={note.alt} loading="lazy" onError={imageFallback} />
                <figcaption>
                  <span>0{index + 1}</span>
                  {note.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="people" className="people-index section-pad" data-reveal>
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">PEOPLE INDEX</span>
              <h2>
                Find a way
                <br />
                of living.
              </h2>
            </div>
            <div className="people-index-art">
              <img src="/editorial/15-float.png" alt="A woman moving through a soft dark green and ember-orange space" loading="lazy" onError={imageFallback} />
            </div>
          </div>
          <div className="filter-bar" role="group" aria-label="Filter people">
            {filters.map((filter) => (
              <button className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} key={filter}>
                {filter}
              </button>
            ))}
          </div>
          <div className="people-grid" aria-live="polite">
            {filteredPeople.length ? (
              filteredPeople.map((person) => (
                <article className="person-card" key={person.id}>
                  <button className="person-entry" onClick={() => openReader(person)} aria-label={`Read ${person.name}`}>
                    <span>{person.city}</span>
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                    <b>OPEN STORY ↗</b>
                  </button>
                  <button className={saved.includes(person.id) ? "save-button saved" : "save-button"} onClick={() => toggleSaved(person.id)} aria-pressed={saved.includes(person.id)}>
                    {saved.includes(person.id) ? "SAVED" : "SAVE"}
                  </button>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <b>No stories found.</b>
                <p>Try removing a filter or searching another city.</p>
                <button
                  onClick={() => {
                    setActiveFilter("All");
                    setQuery("");
                  }}
                >
                  Show all people
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="place-index section-pad" data-reveal>
          <div className="place-map" aria-hidden="true">
            <span className="map-word">PLACES</span>
            <span className="place-dot dot-lisbon">
              34.0522 N
              <br />
              LOS ANGELES
            </span>
            <span className="place-dot dot-london">
              51.5072 N
              <br />
              LONDON
            </span>
            <span className="place-dot dot-helsinki">
              52.5200 N
              <br />
              BERLIN
            </span>
            <span className="place-dot dot-mallorca">
              48.8566 N
              <br />
              PARIS
            </span>
          </div>
          <div className="place-copy">
            <span className="eyebrow">THE PLACE INDEX</span>
            <h2>
              A life is also
              <br />
              a geography.
            </h2>
            <p>Follow the cities, coastlines and rooms that shaped each story.</p>
            <a href="#people">EXPLORE BY PLACE →</a>
          </div>
        </section>

        <section id="journal" className="past-issues section-pad" data-reveal>
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">THE ARCHIVE</span>
              <h2>Previous issues.</h2>
            </div>
            <a href="#journal">VIEW ALL ISSUES →</a>
          </div>
          <div className="issue-row">
            <article className="issue-cover issue-cover--one">
              <span>NO. 06</span>
              <h3>
                BETWEEN
                <br />
                CITIES
              </h3>
              <p>WINTER 2026</p>
            </article>
            <article className="issue-cover issue-cover--two">
              <span>NO. 05</span>
              <h3>
                THE
                <br />
                COMMON
                <br />
                TABLE
              </h3>
              <p>AUTUMN 2025</p>
            </article>
            <article className="issue-cover issue-cover--three">
              <span>NO. 04</span>
              <h3>
                WIDE
                <br />
                OPEN
              </h3>
              <p>SUMMER 2025</p>
            </article>
          </div>
        </section>

        <section id="subscribe" className="newsletter section-pad" data-reveal>
          <span className="eyebrow">A LETTER, OCCASIONALLY</span>
          <h2>
            Meet people who
            <br />
            change your pace.
          </h2>
          <p>A monthly edit of new profiles, field notes and places worth slowing down for.</p>
          <form onSubmit={handleSubscribe} noValidate>
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" aria-describedby="form-status" />
            <button type="submit">SUBSCRIBE →</button>
          </form>
          <div id="form-status" className={`form-status ${formStatus}`} aria-live="polite">
            {formStatus === "success" && "Welcome to NOEMA. Your first letter is on its way."}
            {formStatus === "error" && "Please enter a valid email address."}
          </div>
        </section>
      </main>

      <footer id="about" className="footer">
        <div className="footer-mark">
          NOEMA<span>JOURNAL</span>
        </div>
        <p>
          People, places and choices.
          <br />
          An independent journal of how we live.
        </p>
        <div>
          <a href="#issue">ISSUES</a>
          <a href="#people">PEOPLE</a>
          <a href="#stories">STORIES</a>
          <a href="#about">ABOUT</a>
        </div>
        <div>
          <a href="#subscribe">NEWSLETTER</a>
          <a href="#about">INSTAGRAM</a>
          <a href="#about">COPYRIGHT</a>
          <a href="#about">PRIVACY</a>
        </div>
        <small>© 2026 NOEMA JOURNAL. EDITORIAL IMAGE ARCHIVE: CONTRIBUTED MATERIAL.</small>
      </footer>

      {searchOpen && (
        <div className="search-layer" role="dialog" aria-modal="true" aria-label="Search stories">
          <button className="search-close" onClick={() => setSearchOpen(false)}>
            CLOSE
          </button>
          <label htmlFor="site-search">SEARCH PEOPLE, PLACES, STORIES</label>
          <input autoFocus id="site-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try 'movement' or 'Lisbon'" />
          <div className="search-results">
            {filteredPeople.map((person) => (
              <button
                key={person.id}
                onClick={() => {
                  openReader(person);
                  setSearchOpen(false);
                }}
              >
                {person.name}
                <span>
                  {person.story} - {person.city}
                </span>
              </button>
            ))}
            {!filteredPeople.length && <p>No result. Try a broader word.</p>}
          </div>
        </div>
      )}

      {readerStory && (
        <Reader
          fontScale={fontScale}
          onClose={() => setReaderStory(null)}
          onCopyLink={() => {
            navigator.clipboard?.writeText(window.location.href).then(() => setToast("Link copied"));
          }}
          onFontScale={setFontScale}
          onOpenReader={openReader}
          onToggleSaved={toggleSaved}
          readerRef={readerRef}
          saved={saved}
          story={readerStory}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}

function Reader({ fontScale, onClose, onCopyLink, onFontScale, onOpenReader, onToggleSaved, readerRef, saved, story }) {
  const nextStory = people[(people.findIndex((person) => person.id === story.id) + 1) % people.length];

  return (
    <div className="reader-shell" role="dialog" aria-modal="true" aria-labelledby="reader-title">
      <div className="reader-topbar">
        <span>NOEMA / ISSUE 07</span>
        <div>
          <button onClick={() => onFontScale(Math.max(0.9, fontScale - 0.1))} aria-label="Decrease text size">
            A-
          </button>
          <button onClick={() => onFontScale(Math.min(1.25, fontScale + 0.1))} aria-label="Increase text size">
            A+
          </button>
          <button onClick={() => onToggleSaved(story.id)}>{saved.includes(story.id) ? "SAVED" : "SAVE"}</button>
          <button onClick={onCopyLink}>SHARE</button>
          <button className="reader-close" onClick={onClose}>
            CLOSE
          </button>
        </div>
      </div>

      <div className="reader" ref={readerRef} tabIndex={-1} style={{ "--font-scale": fontScale }}>
        <header className="article-hero">
          <img src={story.image} alt={`${story.name} at home in ${story.city}`} onError={imageFallback} />
          <div className="article-title">
            <span>{story.chapter} / 12 MIN READ</span>
            <h1 id="reader-title">{story.story}</h1>
            <p>{story.name} moves between discipline and ease, finding a personal rhythm in the spaces where work, body and city meet.</p>
          </div>
          <div className="article-person">
            <b>{story.name}</b>
            <span>{story.role}</span>
            <span>{story.city}</span>
          </div>
        </header>

        <article className="article-body">
          <aside className="article-aside">
            <span>FIELD NOTE 07.1</span>
            <p>Recorded over two mornings and one long walk.</p>
            <span>WORDS</span>
            <p>Ariane Lo</p>
            <span>IMAGERY</span>
            <p>Contributed editorial archive</p>
          </aside>

          <div className="article-copy">
            <p className="dropcap">
              At 6:12, the city is not yet performing itself. The shutters are down, delivery bicycles lean against stone walls, and the first light travels
              slowly across the pavement. {story.name} likes this hour because nothing has decided what kind of day it will become.
            </p>
            <p>
              "I used to believe a serious life had to look full," {story.name.split(" ")[0]} says. "Now I pay attention to what leaves me with enough room to
              notice." The sentence is offered without ceremony, somewhere between crossing a quiet street and waiting for coffee.
            </p>
            <blockquote>"Rhythm is not repetition. It is knowing what to return to."</blockquote>
            <p>
              The work is demanding, but the rituals around it are deliberately simple: a familiar route, a table cleared at the end of the day, shoes placed by
              the door. These gestures are less about optimization than orientation. They say: this is where I am; this is what matters now.
            </p>
          </div>

          <figure className="article-wide-image">
            <img src={story.detailImage} alt={story.detailAlt} loading="lazy" onError={imageFallback} />
            <figcaption>06:42 - The interval before the day gathers pace. Field photograph, 2026.</figcaption>
          </figure>

          <div className="article-copy article-copy--offset">
            <h2>A day in {story.city.toLowerCase()}</h2>
            <div className="day-list">
              <div>
                <span>06:10</span>
                <p>Wake before the alarm. Water, window open, no phone.</p>
              </div>
              <div>
                <span>07:00</span>
                <p>Move through the city while the streets still feel unfinished.</p>
              </div>
              <div>
                <span>12:40</span>
                <p>Lunch away from the desk, usually with someone else.</p>
              </div>
              <div>
                <span>20:30</span>
                <p>A long table, one candle, something seasonal.</p>
              </div>
            </div>
            <p>
              What emerges is not a prescription but a portrait of attention. The pace is personal, adjustable, occasionally contradictory. It makes room for
              ambition without turning every hour into evidence of progress.
            </p>
          </div>

          <section className="essentials">
            <span className="eyebrow">ESSENTIALS / FIVE THINGS</span>
            <ol>
              <li>A notebook without lines</li>
              <li>The first train out</li>
              <li>Olive oil from a neighbor</li>
              <li>A route that changes with weather</li>
              <li>One hour with no purpose</li>
            </ol>
          </section>

          <nav className="next-story" aria-label="Next story">
            <span>NEXT STORY</span>
            <button onClick={() => onOpenReader(nextStory)}>{nextStory.story} →</button>
          </nav>
        </article>
      </div>
    </div>
  );
}
