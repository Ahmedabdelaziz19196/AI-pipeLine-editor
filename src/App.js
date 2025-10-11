import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import CanvasArea from "./Components/CanvasArea";
import NodePalette from "./Components/NodePalette";
import { useEffect, useState } from "react";
import NodeLogs from "./Components/NodeLogs";

function App() {
    const [newNodes, setNewNodes] = useState([]);
    const [newEdges, setNewEdges] = useState([]);
    const [nodesChains, setNodesChains] = useState([]);
    const [nodesChainsId, setNodesChainsId] = useState([]);
    const [logs, setLogs] = useState([]);
    const [logsError, setLogsError] = useState([]);
    const [isRunClicked, setIsRunClicked] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const [updateNodeStatus, setUpdateNodeStatus] = useState(null);
    const [addNodeHandler, setAddNodeHandler] = useState(null);

    //set Nodes and Edges from canves
    function handleNodesEdgesChange(newNodes, newEdges, updateNodeStatus) {
        setNewNodes(newNodes);
        setNewEdges(newEdges);
        setUpdateNodeStatus(() => updateNodeStatus);
    }

    //set graph for Nodes connection
    useEffect(() => {
        function handleNodesChains() {
            const nodesChain = {};
            newNodes.forEach((node) => (nodesChain[node.id] = null));
            newEdges.forEach((edge) => (nodesChain[edge.source] = edge.target));

            const chains = [];

            const targets = newEdges.map((e) => e.target);
            const startingNodes = newNodes.filter(
                (n) => !targets.includes(n.id)
            );

            startingNodes.forEach((startNode) => {
                const chain = [];
                let current = startNode.id;

                while (current) {
                    chain.push(current);
                    const next = nodesChain[current];
                    if (!next) break;
                    current = next;
                }

                chains.push(chain);
            });

            return chains;
        }
        const theChains = handleNodesChains();
        setNodesChainsId(theChains);
        const namedChain = theChains.map((chain) =>
            chain.map((node) => {
                if (node.split("_")[0] === "Data Source") return "Data Source";
                if (node.split("_")[0] === "Transformer") return "Transformer";
                if (node.split("_")[0] === "Model") return "Model";
                if (node.split("_")[0] === "Sink") return "Sink";
                return "Unknown";
            })
        );
        setNodesChains(namedChain);
    }, [newEdges, newNodes]);

    async function handleExecute() {
        setIsRunning(true);
        setLogs([]);

        for (let i = 0; i < nodesChainsId.length; i++) {
            const chainIds = nodesChainsId[i];
            const chainNames = nodesChains[i];

            if (
                chainNames[0] !== "Data Source" ||
                chainNames[chainNames.length - 1] !== "Sink"
            ) {
                setLogs((prev) => [
                    ...prev,
                    ` Error in Chain ${
                        i + 1
                    }: must start with Data Source and end with Sink.`,
                ]);

                for (let i = 0; i < chainIds.length; i++) {
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                    updateNodeStatus(chainIds[i], "running");
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                    updateNodeStatus(chainIds[i], "error");
                    await new Promise((resolve) => setTimeout(resolve, 1000));
                }

                continue;
            }

            for (let j = 0; j < chainIds.length; j++) {
                const nodeId = chainIds[j];
                const nodeName = chainNames[j];

                await new Promise((resolve) => setTimeout(resolve, 1000));

                updateNodeStatus(nodeId, "running");

                await new Promise((resolve) => setTimeout(resolve, 1000));

                updateNodeStatus(nodeId, "done");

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
                    nodesChainsId.length > 1
                        ? `Chain ${i + 1}: ${logMessage}`
                        : logMessage,
                ]);
            }

            await new Promise((resolve) => setTimeout(resolve, 500));
            setLogs((prev) => [
                ...prev,
                `Chain ${nodesChainsId.length > 1 ? i + 1 : ""} completed.`,
            ]);
        }

        if (nodesChainsId.length === 0) {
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
            <NodePalette
                handleExecute={handleExecute}
                isRunning={isRunning}
                logsError={logsError}
                setLogsError={setLogsError}
                setIsRunClicked={setIsRunClicked}
                addNodeHandler={addNodeHandler}
            />

            <div style={{ flex: "1" }}>
                <CanvasArea
                    handleNodesEdgesChange={handleNodesEdgesChange}
                    setNewNodes={setNewNodes}
                    isRunClicked={isRunClicked}
                    setAddNodeHandler={setAddNodeHandler}
                />
            </div>
            <NodeLogs logs={logs} setLogs={setLogs} />
        </div>
    );
}

export default App;
