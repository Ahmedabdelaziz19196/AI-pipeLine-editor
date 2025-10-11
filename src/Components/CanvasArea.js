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
import { useMediaQuery } from "react-responsive";

const nodeTypes = { custom: CustomNode };

/**
 * CanvasArea component: Renders the interactive React Flow canvas for dragging nodes, connecting edges,
 * and handling validation/errors. Manages node/edge state and communicates changes to parent.
 */
function CanvasArea({
    handleNodesEdgesChange,
    isRunClicked,
    setAddNodeHandler,
}) {
    // Detect mobile viewport for responsive canvas height
    const isMobile = useMediaQuery({ maxWidth: 768 });
    // Destructure response data (node types with levels) from DataContext for validation
    const { responseData } = useData();
    // Ref to the wrapper div for drop zone bounding rect calculations
    const reactFlowWrapper = useRef(null);
    // Ref to React Flow instance for position conversions and projections
    const rfInstance = useRef(null);
    // React Flow hooks for managing nodes state and change handlers
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    // React Flow hooks for managing edges state and change handlers
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    // State to control visibility of connection error alert (true = hidden)
    const [nodeConnction, setNodeConnection] = useState(true);
    // State to hold the current connection error message for display
    const [nodeConnectError, setNodeConnectError] = useState("");

    /**
     * useEffect hook: Resets all node statuses to "idle" when execution completes (triggered by parent flag).
     * Iterates over nodes and updates data.status for visual reset.
     */
    useEffect(() => {
        if (isRunClicked) {
            setNodes((nds) =>
                nds.map((node) => ({
                    ...node,
                    data: { ...node.data, status: "idle" },
                }))
            );
        }
    }, [isRunClicked, setNodes]);

    /**
     * useEffect hook: Defines and registers the mobile add-node handler with parent.
     * Computes center position on canvas and creates new node with unique ID.
     * Stores handler via setAddNodeHandler for use in NodePalette on mobile clicks.
     */
    useEffect(() => {
        function handleAddNode(nodeType) {
            if (!rfInstance.current) return;
            const rect = reactFlowWrapper.current.getBoundingClientRect();
            const centerScreenX = rect.left + rect.width / 2;
            const centerScreenY = rect.top + rect.height / 2;
            const position = rfInstance.current.screenToFlowPosition({
                x: centerScreenX,
                y: centerScreenY,
            });
            const newNode = {
                id: `${nodeType}_${uuidv4()}`,
                type: "custom",
                position,
                data: {
                    label: nodeType,
                    type: nodeType,
                    status: "idle",
                    onDelete: handleDeleteNode,
                },
            };

            setNodes((nds) => [...nds, newNode]);
        }

        if (setAddNodeHandler) {
            setAddNodeHandler(() => handleAddNode);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [setAddNodeHandler, setNodes]);

    /**
     * Event handler for drop events on the canvas: Creates a new node at drop position.
     * Extracts node type from drag data, computes flow-relative position, and adds to nodes state.
     */
    function onDrop(dropEvent) {
        // Renamed param from 'e' to 'dropEvent' for descriptive naming
        dropEvent.preventDefault();
        const reactFlowBounds =
            reactFlowWrapper.current.getBoundingClientRect();
        const nodeType = dropEvent.dataTransfer.getData(
            "application/reactflow"
        );
        if (!nodeType) return;
        const position = rfInstance.current.screenToFlowPosition({
            x: dropEvent.clientX - reactFlowBounds.left,
            y: dropEvent.clientY - reactFlowBounds.top,
        });
        const newNode = {
            id: `${nodeType}_${uuidv4()}`,
            type: "custom",
            position,
            data: {
                label: nodeType,
                type: nodeType,
                status: "idle",
                onDelete: handleDeleteNode,
            },
        };
        setNodes([...nodes, newNode]);
    }

    /**
     * Internal function to update a specific node's status (e.g., "running", "done").
     * Maps over nodes and updates data.status for the matching ID; used in execution simulation.
     */
    function updateNodeStatus(nodeId, status) {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, status } }
                    : node
            )
        );
    }

    /**
     * useEffect hook: Notifies parent of any nodes/edges changes and passes the status updater callback.
     * Triggers parent logic for chain computation and execution preparation.
     */
    useEffect(() => {
        handleNodesEdgesChange(nodes, edges, updateNodeStatus);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [nodes, edges]);

    /**
     * Deletes a node and all connected edges (incoming/outgoing).
     * Filters nodes and edges states to remove references to the node ID.
     */
    function handleDeleteNode(nodeId) {
        setNodes((nds) => nds.filter((node) => node.id !== nodeId));
        setEdges((eds) =>
            eds.filter(
                (edge) => edge.source !== nodeId && edge.target !== nodeId
            )
        );
    }

    /**
     * Event handler for drag-over events on the canvas: Enables drop by preventing default and setting effect.
     * Required for HTML5 drag-and-drop to allow drops on the canvas.
     */
    function onDragOver(dragOverEvent) {
        dragOverEvent.preventDefault();
        dragOverEvent.dataTransfer.dropEffect = "move";
    }

    /**
     * Event handler for connection attempts: Validates params using nodeValidation, shows error if invalid,
     * and adds animated edge to state if valid. Temporarily hides/shows error alert.
     */
    function hnadleConnect(connectParams) {
        const res = nodeValidation(connectParams, nodes, edges, responseData);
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
                    ...connectParams,
                    animated: true,
                },
                edge
            )
        );
    }

    /**
     * Event handler for edge clicks: Removes the clicked edge from state.
     * Stops event propagation to prevent node selection.
     */
    function handleEdgeClick(clickEvent, clickedEdge) {
        clickEvent.stopPropagation();
        setEdges((eds) => eds.filter((e) => e.id !== clickedEdge.id));
    }

    return (
        <div
            style={{
                height: isMobile ? "calc(100vh - 220px)" : "100vh",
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
                    selectionOnDrag={true}
                >
                    <Controls />
                    <Background />
                </ReactFlow>
            </ReactFlowProvider>
            {/* Absolute positioned alert for invalid connection errors; slides in/out based on nodeConnction state */}
            <div
                style={{
                    position: "absolute",
                    top: !nodeConnction ? "10px" : "-100px",
                    left: isMobile ? "50%" : "calc(50% + 195px / 2)",
                    transform: "translateX(-50%)",
                    transition: "top 0.2s",
                    zIndex: "1000",
                }}
            >
                <Alert variant="danger">{nodeConnectError}</Alert>
            </div>
        </div>
    );
}

export default CanvasArea;
