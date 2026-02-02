import './index.css'

const WinOrLoseCard = props => {
  const {onclickPlayAgain, isWon, Score} = props

  const playAgainFunction = () => {
    onclickPlayAgain()
  }

  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const scoreText = isWon ? 'Best Score' : 'Score'

  const gameStatusText = isWon ? 'You Won' : 'You Lose'

  return (
    <div className="winOrLose-container">
      <div className="winOrLose-text-container">
        <h1 className="winOrLose-status">{gameStatusText}</h1>
        <p className="winOrLose-label">{scoreText}</p>
        <p className="winOrLose-current-score">{Score}/12</p>
        <button
          type="button"
          onClick={playAgainFunction}
          className="winOrLose-button"
        >
          Play Again
        </button>
      </div>
      <div className="winOrLose-image-container">
        <img src={imgUrl} alt="win or lose" className="win-or-lose-image" />
      </div>
    </div>
  )
}

export default WinOrLoseCard
