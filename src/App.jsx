import { useState } from "react"
import './App.css'



const WINNING_LINES =[
  [0,1,2], [3,4,5], [6,7,8], //lignes
  [0,3,6], [1,4,7], [2,5,8], //Colonnes
  [0,4,8], [2,4,6], //diagonales
]

function getWinner(board){
  // Parcourir chaque ligne gagnante possible définie dans WINNING_LINES
  //Chaque ligne est un tableau de 3 indices [a, b,c] représentant les positions à vérifier
  for(const [a,b,c] of WINNING_LINES){
    // vérifie si les trois conditions sont remplies pour une victoire
    // 1. board[a] n'est pas null(la cas 'a' doit etre occupée)
    // 2. board[a] === board[b] (les cases a et b contiennent le meme symbole)
    // 3.board[a] === board[c] (les cases a et c contiennent le meme symbole)

    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      // Si les 3 cases d'une ligne gagnante contiennnet le meme symbole
      // retourne ce symbole (X ou O) comme gagnant
      return board[a]
    } 

  }
  // si aucune ligne gagnante n'est trouvée, retourne null(pas de gagnant)
  return null
}


export default function App(){

  // Utilisation de useState pour le plateau pour déclencher un nouveau rendu à chaque changement

  const [board, setBoard] = useState(Array(9).fill(null))
  
  
  
  const [isX, setIsX] = useState(true)
  // Initialisation à O de X et O
  const [scores, setScores]= useState([0,0])
  const winner = getWinner(board)
  // Retoune true si chaque élément du tableau est "truthy"
  // c-à-d ni null, undefined, ni une chaine vide
  const isDraw = !winner && board.every(Boolean)
  
  function reset(){
    setBoard(Array(9).fill(null)) 
    setIsX(true) 
  }
  
  // function getComputer(board) {
  //   const case0 = board.map((c,i) => c ? null : i).filter(i => i !== null)
  //   return case0[Math.floor(Math.random() * case0.length)]
  // }
  
  
  
  function handleClick(i){    
  // est ce qu'il n'y a pas déjà klk chose
  if(board[i] || winner) return
  // Est-ce qu'il y a un vainqueur
  // copie le tableau (constante state ) pour pouvoir le MODIFIER
  const newBoard = [...board]
  newBoard[i] =  isX ? 'X' : '0'


  setBoard(newBoard)
  setIsX(false)
 
  if(winner) return

  setTimeout(()=> {
    const empty = newBoard
    .map((c,i) => c ? null : i).filter(i => i !== null)

    if (empty.length === 0)
      return

    const randomIndex= empty[Math.floor(Math.random() * empty.length)]
    const boardComputer = [...newBoard]
    boardComputer[randomIndex] = 'O'
    
    setBoard(boardComputer)
    setIsX(true) 
        const newWinner = getWinner(boardComputer)
        
        if(newWinner === "X"){
          setScores(s => [s[0] + 1, s[1]])
        } else if (newWinner === "O"){
          setScores(s => [s[0], s[1] + 1])
        }
      },500)
  }

  



 


  return(
    
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <p className="score">
        Score X: {scores[0]} <br/>
        Score O: {scores[1]}
      </p>
      <p className="status">
        {winner 
        ?<span>Gagnant: <img className="status-img" src={winner === 'X' ? '/cross.png': '/circle.png'}/> </span>
        : isDraw ? "Match nul!"
        : <span>Tour du joueur: <img className="status-img" src={isX ?  '/cross.png': '/circle.png'}/> </span>
      }

      </p>
  
      <div className="board">
        {board.map((cell,i) =>(
          <button key={i} className="cell" onClick={() => handleClick(i)}>
            {cell && <img src={cell === 'X' ? '/cross.png': '/circle.png'} />}
          </button> 
         )
         )}
      </div>
         <button className="reset" onClick={reset}>Rejouer</button>

    </div>
    
  )
}



