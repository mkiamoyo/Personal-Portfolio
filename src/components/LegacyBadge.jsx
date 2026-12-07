import { Component } from 'react'

class LegacyBadge extends Component {
  constructor(props) {
    super(props)

    this.state = {
      name: 'Mari Krisha Iana Amoyo',
      course: 'BS Information Technology',
      year: '2nd Year',
      school: 'Asia Pacific College',
      campus: 'Makati City'
    }
  }

  render() {
    return (
      <div className="legacy-badge">
        <span className="badge-icon">✦</span>

        <span>
          {this.state.name} · {this.state.year} IT Student
        </span>

        <span className="badge-divider">|</span>

        <span>{this.state.school}, {this.state.campus}</span>
      </div>
    )
  }
}

export default LegacyBadge