"use client";
import { useEffect, useState } from "react";
import Cell from "./components/cell";

const wincombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]
export default function Home() {
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [go, setGo] = useState("circle");
  const [winner, setWinner] = useState("");
  useEffect(() => {
    wincombos.forEach((combo) => {
      const circlewins = combo.every((cell) => cells[cell] === "circle");
      const crosswins = combo.every((cell) => cells[cell] === "cross");
      if (circlewins) {
        setWinner("Circle Wins!");
      } else if (crosswins) {
        setWinner("Cross Wins!");
      }
    });
  }, [cells, winner]);
  useEffect(() => {
    if(cells.every((cell) => cell !== "") && !winner){
      setWinner("Draw!");
    }
  },[cells,winner]);
  return (
    <main className="container">
      <div className="gameboard">
        {cells.map((cell, index) => (
          <Cell 
          key={index}
          go={go} 
          setGo={setGo}
          id={index}
          cells={cells}
          cell={cell}
          setcells={setCells}
          winner={winner}
           />
        ))}
        <div>{winner}</div>
        {!winner && <div>{`Current player: ${go}`}</div>}
      </div>
    </main>
  );
}
