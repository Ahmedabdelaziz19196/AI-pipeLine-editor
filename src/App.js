import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import CanvasArea from "./Components/CanvasArea";
import NodePalette from "./Components/NodePalette";
import { useEffect, useState } from "react";
import NodeLogs from "./Components/NodeLogs";

function App() {
    // State for managing nodes on the canvas
    const [nodes, setNodes] = useState([]); // Renamed from newNodes for better naming convention (camelCase, descriptive)
    // State for managing edges (connections) between nodes
    const [edges, setEdges] = useState([]); // Renamed from newEdges for consistency
    // State for storing named node chains (e.g., ['Data Source', 'Transformer'])
    const [nodeChains, setNodeChains] = useState([]); // Renamed from nodesChains for singular/plural consistency
    // State for storing node chain IDs (raw IDs for execution)
    const [nodeChainIds, setNodeChainIds] = useState([]); // Renamed from nodesChainsId for consistency
    // State for execution logs (array of log messages)
    const [logs, setLogs] = useState([]);
    // State for error messages related to logs
    const [logsError, setLogsError] = useState("");
    // State to track if the run button was clicked
    const [isRunClicked, setIsRunClicked] = useState(false);
    // State to track if the pipeline is currently running (for UI disabling)
    const [isRunning, setIsRunning] = useState(false);
    // State to hold the callback function for updating node status (passed from CanvasArea)
    const [updateNodeStatus, setUpdateNodeStatus] = useState(null);
    // State to hold the callback function for adding nodes (used for mobile click-to-add)
    const [addNodeHandler, setAddNodeHandler] = useState(null);

    /**
     * Handles updates to nodes and edges from the CanvasArea component.
     * Updates local state and stores the updateNodeStatus callback for later use in execution.
     */

    function handleNodesEdgesChange(
        updatedNodes,
        updatedEdges,
        statusCallback
    ) {
        setNodes(updatedNodes);
        setEdges(updatedEdges);
        setUpdateNodeStatus(() => statusCallback); // Stores the callback for execution simulation
    }

    /**
     * useEffect hook to compute node chains (topological order) whenever nodes or edges change.
     * Builds a graph adjacency list, finds starting nodes (no incoming edges), and traverses to form chains.
     * Then maps chain IDs to human-readable names for logging.
     */
    useEffect(() => {
        function computeNodeChains() {
            // Build adjacency list: { nodeId: nextNodeId or null }
            const adjacencyList = {};
            nodes.forEach((node) => (adjacencyList[node.id] = null));
            edges.forEach((edge) => (adjacencyList[edge.source] = edge.target));

            const chains = []; // Array to hold all computed chains

            // Find all target nodes (incoming edges)
            const targets = edges.map((e) => e.target);
            // Find starting nodes (sources with no incoming edges)
            const startingNodes = nodes.filter((n) => !targets.includes(n.id));

            // For each starting node, traverse the chain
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
        const computedChains = computeNodeChains();
        setNodeChainIds(computedChains);
        // Map chain IDs to readable names based on node type prefix
        const namedChains = computedChains.map((chain) =>
            chain.map((nodeId) => {
                const nodePrefix = nodeId.split("_")[0];
                if (nodePrefix === "Data Source") return "Data Source";
                if (nodePrefix === "Transformer") return "Transformer";
                if (nodePrefix === "Model") return "Model";
                if (nodePrefix === "Sink") return "Sink";
                return "Unknown";
            })
        );
        setNodeChains(namedChains);
    }, [edges, nodes]); // Dependencies: re-run when edges or nodes change

    /**
     * Asynchronous function to simulate pipeline execution.
     * Traverses each chain, validates start/end nodes, simulates processing with delays,
     * updates node statuses, and logs results. Handles errors for invalid chains.
     */
    async function handleExecute() {
        setIsRunning(true);
        setLogs([]); // Clear previous logs

        for (
            let chainIndex = 0;
            chainIndex < nodeChainIds.length;
            chainIndex++
        ) {
            const chainIds = nodeChainIds[chainIndex];
            const chainNames = nodeChains[chainIndex];

            // Validate chain: must start with Data Source and end with Sink
            if (
                chainNames[0] !== "Data Source" ||
                chainNames[chainNames.length - 1] !== "Sink"
            ) {
                setLogs((prev) => [
                    ...prev,
                    ` Error in Chain ${
                        chainIndex + 1
                    }: must start with Data Source and end with Sink.`,
                ]);

                // Simulate error flow for invalid chain nodes
                for (
                    let nodeIndex = 0;
                    nodeIndex < chainIds.length;
                    nodeIndex++
                ) {
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                    updateNodeStatus(chainIds[nodeIndex], "running");
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                    updateNodeStatus(chainIds[nodeIndex], "error");
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                }

                continue;
            }

            // Simulate valid chain execution
            for (let nodeIndex = 0; nodeIndex < chainIds.length; nodeIndex++) {
                const nodeId = chainIds[nodeIndex];
                const nodeName = chainNames[nodeIndex];

                // Delay to simulate processing start
                await new Promise((resolve) => setTimeout(resolve, 1000));
                updateNodeStatus(nodeId, "running");
                // Delay to simulate processing end
                await new Promise((resolve) => setTimeout(resolve, 1000));
                updateNodeStatus(nodeId, "done");

                // Generate faux log message based on node type
                let logMessage = "";
                if (nodeName === "Data Source")
                    logMessage = `♦ Data Source processed 100 records.`;
                else if (nodeName === "Transformer")
                    logMessage = `♦ Transformer applied feature scaling.`;
                else if (nodeName === "Model")
                    logMessage = `♦ Model generated predictions.`;
                else if (nodeName === "Sink")
                    logMessage = `♦ Sink saved the results.`;

                setLogs((prev) => [
                    ...prev,
                    nodeChainIds.length > 1
                        ? `Chain ${chainIndex + 1}: ${logMessage}`
                        : logMessage,
                ]);
            }

            // Delay between chains
            await new Promise((resolve) => setTimeout(resolve, 500));
            setLogs((prev) => [
                ...prev,
                `Chain ${
                    nodeChainIds.length > 1 ? chainIndex + 1 : ""
                } completed.`,
            ]);
        }

        // Handle empty pipeline case
        if (nodeChainIds.length === 0) {
            setLogsError("You Must Add Node First.");
        } else {
            setLogs((prev) => [
                ...prev,
                "You can edit and re-run the pipeline.",
            ]);
        }

        setIsRunning(false);
        setIsRunClicked(false);
    }

    return (
        <div className="d-flex flex-column flex-md-row">
            {/* Node Palette component for dragging/adding nodes and executing */}
            <NodePalette
                handleExecute={handleExecute}
                isRunning={isRunning}
                logsError={logsError}
                setLogsError={setLogsError}
                setIsRunClicked={setIsRunClicked}
                addNodeHandler={addNodeHandler}
            />

            {/* Main canvas area wrapped in flexible div */}
            <div style={{ flex: "1" }}>
                <CanvasArea
                    handleNodesEdgesChange={handleNodesEdgesChange}
                    setNodes={setNodes} // Updated prop name for consistency
                    isRunClicked={isRunClicked}
                    setAddNodeHandler={setAddNodeHandler}
                />
            </div>
            {/* Logs panel for displaying execution output */}
            <NodeLogs logs={logs} setLogs={setLogs} />
        </div>
    );
}

export default App;
