// List of node types with their corresponding order levels
const data = [
    { id: "1", name: "Data Source" },
    { id: "2", name: "Transformer" },
    { id: "3", name: "Model" },
    { id: "4", name: "Sink" },
];

export default function nodeValidation(params, nodes, edges) {
    const { source, target } = params;

    //  1. Check if connection params are complete
    if (!source || !target) {
        return { state: false, error: "Missing source or target" };
    }

    //  2. Prevent connecting a node to itself
    if (source === target) {
        return { state: false, error: "Can't connect node to itself" };
    }

    //  3. Find the actual source and target nodes from the nodes array
    const sourceNode = nodes.find((n) => n.id === source);
    const targetNode = nodes.find((n) => n.id === target);

    //  4. Ensure both source and target nodes exist
    if (!sourceNode || !targetNode) {
        return { state: false, error: "Node not found" };
    }

    //  5. Get the type (Data Source, Transformer, etc.) of both nodes
    const sourceType = sourceNode.data.type;
    const targetType = targetNode.data.type;

    //  6. Prevent connecting INTO a Data Source (it should only output data)
    if (targetType === "Data Source") {
        return { state: false, error: "Can't connect TO a Data Source" };
    }

    //  7. Prevent connecting FROM a Sink (it should only receive data)
    if (sourceType === "Sink") {
        return { state: false, error: "Can't connect FROM a Sink" };
    }

    //  8. Ensure the target node doesn’t already have another input connection
    const targetHasInput = edges.some((e) => e.target === target);
    if (targetHasInput) {
        return { state: false, error: "Target already has an input" };
    }

    //  9. Ensure the source node doesn’t already have another output connection
    const sourceHasOutput = edges.some((e) => e.source === source);
    if (sourceHasOutput) {
        return { state: false, error: "Source already has an output" };
    }

    //  10. Get order level for both source and target types
    const sLevel = data.find((item) => item.name === sourceType).id;
    const tLevel = data.find((item) => item.name === targetType).id;
    // (Alternative approach using typeLevel object is commented above)

    //  11. Validate connection order — source must be before target in hierarchy
    if (sLevel > tLevel || sLevel === tLevel) {
        return { state: false, error: "Wrong order of connection" };
    }

    //  13. If all validations pass, allow the connection
    return { state: true };
}
