import { data } from './data';
import { test } from './testData';

// console.log({ data, test });

class Node {
  public id: string;
  public edges: Set<string>;
  constructor(id: string, connections: string[] = []) {
    this.id = id;
    this.edges = new Set(connections);
    this.isConnected = this.isConnected.bind(this);
    this.connect = this.connect.bind(this);
    this.toString = this.toString.bind(this);
  }

  isConnected(node: Node) {
    return this.edges.has(node.id);
  }

  connect(nodeId: string) {
    this.edges.add(nodeId);
  }

  toString() {
    return `${this.id}: ${Array.from(this.edges.values()).join(',')}`;
  }
}

class Graph {
  public nodes: Map<string, Node>;

  constructor() {
    this.nodes = new Map();
    this.add = this.add.bind(this);
    this.connect = this.connect.bind(this);
    this.getCorners = this.getCorners.bind(this);
    this.toString = this.toString.bind(this);
  }

  add(nodeId: string, connectedNodes?: string[]) {
    const node = this.nodes.get(nodeId) ?? new Node(nodeId);
    this.nodes.set(nodeId, node);

    if (connectedNodes) {
      connectedNodes.forEach((connectedId) => this.connect(nodeId, connectedId));
    }
  }

  connect(nodeAId: string, nodeBId: string) {
    const nodeA = this.nodes.get(nodeAId) ?? new Node(nodeAId);
    const nodeB = this.nodes.get(nodeBId) ?? new Node(nodeBId);
    nodeA.connect(nodeBId);
    nodeB.connect(nodeAId);
    this.nodes.set(nodeAId, nodeA);
    this.nodes.set(nodeBId, nodeB);
  }

  getCorners() {
    const corners: Node[] = [];
    this.nodes.forEach((node, nodeId) => {
      if (node.edges.size === 2) {
        corners.push(node);
      }
    });

    return corners;
  }

  toString() {
    return Array.from(this.nodes.values())
      .map((node) => node.toString())
      .join(',');
  }
}

class CoordinateGrid {
  public graph: Map<string, Node>;

  constructor() {
    this.graph = new Map();
    this.add = this.add.bind(this);
    this.size = this.size.bind(this);
    this.get = this.get.bind(this);
    this.toString = this.toString.bind(this);
  }

  add(key: string, node: Node) {
    this.graph.set(key, node);
  }

  size() {
    return this.graph.size;
  }

  get(key: string) {
    return this.graph.get(key);
  }

  toString() {
    return Array.from(this.graph.entries())
      .map(([coordinate, node]: [string, Node]) => `${coordinate}: ${node.toString()}`)
      .join('\n');
  }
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
  const traversed = new Set<string>();
  const [firstCorner] = graph.getCorners();
  const [firstEdge] = firstCorner.edges.values();

  let x = 0;
  let y = 0;
  let currentNode = firstCorner;
  let xPositive = true;
  let flipDirectionNext = false;
  let didFlipDirection = false;

  while (graph.nodes.keys().some((id) => !traversed.has(id))) {
    coordinateGrid.add(`${x},${y}`, currentNode);
    traversed.add(currentNode.id);
    if (!traversed.has(firstEdge)) {
      currentNode = graph.nodes.get(firstEdge) as Node;
      x += 1;
      continue;
    }
    const untraversedEdges = getUntraversedEdges(currentNode, traversed);
    const nextNode = untraversedEdges.reduce((lowestNode, next) => {
      if (!lowestNode) {
        return next;
      }
      const untraversedLowestNodeEdges = getUntraversedEdges(
        graph.nodes.get(lowestNode) as Node,
        traversed,
      );
      const untraversedNextEdges = getUntraversedEdges(graph.nodes.get(next) as Node, traversed);
      if (didFlipDirection) {
        const totalLowestNodeEdges = graph.nodes.get(lowestNode)?.edges.size ?? 0;
        const totalNextEdges = graph.nodes.get(next)?.edges.size ?? 0;
        const nextHasSeenEdges = totalNextEdges === untraversedNextEdges.length;
        const lowestNodeHasSeenEdges = totalLowestNodeEdges === untraversedLowestNodeEdges.length;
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
      getUntraversedEdges(currentNode, traversed).length === 1 &&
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

const processData = (rawInput: string[]) => {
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
  const maxY = Math.max(...allCoordinates.map(([, y]) => y));

  return { center: coordinateGrid.get(`${maxX / 2},${maxX / 2}`)?.id };
};

console.log({
  test: processData(test),
  data: processData(data),
});
