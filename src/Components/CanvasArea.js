import { useEffect, useRef, useState } from "react";
import ReactFlow, {
    ReactFlowProvider,
    addEdge,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
} from "reactflow";
import "reactflow/dist/style.css";
import { v4 as uuidv4 } from "uuid";
import { Alert } from "react-bootstrap";
import CustomNode from "./CustomNode";
import nodeValidation from "../functions/nodeValidation";
import { useData } from "../Context/DataContext";

const nodeTypes = { custom: CustomNode };

function CanvasArea({ handleNodesEdgesChange, isRunClicked }) {
    const { responseData } = useData();
    const reactFlowWrapper = useRef(null);
    const rfInstance = useRef(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [nodeConnction, setNodeConnection] = useState(true);
    const [nodeConnectError, setNodeConnectError] = useState("");

    function onDrop(e) {
        e.preventDefault();
        const reactFlowBounds =
            reactFlowWrapper.current.getBoundingClientRect();
        const nodeType = e.dataTransfer.getData("application/reactflow");
        if (!nodeType) return;
        const position = rfInstance.current.screenToFlowPosition({
            x: e.clientX - reactFlowBounds.left,
            y: e.clientY - reactFlowBounds.top,
        });
        let nodeId = "";
        switch (nodeType) {
            case "Data Source":
                nodeId = 1;
                break;
            case "Transformer":
                nodeId = 2;
                break;
            case "Model":
                nodeId = 3;
                break;
            case "Sink":
                nodeId = 4;
                break;
            default:
                break;
        }
        const newNode = {
            id: `${nodeId}_${uuidv4()}`,
            type: "custom",
            position,
            data: {
                label: nodeType,
                type: nodeType,
                status: "idle",
                onDelete: handleDeleteNode,
                // isRunClicked: isRunClicked,
            },
        };
        setNodes([...nodes, newNode]);
    }

    function updateNodeStatus(nodeId, status) {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, status } }
                    : node
            )
        );
    }

    useEffect(() => {
        handleNodesEdgesChange(nodes, edges, updateNodeStatus);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [nodes, edges]);

    function handleDeleteNode(id) {
        setNodes((nds) => nds.filter((node) => node.id !== id));
        setEdges((eds) =>
            eds.filter((edge) => edge.source !== id && edge.target !== id)
        );
    }

    function onDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    }

    function hnadleConnect(params) {
        const res = nodeValidation(params, nodes, edges, responseData);
        if (!res.state) {
            setNodeConnection(false);
            setNodeConnectError(res.error);
            setTimeout(() => {
                setNodeConnection(true);
            }, 2000);
            return;
        }
        setEdges((edge) =>
            addEdge(
                {
                    ...params,
                    animated: true,
                },
                edge
            )
        );
    }

    function handleEdgeClick(event, edge) {
        event.stopPropagation();
        setEdges((eds) => eds.filter((e) => e.id !== edge.id));
    }
    return (
        <div
            style={{
                height: "100vh",
                padding: "15px",
            }}
            ref={reactFlowWrapper}
            className="canvas-area"
        >
            <ReactFlowProvider>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={hnadleConnect}
                    onInit={(instance) => (rfInstance.current = instance)}
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    onEdgeClick={handleEdgeClick}
                    nodeTypes={nodeTypes}
                    fitView
                    panOnDrag={true}
                >
                    <Controls />
                    <Background />
                </ReactFlow>
            </ReactFlowProvider>
            <div
                style={{
                    position: "absolute",
                    top: !nodeConnction ? "10px" : "-100px",
                    left: "calc(50% + 195px / 2)",
                    transform: "translateX(-50%)",
                    transition: "top 0.2s",
                }}
            >
                <Alert variant="danger">{nodeConnectError}</Alert>
            </div>
        </div>
    );
}

export default CanvasArea;
