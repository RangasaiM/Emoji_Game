import './index.css'

const EmojiCard = props => {
  const {emojiDetails, onClickEmoji} = props
  const {id, emojiName, emojiUrl} = emojiDetails

  const emojiFunction = () => {
    onClickEmoji(id)
  }

  return (
    <li className="emoji-item">
      <button onClick={emojiFunction} type="button">
        <img src={emojiUrl} alt={emojiName} className="emoji-image" />
      </button>
    </li>
  )
}

export default EmojiCard
