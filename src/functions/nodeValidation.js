/**
 * Validates a proposed connection between two nodes in the AI pipeline graph.
 * Checks for completeness, self-links, existence, type rules, single input/output, and hierarchical order.
 * Returns validation result with state (true/false) and error message if invalid.
 */
export default function nodeValidation(
    connectionParams,
    allNodes,
    allEdges,
    nodeTypeData
) {
    const { source, target } = connectionParams;

    //  1. Check if connection params are complete
    if (!source || !target) {
        return { state: false, error: "Missing source or target" };
    }

    //  2. Prevent connecting a node to itself
    if (source === target) {
        return { state: false, error: "Can't connect node to itself" };
    }

    //  3. Find the actual source and target nodes from the nodes array
    const sourceNode = allNodes.find((node) => node.id === source);
    const targetNode = allNodes.find((node) => node.id === target);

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
    const targetHasInput = allEdges.some((edge) => edge.target === target);
    if (targetHasInput) {
        return { state: false, error: "Target already has an input" };
    }

    //  9. Ensure the source node doesn’t already have another output connection
    const sourceHasOutput = allEdges.some((edge) => edge.source === source);
    if (sourceHasOutput) {
        return { state: false, error: "Source already has an output" };
    }

    //  10. Get order level for both source and target types
    const sourceLevel = nodeTypeData.find(
        (typeItem) => typeItem.name === sourceType
    ).id;
    const targetLevel = nodeTypeData.find(
        (typeItem) => typeItem.name === targetType
    ).id;
    // (Alternative approach using typeLevel object is commented above)

    //  11. Validate connection order — source must be before target in hierarchy
    if (sourceLevel > targetLevel || sourceLevel === targetLevel) {
        return { state: false, error: "Wrong order of connection" };
    }

    //  13. If all validations pass, allow the connection
    return { state: true };
}
