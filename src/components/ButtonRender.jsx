
function ButtonRender( {surrenderedPlayer, onRestart}) {
  return (
      <div id="game-over">
      <h2>Game over, you gave up.</h2>
      {surrenderedPlayer && <p>{surrenderedPlayer} surrendered!</p>}
      {!surrenderedPlayer && <p>It&apos;s a draw!</p>}
      <p>
        <button onClick={onRestart}>Rematch!</button>
      </p>
    </div>
  )
}

export default ButtonRender
