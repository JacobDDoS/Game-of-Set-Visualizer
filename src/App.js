import { useEffect, useState, useCallback, useMemo } from "react";
import ButtonDisplay from "./components/ButtonDisplay";
import CardDisplay from "./components/CardDisplay";
import DataDisplay from "./components/DataDisplay";
import ValidSetsDisplay from "./components/ValidSetsDisplay";
import Card from "./cards/Card"
import { isSetInList } from "./helpers/isSetInList";
import {
  ReactFlow,
  applyEdgeChanges,
  applyNodeChanges,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import StateNode from "./components/StateNode";
import ExplainStateNode from "./components/ExplainStateNode";
import EndNode from "./components/EndNode";


const ALL_POSSIBLE_CARDS = [];
const ALL_POSSIBLE_NUMBERS = {1: 1, 2: 2, 3: 3};
const ALL_POSSIBLE_COLORS = {1: "green", 2: "purple", 3: "red"};
const ALL_POSSIBLE_SHAPES = {1: "diamond", 2: "oval", 3: "squiggle"};
const ALL_POSSIBLE_FILLS = {1: "empty", 2: "shaded", 3: "solid"};


// Create the entire deck (3^4 == 81 cards)
for (let number=1;number<=3;number++) {
  for (let color=1;color<=3;color++) {
    for (let shape=1;shape<=3;shape++) {
      for (let fill=1;fill<=3;fill++) {
        ALL_POSSIBLE_CARDS.push(new Card(((number-1)*27+(color-1)*9+(shape-1)*3+(fill-1)*1), number,color,shape,fill));
      }
    }
  }
}

// Randomly selects 12 unique cards from the beginning deck (81 cards)
function randomlySelectCardsInPlay() {
  let cards = [...ALL_POSSIBLE_CARDS];
  const randomlySelectedCards = [];

  // Get 12 cards
  for (let i=0;i<12;i++) {
    // Add random card to the play deck
    let randomCardIdx = Math.floor(Math.random()*cards.length);
    randomlySelectedCards.push(cards[randomCardIdx]);
    
    // Remove card from the deck of possible cards
    cards.splice(randomCardIdx, 1);
  }

  return randomlySelectedCards;
}

// Return true if all cards are unique (there are no repeats)
function checkAllDiff(set) {
  return (
    set.length===1 || 
    (set.length===2 && set[0].id !== set[1].id) ||
    (set[0].id !== set[1].id && set[0].id !== set[2].id && set[2].id !== set[1].id)
  );
}

// Return true if all cards have the same color or all have different colors
function checkColor(set) {
  return (
    set.length === 1 ||
    set.length === 2 ||
    (set[0].color === set[1].color && set[0].color === set[2].color && set[2].color === set[1].color) ||
    (set[0].color !== set[1].color && set[0].color !== set[2].color && set[2].color !== set[1].color)
  )
}

// Return true if all cards have the same number of shapes or all have different number of shapes
function checkNumber(set) {
  return (
    set.length === 1 ||
    set.length === 2 ||
    (set[0].number === set[1].number && set[0].number === set[2].number && set[2].number === set[1].number) ||
    (set[0].number !== set[1].number && set[0].number !== set[2].number && set[2].number !== set[1].number)
  )
}

// Return true if all cards have the same shape or all have different shapes
function checkShape(set) {
  return (
    set.length === 1 ||
    set.length === 2 ||
    (set[0].shape === set[1].shape && set[0].shape === set[2].shape && set[2].shape === set[1].shape) ||
    (set[0].shape !== set[1].shape && set[0].shape !== set[2].shape && set[2].shape !== set[1].shape)
  )
}

// Return true if all cards have the same fill or all have different fills
function checkFill(set) {
  return (
    set.length === 1 ||
    set.length === 2 ||
    (set[0].fill === set[1].fill && set[0].fill === set[2].fill && set[2].fill === set[1].fill) ||
    (set[0].fill !== set[1].fill && set[0].fill !== set[2].fill && set[2].fill !== set[1].fill)
  )
}

// Returns true if the given set is valid
function testIfSetIsValid(set, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks, recordChecks=false) {
  // Check set is non-empty
  if (set.length === 0) {
    return false;
  }

  // Check AllDiff
  if (recordChecks) {
    setAllDiffChecks((allDiffChecks) => allDiffChecks+1);
  }
  if (!checkAllDiff(set)) {
    return false;
  }


  // Check Number
  if (recordChecks) {
    setAllNumberChecks((allNumberChecks) => allNumberChecks+1);
  }
  if (!checkNumber(set)) {
    return false; 
  }

  // Check color
  if (recordChecks) {
    setAllColorChecks((allColorChecks) => allColorChecks+1);
  }
  if (!checkColor(set)) {
    return false; 
  }

  // Check shape
  if (recordChecks) {
    setAllShapeChecks((allShapeChecks) => allShapeChecks+1);
  }
  if (!checkShape(set)) {
    return false; 
  }

  // Test fill
  if (recordChecks) {
    setAllFillChecks((allFillChecks) => allFillChecks+1);
  }
  if (!checkFill(set)) {
    return false; 
  }

  return true;
}

// Process the set inputted by the user
function handleValidSet(set, setsFound, setSetsFound) {
  // Ensure that the set exists and is valid
  if (set.length !== 3) {
    return;
  }

  if (!isSetInList(set, setsFound)) {
    setSetsFound([...setsFound, set]);
  }
}

// Returns an array of all possible valid sets using brute force
function bruteForceSolve(cardsInPlay, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks, recordChecks) {
  const validSets = [];
  for (let i=0;i<cardsInPlay.length;i++) {
    for (let j=i+1;j<cardsInPlay.length;j++) {
      for (let k=j+1;k<cardsInPlay.length;k++) {
        const potentialSet = [cardsInPlay[i], cardsInPlay[j], cardsInPlay[k]];
        if (testIfSetIsValid(potentialSet, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks, recordChecks)) {
          validSets.push(potentialSet);
        }
      }
    }
  }

  return validSets;
}

// Sets the found sets to be all possible valid sets using brute force
function showBruteForceSolution(cardsInPlay, setSetsFound, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks) {
  
  // To avoid recounting from previous brute forces, set to zero before brute force algorithm
  setAllDiffChecks(0);
  setAllNumberChecks(0);
  setAllColorChecks(0);
  setAllShapeChecks(0);
  setAllFillChecks(0);

  const solution = bruteForceSolve(cardsInPlay, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks, true)
  setSetsFound(solution);
}

// Resets the game. Has the same effect as refreshing the page
function reset(setCardsInPlay, setCardsSelected, setSetsFound, setSolutions, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks) {
  setCardsSelected([]);
  setSetsFound([]);
  setSolutions([]);
  setAllDiffChecks(0);
  setAllNumberChecks(0);
  setAllColorChecks(0);
  setAllShapeChecks(0);
  setAllFillChecks(0);

  const deck = randomlySelectCardsInPlay();
  setCardsInPlay(deck);
}

function oneCardHint(setCardsSelected, setsFound, solutions) {
  for (let solutionIdx = 0; solutionIdx < solutions.length; solutionIdx++) {
    if (!isSetInList(solutions[solutionIdx], setsFound)) {
      const oneCard = solutions[solutionIdx][0];
      setCardsSelected([oneCard]);
      break;
    }
  } 
}

function twoCardHint(setCardsSelected, setsFound, solutions) {
  for (let solutionIdx = 0; solutionIdx < solutions.length; solutionIdx++) {
    if (!isSetInList(solutions[solutionIdx], setsFound)) {
      const twoCards = [solutions[solutionIdx][0], solutions[solutionIdx][1]];
      setCardsSelected(twoCards);
      break;
    }
  } 
}

function App() {
  const [cardsInPlay, setCardsInPlay] = useState([]); 
  const [cardsSelected, setCardsSelected] = useState([]);
  const [setsFound, setSetsFound] = useState([]);
  const [solutions, setSolutions] = useState([]);

  const [allDiffChecks, setAllDiffChecks] = useState(0);
  const [allNumberChecks, setAllNumberChecks] = useState(0);
  const [allColorChecks, setAllColorChecks] = useState(0);
  const [allShapeChecks, setAllShapeChecks] = useState(0);
  const [allFillChecks, setAllFillChecks] = useState(0);
  
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes],
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges],
  );

  /*
    On Initial Render:
      Create Starting Deck (the 12 cards in play)
  */
  useEffect(()=> {
    reset(setCardsInPlay, setCardsSelected, setSetsFound, setSolutions, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks);
  }, [])

  /*
   When the cards in play change, find out how many solutions there are 
  */
   useEffect(()=> {
    if (cardsInPlay.length > 0) {
      const possibleSets = bruteForceSolve(cardsInPlay, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks, false)
      if (possibleSets.length > 0) {
        setSolutions(possibleSets);
        setSolutions(possibleSets);
        buildStateTree({
          id: -1,
          constraints: ["AllDiff", "Number", "Color", "Shape", "Fill"],
          D1: cardsInPlay,
          D2: cardsInPlay,
          D3: cardsInPlay
        })
      } else {
        reset(setCardsInPlay, setCardsSelected, setSetsFound, setSolutions, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks);
      }
      // setSolutions(possibleSets);
      // buildStateTree({
      //   id: -1,
      //   constraints: ["AllDiff", "Number", "Color", "Shape", "Fill"],
      //   D1: cardsInPlay,
      //   D2: cardsInPlay,
      //   D3: cardsInPlay
      // })
    }
  }, [cardsInPlay])


  /*
    When a card is selected:
      If there are three that are selected, test and unselect them
  */
 useEffect(()=> {
  if (cardsSelected.length === 3) {
    if (testIfSetIsValid(cardsSelected, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks, true)) {
      handleValidSet(cardsSelected, setsFound, setSetsFound);
    } 
    setCardsSelected([]);
  }
 }, [cardsSelected])



  const nodeTypes = useMemo(() => ({ state: StateNode, explain: ExplainStateNode, end: EndNode }), []);

  const findChildStates = (state, branchOn) => {
    if (!state.constraints.includes(branchOn)) {
      return [];
    }
    let branchOnKey;
    if (branchOn === "Color") {
      branchOnKey = "color"
    }
    if (branchOn === "Number") {
      branchOnKey = "number"
    }
    if (branchOn === "Shape") {
      branchOnKey = "shape"
    }
    if (branchOn === "Fill") {
      branchOnKey = "fill"
    }
    if (branchOn === "AllDiff") {
      branchOnKey = "id";
    }
    const ans = [];
    // console.log(state);
    // console.log(state.D1[0][branchOnKey]);
    // All 1
    ans.push(
      {
        constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
        D1: state.D1.filter((card)=>card[branchOnKey]===1),
        D2: state.D2.filter((card)=>card[branchOnKey]===1),
        D3: state.D3.filter((card)=>card[branchOnKey]===1)
      }
    )

    // All 2
    ans.push(
      {
        constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
        D1: state.D1.filter((card)=>card[branchOnKey]===2),
        D2: state.D2.filter((card)=>card[branchOnKey]===2),
        D3: state.D3.filter((card)=>card[branchOnKey]===2)
      }
    )

    // All 3
    ans.push(
      {
        constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
        D1: state.D1.filter((card)=>card[branchOnKey]===3),
        D2: state.D2.filter((card)=>card[branchOnKey]===3),
        D3: state.D3.filter((card)=>card[branchOnKey]===3)
      }
    )

    // First All Diff (Domains are equivalent in the beginning)
    if (state.constraints.includes("AllDiff")) {
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>(constraint!==branchOn) && (constraint!=="AllDiff")),
          D1: state.D1.filter((card)=>card[branchOnKey]===1),
          D2: state.D2.filter((card)=>card[branchOnKey]===2),
          D3: state.D3.filter((card)=>card[branchOnKey]===3)
        }
      )
    } else {
      // Not First All Diff (Domains are not equivalent when given)
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
          D1: state.D1.filter((card)=>card[branchOnKey]===1),
          D2: state.D2.filter((card)=>card[branchOnKey]===2),
          D3: state.D3.filter((card)=>card[branchOnKey]===3)
        }
      )
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
          D1: state.D1.filter((card)=>card[branchOnKey]===1),
          D2: state.D2.filter((card)=>card[branchOnKey]===3),
          D3: state.D3.filter((card)=>card[branchOnKey]===2)
        }
      )
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
          D1: state.D1.filter((card)=>card[branchOnKey]===2),
          D2: state.D2.filter((card)=>card[branchOnKey]===1),
          D3: state.D3.filter((card)=>card[branchOnKey]===3)
        }
      )
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
          D1: state.D1.filter((card)=>card[branchOnKey]===2),
          D2: state.D2.filter((card)=>card[branchOnKey]===3),
          D3: state.D3.filter((card)=>card[branchOnKey]===1)
        }
      )
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
          D1: state.D1.filter((card)=>card[branchOnKey]===3),
          D2: state.D2.filter((card)=>card[branchOnKey]===1),
          D3: state.D3.filter((card)=>card[branchOnKey]===2)
        }
      )
      ans.push(
        {
          constraints: state.constraints.filter((constraint)=>constraint!==branchOn),
          D1: state.D1.filter((card)=>card[branchOnKey]===3),
          D2: state.D2.filter((card)=>card[branchOnKey]===2),
          D3: state.D3.filter((card)=>card[branchOnKey]===1)
        }
      )
    }
    
    return ans;
  }

  const chooseBranch = (state) => {
    let choices = state.constraints;
    // See if it is possible from this state
    if (choices.includes("AllDiff") && state.D1.length < 3) {
      return "Not Possible";
    } else if ((!choices.includes("AllDiff") && state.D1.length+state.D2.length+state.D3.length < 3) || (state.D1.length === 0 || state.D2.length === 0 || state.D3.length === 0)) {
      return "Not Possible";
    }

    if (choices.length === 0) {
      return "Solution";
    }

    choices = choices.filter((constraint)=>constraint!=="AllDiff");
    return choices[0];
  }

  const buildStateTree = (state) => {
      let currentWidth = 1;
      let currentDepth = 0; // 0 is the root (all 12 cards for all domains)
      const nodes = [];
      const edges = [];
      let queue = [state];
      let currentY = 25;
      let currentX = 0;
      let leftMostX = -600; // Starting X point of a layer of nodes
      let nodeId = 1;
      while (queue.length > 0) {
          // Update information if node is the first node in a new layer
          if (currentWidth === 0) {
              currentDepth += 1;
              currentY += 400;
              leftMostX -= 500;
              currentX = leftMostX;
              currentWidth = queue.length;
          }

          let currentState = queue.shift();
          let constraintToBranchOn = chooseBranch(currentState);

          if (constraintToBranchOn !== "Not Possible" && constraintToBranchOn !== "Solution") {
            // State Node
            
            // Change X position of node based on parent (if it is too far away)
            if (currentDepth > 0) {
              const parentNode = nodes.find((node)=>node.id===currentState.parent_id);
              if (parentNode.position.x - 500 > currentX) {
                currentX = parentNode.position.x - 500;
              }
            }

            // Add node
            nodes.push({
              id: nodeId.toString(),
              type: 'state',
              data: currentState,
              position: { x: currentX, y: currentY },
            })

            
            // Create explain node
            nodes.push({
              id: `${nodeId.toString()}_explain`,
              type: 'explain',
              data: {
                "constraint": constraintToBranchOn,
                "reason": `Reason: ${constraintToBranchOn} is next in line`
              },
              position: { x: currentX, y: currentY+200 },
            })

            // Create edge between state and explain node
            let edge = {
              id: `e${nodeId.toString()}-${nodeId.toString()}_explain`,
              source: nodeId.toString(),
              target: `${nodeId.toString()}_explain`,
            }
            edges.push(edge);
            
            // Add space between next node 
            currentX += 400;
  
            // Add edge to parent if not root
            if (currentDepth > 0) {
              let parent = currentState.parent_id;
              let child = nodeId.toString();
              let edge = {
                id: `e${parent}-${child}`,
                source: `${parent}_explain`,
                target: child
              }
              edges.push(edge);
            }

            // Reformulate problem into subproblems
            let children = findChildStates(currentState, constraintToBranchOn);

            // For each child, set parent_id to current nodeId
            for (let i=0;i<children.length;i++) {
              children[i].parent_id = nodeId.toString();
            }

            // Add each child state the queue
            queue = queue.concat(children);
            nodeId++;
          } else if (constraintToBranchOn === "Not Possible") {
            // End Node (No Solution)

            // nodes.push({
            //   id: nodeId.toString(),
            //   type: 'end',
            //   data: { number: 0 },
            //   position: { x: currentX, y: currentY },
            // })
            // currentX += 150;
            nodeId++;
          } else {
            // End Node (Found Solution)

            const parentNode = nodes.find((node)=>node.id===`${currentState.parent_id}`);

            // Add node
            nodes.push({
              id: nodeId.toString(),
              type: 'end',
              data: { 
                number: 1,
                currentState: currentState
              },
              position: { x: parentNode.position.x-40, y: currentY },
            })

            // Add edge
            let parent = `${currentState.parent_id}_explain`;
            let child = nodeId.toString();
            let edge = {
              id: `e${parent}-${child}`,
              source: parent,
              target: child
            }
            edges.push(edge);
            
            currentX += 400;
            nodeId++;
          }

          currentWidth -= 1;
          
      }

      setNodes(nodes);
      setEdges(edges);

  }

  return (
    <>
      <div className="main-container">
        <h1>Game of SET</h1>
        <div className="card-layer">
          <CardDisplay cards={cardsInPlay} cardsSelected={cardsSelected} setCardsSelected={setCardsSelected}/>
            <ButtonDisplay 
              cards={cardsInPlay} 
              setCardsInPlay={setCardsInPlay}
              setCardsSelected={setCardsSelected}
              setsFound={setsFound}
              setSetsFound={setSetsFound} 
              solutions={solutions}
              setSolutions={setSolutions}
              showBruteForceSolution={showBruteForceSolution}
              reset={reset}
              oneCardHint={oneCardHint}
              twoCardHint={twoCardHint}
              setAllDiffChecks={setAllDiffChecks}
              setAllNumberChecks={setAllNumberChecks}
              setAllColorChecks={setAllColorChecks}
              setAllShapeChecks={setAllShapeChecks}
              setAllFillChecks={setAllFillChecks}
            />
            {/* <DataDisplay
              allDiffChecks={allDiffChecks}
              allNumberChecks={allNumberChecks}
              allColorChecks={allColorChecks}
              allShapeChecks={allShapeChecks}
              allFillChecks={allFillChecks}
            /> */}
        </div>
        <ValidSetsDisplay sets={setsFound} solutions={solutions}/>
      </div>
      
      <div className="main-container">
        <h1>Decomposition</h1>
        <div className="react-flow-container">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            minZoom={0.1}
            maxZoom={4}
          />
        </div>
      </div>
    </>
  );
}

export default App;
