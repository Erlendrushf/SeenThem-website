import './Features.css'
import Icon from './Icon'

const Features = () => {
  const features = [
    {
      icon: 'rating',
      title: 'Earn Badges & Climb Leaderboards',
      description: 'Compete with other fans, challenge your friends, and earn badges for your concert attendances.',
      comingSoon: false
    },
    {
      icon: 'stats',
      title: 'Data Insights',
      description: 'Get detailed stats on your concerts and festivals, plus personalized recommendations based on your music taste.',
      comingSoon: false
    },
    {
      icon: 'friends',
      title: 'Social Features',
      description: 'Connect with friends, share concert experiences, and find new music together.',
      comingSoon: false
    },
    {
      icon: 'date',
      title: 'Personal History',
      description: 'Build your concert history, rate shows, and relive your favorite music memories.',
      comingSoon: false
    },
    {
      icon: 'location',
      title: 'Concert Recommendations',
      description: 'Discover shows you\'ll love based on your listening history and concert attendance patterns. Never miss artists you should see.',
      comingSoon: true
    },
    {
      icon: 'festival',
      title: 'Premium Features',
      description: 'Unlock advanced analytics, exclusive badges, priority support, and early access to new features.',
      comingSoon: true
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Powerful <span className="accent-text">Features</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to enhance your concert-going experience
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`feature-card ${feature.comingSoon ? 'coming-soon' : ''}`}
            >
              <Icon name={feature.icon} className="feature-card__icon" />
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              {feature.comingSoon && (
                <div className="feature-card__badge">Coming Soon</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
