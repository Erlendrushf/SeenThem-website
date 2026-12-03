import './Hero.css'
import NotifyForm from './NotifyForm'
import Icon from './Icon'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero__badge">
            <span className="hero__badge-mark" aria-hidden="true"></span>
            Coming Soon to iOS
          </div>
          <h1 className="hero-title">
            Never Forget a <span className="accent-text">Concert</span> Again
          </h1>
          <p className="hero-subtitle">
            Track every show, compete with friends, and turn your concert memories into stats you'll 
            actually want to share. SeenThem is your personal concert archive.
          </p>
          
          <NotifyForm />
          
          <div className="hero-buttons">
            <a href="#about" className="btn btn-secondary">
              Learn More
            </a>
          </div>
          
          <div className="hero-features">
            <div className="feature-item">
              <Icon name="concert" className="hero__feature-icon" />
              <span>Track Every Show</span>
            </div>
            <div className="feature-item">
              <Icon name="stats" className="hero__feature-icon" />
              <span>Stats & Leaderboards</span>
            </div>
            <div className="feature-item">
              <Icon name="friends" className="hero__feature-icon" />
              <span>Compete With Friends</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
