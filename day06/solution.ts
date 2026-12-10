import { data } from './data';
import { test } from './testData';

// console.log({ data, test });

class Node {
  public id: string;
  public edges: Set<string>;
  constructor(id: string, connections: string[] = []) {
    this.id = id;
    this.edges = new Set(connections);
  }

  isConnected = (node: Node) => {
    return this.edges.has(node.id);
  };

  connect = (nodeId: string) => {
    this.edges.add(nodeId);
  };

  toString = () => {
    return `${this.id}: ${Array.from(this.edges.values()).join(',')}`;
  };
}

class Graph {
  public nodes: Map<string, Node>;

  constructor() {
    this.nodes = new Map();
  }

  add = (nodeId: string, connectedNodes?: string[]) => {
    const node = this.nodes.get(nodeId) ?? new Node(nodeId);
    this.nodes.set(nodeId, node);

    if (connectedNodes) {
      connectedNodes.forEach((connectedId) => this.connect(nodeId, connectedId));
    }
  };

  connect = (nodeAId: string, nodeBId: string) => {
    const nodeA = this.nodes.get(nodeAId) ?? new Node(nodeAId);
    const nodeB = this.nodes.get(nodeBId) ?? new Node(nodeBId);
    nodeA.connect(nodeBId);
    nodeB.connect(nodeAId);
    this.nodes.set(nodeAId, nodeA);
    this.nodes.set(nodeBId, nodeB);
  };

  getCorners = () => {
    const corners: Node[] = [];
    this.nodes.forEach((node, nodeId) => {
      if (node.edges.size === 2) {
        corners.push(node);
      }
    });

    return corners;
  };

  toString = () => {
    return Array.from(this.nodes.values())
      .map((node) => node.toString())
      .join(',');
  };
}

class CoordinateGrid {
  public graph: Map<string, Node>;
  private nodes: Map<string, string>;

  constructor() {
    this.graph = new Map();
    this.nodes = new Map();
  }

  add = (key: string, node: Node) => {
    const hasNode = this.nodes.get(node.id);
    if (hasNode) {
      console.log('NODE EXISTS!');
      console.log({ key, node, existingCoordinates: hasNode });
    }
    this.graph.set(key, node);
    this.nodes.set(node.id, key);
  };

  size = () => {
    return this.graph.size;
  };

  get = (key: string) => {
    return this.graph.get(key);
  };

  hasNode = (nodeId: string) => {
    return this.nodes.has(nodeId);
  };

  getNodeCoordinates = (nodeId: string) => {
    return this.nodes.get(nodeId);
  };

  getNodes = () => {
    return new Set(this.nodes.keys());
  };

  toString = () => {
    const allCoordinates = Array.from(this.graph.keys()).map((key) => key.split(',').map(Number));
    const maxX = Math.max(...allCoordinates.map(([x]) => x));
    const maxY = Math.max(...allCoordinates.map(([, y]) => y));
    const output = [];
    for (let x = 0; x < maxX; x++) {
      for (let y = 0; y < maxY; y++) {
        const coord = `${x},${y}`;
        output.push(`${coord}: ${this.graph.get(coord)}`);
      }
    }
    return output.join('\n');
  };
}

const parseInputRow = (input: string): [string, string[]] => {
  // '5-1,2'
  const [id, rawEdges] = input.split('-');
  const edges = rawEdges.split(',');
  return [id, Array.isArray(edges) ? edges : [edges]];
};

const getUntraversedEdges = (node: Node, traversed: Set<string>) => {
  return Array.from(node.edges.values().filter((edge) => !traversed.has(edge)));
};

const createArbitraryOrientedGraph = (graph: Graph) => {
  const coordinateGrid = new CoordinateGrid();
  const [firstCorner] = graph.getCorners();
  const [firstEdge] = firstCorner.edges.values();

  let x = 0;
  let y = 0;
  let currentNode = firstCorner;
  let xPositive = true;
  let flipDirectionNext = false;
  let didFlipDirection = false;

  while (graph.nodes.keys().some((id) => !coordinateGrid.getNodes().has(id))) {
    coordinateGrid.add(`${x},${y}`, currentNode);
    if (!coordinateGrid.getNodes().has(firstEdge)) {
      currentNode = graph.nodes.get(firstEdge) as Node;
      x += 1;
      continue;
    }
    const untraversedEdges = getUntraversedEdges(currentNode, coordinateGrid.getNodes());
    const nextNode = untraversedEdges.reduce((lowestNode, next) => {
      if (!lowestNode) {
        return next;
      }
      const untraversedLowestNodeEdges = getUntraversedEdges(
        graph.nodes.get(lowestNode) as Node,
        coordinateGrid.getNodes(),
      );
      const untraversedNextEdges = getUntraversedEdges(
        graph.nodes.get(next) as Node,
        coordinateGrid.getNodes(),
      );
      if (didFlipDirection) {
        const totalLowestNodeEdges = graph.nodes.get(lowestNode)?.edges.size ?? 0;
        const totalNextEdges = graph.nodes.get(next)?.edges.size ?? 0;
        didFlipDirection = false;

        return totalLowestNodeEdges <= totalNextEdges ? next : lowestNode;
      }

      return untraversedLowestNodeEdges.length <= untraversedNextEdges.length ? lowestNode : next;
    }, '');

    if (!nextNode) {
      break;
    }

    currentNode = graph.nodes.get(nextNode) as Node;
    if (flipDirectionNext) {
      flipDirectionNext = false;
      didFlipDirection = true;
      y += 1;
      xPositive = !xPositive;
      continue;
    }
    if (
      getUntraversedEdges(currentNode, coordinateGrid.getNodes()).length === 1 &&
      coordinateGrid.size() < graph.nodes.size - 2
    ) {
      flipDirectionNext = true;
    }
    x += xPositive ? 1 : -1;
  }

  return coordinateGrid;
};

/*
a--b--c--d
|  |  |  |
p--q--r--t
|  |  |  |
X--Y--Z--W
*/

const processData = (rawInput: string[], log = false) => {
  const graph = new Graph();
  rawInput.forEach((input: string) => {
    const [id, edges] = parseInputRow(input);
    graph.add(id, edges);
  });
  const coordinateGrid = createArbitraryOrientedGraph(graph);

  const allCoordinates = Array.from(coordinateGrid.graph.keys()).map((key) =>
    key.split(',').map(Number),
  );
  const maxX = Math.max(...allCoordinates.map(([x]) => x));

  log && console.log('1:', coordinateGrid.getNodeCoordinates('1'));
  log && console.log('2:', coordinateGrid.getNodeCoordinates('2'));
  log && console.log('3:', coordinateGrid.getNodeCoordinates('3'));
  log && console.log('2026:', coordinateGrid.getNodeCoordinates('2026'));
  return {
    center: coordinateGrid.get(`${maxX / 2},${maxX / 2}`)?.id,
  };
};

console.log({ test: processData(test) });
console.log({ data: processData(data, true) });
