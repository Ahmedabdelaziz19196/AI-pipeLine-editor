export function computeNodeChains(nodes, edges) {
    // Build adjacency list
    const adjacencyList = {};
    nodes.forEach((node) => (adjacencyList[node.id] = null));
    edges.forEach((edge) => (adjacencyList[edge.source] = edge.target));

    const chains = [];
    const targets = edges.map((e) => e.target);
    const startingNodes = nodes.filter((n) => !targets.includes(n.id));

    startingNodes.forEach((startNode) => {
        const chain = [];
        let current = startNode.id;

        while (current) {
            chain.push(current);
            const next = adjacencyList[current];
            if (!next) break;
            current = next;
        }

        chains.push(chain);
    });

    return chains;
}
