import { Dispatch, SetStateAction } from "react";

type CellProps = {
  id: number;
  go: string;
  setGo: Dispatch<SetStateAction<string>>;
  cells: string[];
  setcells: Dispatch<SetStateAction<string[]>>;
  cell: string;
  winner: string;
};
const cell = ({ go, setGo, id, cells, setcells, cell, winner }: CellProps) => {

  const handelclick = () => {
    const nottaken = !cells[id];
    if (winner) return;
    if (nottaken) {
      if (go === "circle") {
        handelcellchanger("circle");
        setGo("cross");
      } else if (go === "cross") {
        handelcellchanger("cross");
        setGo("circle");
      }
    }
  };

  const handelcellchanger = (cellToChange: string) => {
    let copycells = [...cells]
    copycells[id] = cellToChange;
    setcells(copycells);
  };
  return(
  <div className="square" onClick={handelclick}>
    <div className={cell}>{cell ?(cell === "circle" ? "O" : "X") : ""}</div>
  </div>
  );
};

export default cell;
