import './index.css'

const NavBar = props => {
  const {Tscore, Score, GameStatus} = props
  return (
    <div className="navbar-container">
      <div className="logo-title-container">
        <img
          className="logo-image"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="logo-title">Emoji Game</h1>
      </div>
      {!GameStatus ? (
        <div className="Score-container">
          <p className="score-label">Score: {Score}</p>
          <p className="score-label">Top Score: {Tscore}</p>
        </div>
      ) : null}
    </div>
  )
}

export default NavBar
