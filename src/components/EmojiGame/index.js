/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import './index.css'
import {Component} from 'react'
import NavBar from '../NavBar/index'
import EmojiCard from '../EmojiCard/index'
import WinOrLoseCard from '../WinOrLoseCard/index'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    gameStatus: false,
    topScore: 0,
    score: 0,
  }

  onClickEmoji = id => {
    const {clickedEmojis, score} = this.state
    let flag = true
    clickedEmojis.forEach(eachEmoji => {
      if (eachEmoji === id) {
        flag = false
      }
    })
    if (flag) {
      if (score === 12 - 1) {
        this.setState({gameStatus: true, score: 12})
      } else {
        this.setState(prevState => ({
          clickedEmojis: [...prevState.clickedEmojis, id],
          score: prevState.score + 1,
        }))
      }
    } else {
      this.setState({gameStatus: true})
    }
  }

  onclickPlayAgain = () => {
    const {topScore, score} = this.state
    let newTopScore = topScore
    if (topScore < score) {
      newTopScore = score
    }
    this.setState({
      gameStatus: false,
      topScore: newTopScore,
      clickedEmojis: [],
      score: 0,
    })
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  render() {
    const {gameStatus, topScore, score} = this.state
    const emojisList = this.shuffledEmojisList()
    return (
      <div className="app-container">
        <NavBar Tscore={topScore} Score={score} GameStatus={gameStatus} />
        <div className="emoji-body-container">
          {gameStatus === false ? (
            <ul className="emoji-list">
              {emojisList.map(eachItem => (
                <EmojiCard
                  key={eachItem.id}
                  emojiDetails={eachItem}
                  onClickEmoji={this.onClickEmoji}
                />
              ))}
            </ul>
          ) : (
            <WinOrLoseCard
              onclickPlayAgain={this.onclickPlayAgain}
              isWon={score === 12}
              Score={score}
            />
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
