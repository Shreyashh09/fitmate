import { Link } from "react-router-dom";
import {
  Activity,
  Dumbbell,
  Leaf,
  Flame,
  Check,
  Sparkles,
  Coffee,
  Sun,
  Target,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Home.css";

export default function Home() {
  const { currentUser } = useAuth();
  return (
    <main className="home">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="accent-line" /> BUILT AROUND YOU
          </p>
          <h1>
            A little better.
            <br />
            <span>Every day.</span>
          </h1>
          <p className="hero-description">
            Your workouts, your nutrition, your rhythm.
            <br className="desktop-break" /> Build a routine that fits your
            life, with a little help from AI.
          </p>
          <div className="hero-actions">
            <Link
              to={currentUser ? "/calorie-tracker" : "/signup"}
              className="button-primary"
            >
              {currentUser ? "Open your tracker" : "Find your rhythm"}
            </Link>
            <a className="button-secondary" href="#how-it-works">
              Take a look around
            </a>
          </div>
          <div className="hero-note">
            <Check size={15} /> Personal to you <span /> Simple by design{" "}
            <span /> Made for real life
          </div>
        </div>
        <div
          className="hero-preview"
          aria-label="Illustrative calorie tracker preview"
        >
          <div className="preview-top">
            <span>
              <Activity size={17} /> A little clarity for your day
            </span>
            <span className="preview-label">EXAMPLE DAY</span>
          </div>
          <div className="preview-title">
            <div>
              <p>YOUR DAILY CHECK-IN</p>
              <h2>Looking good.</h2>
            </div>
            <div className="preview-target">
              <Target size={20} />
            </div>
          </div>
          <div className="preview-energy">
            <div className="preview-ring">
              <div>
                <Flame size={20} />
                <strong>1,240</strong>
                <span>of 2,000 kcal</span>
              </div>
            </div>
            <div>
              <span>Room for a little more.</span>
              <strong>
                760 <small>kcal left</small>
              </strong>
              <div className="preview-progress">
                <span />
              </div>
              <p>One meal at a time.</p>
            </div>
          </div>
          <div className="preview-meal">
            <span className="preview-meal-icon">
              <Coffee size={19} />
            </span>
            <div>
              <strong>A good start</strong>
              <p>Oats, banana & almonds</p>
            </div>
            <span>
              380 <small>kcal</small>
            </span>
            <Check size={15} />
          </div>
          <div className="preview-meal">
            <span className="preview-meal-icon lunch">
              <Sun size={19} />
            </span>
            <div>
              <strong>A balanced afternoon</strong>
              <p>Dal, rice & a fresh salad</p>
            </div>
            <span>
              540 <small>kcal</small>
            </span>
            <Check size={15} />
          </div>
          <div className="preview-foot">
            <span className="legend-dot" /> A small habit. A healthier
            perspective.
          </div>
          <div className="preview-floating">
            <Sparkles size={18} />
            <span>
              Less guesswork.
              <br />
              <strong>More you.</strong>
            </span>
          </div>
        </div>
      </section>
      <section className="home-tools" id="how-it-works">
        <div className="tools-heading">
          <div>
            <p className="eyebrow">A ROUTINE THAT MAKES SENSE</p>
            <h2>
              Your whole routine.
              <br />
              <span>One clear view.</span>
            </h2>
          </div>
          <p>
            No complicated systems. Just the right tools
            <br className="desktop-break" /> to help you show up for yourself.
          </p>
        </div>
        <div className="tool-grid">
          {[
            {
              icon: Dumbbell,
              title: "Move with purpose.",
              label: "YOUR WORKOUTS",
              text: "A weekly training plan shaped around your body, goals, and experience.",
              to: "/workout",
              color: "lime",
            },
            {
              icon: Leaf,
              title: "Nourish your day.",
              label: "YOUR NUTRITION",
              text: "Balanced meals that work with your preferences, not against them.",
              to: "/dietplan",
              color: "peach",
            },
            {
              icon: Flame,
              title: "Make it all add up.",
              label: "YOUR DAILY TRACKER",
              text: "Log your food, see your progress, and build a little more awareness.",
              to: "/calorie-tracker",
              color: "purple",
            },
          ].map(({ icon: Icon, ...item }) => (
            <Link
              className={`tool-card ${item.color}`}
              to={currentUser ? item.to : "/signup"}
              key={item.to}
            >
              <span className="tool-icon">
                <Icon size={23} />
              </span>
              <p className="eyebrow">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="tool-link">
                Explore {item.label.toLowerCase()}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-cta">
        <span className="brand-mark">
          <Activity size={24} />
        </span>
        <h2>
          Your next chapter
          <br />
          starts with a small step.
        </h2>
        <p>You don’t need a perfect routine. Just one that’s yours.</p>
        <Link
          to={currentUser ? "/workout" : "/signup"}
          className="button-primary"
        >
          {currentUser ? "See your workout plan" : "Let’s get started"}
        </Link>
      </section>
      <footer className="site-footer">
        <Link to="/" className="brand">
          fitmate<span className="brand-period">.</span>
        </Link>
        <span>A little better, every day.</span>
        <span>Built around you.</span>
      </footer>
    </main>
  );
}
