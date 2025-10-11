import "./CustomNode.css";
import { Handle, Position } from "reactflow";
import DeleteIcon from "@mui/icons-material/Delete";
import StorageIcon from "@mui/icons-material/Storage";
import TransformIcon from "@mui/icons-material/Transform";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import SaveIcon from "@mui/icons-material/Save";

/**
 * CustomNode component: Renders a single customizable node for React Flow canvas.
 * Displays label with icon, handles (for connections), delete button, and dynamic styling based on status/selection.
 * @param {Object} data - Node data including label, type, status, and onDelete callback
 * @param {string} id - Unique ID of the node
 * @param {boolean} selected - Flag indicating if the node is currently selected
 */
export default function CustomNode({ data, id, selected }) {
    // Determine background color based on node status for visual feedback during execution
    let backgroundColor = "#f6f8fa"; // Default idle color
    if (data.status === "running")
        backgroundColor = "#fff7a1"; // Yellow for running
    else if (data.status === "done")
        backgroundColor = "#a8e6a1"; // Green for completed
    else if (data.status === "error") backgroundColor = "#ffb3b3"; // Red for error

    // Compute border styles for selection state
    const borderColor = selected ? "#ffb84d" : "var(--main-color)"; // Orange highlight when selected
    const borderThickness = selected ? "3px" : "1px"; // Thicker border when selected
    const borderLine = selected ? "dashed" : "solid"; // Dashed line when selected

    /**
     * Returns the appropriate MUI icon based on node type for visual representation.
     * Icons are sized and spaced for inline display with the label.
     */
    const getIcon = () => {
        switch (data.type) {
            case "Data Source":
                return (
                    <StorageIcon
                        style={{ fontSize: "16px", marginRight: "5px" }}
                    />
                );
            case "Transformer":
                return (
                    <TransformIcon
                        style={{ fontSize: "16px", marginRight: "5px" }}
                    />
                );
            case "Model":
                return (
                    <PrecisionManufacturingIcon
                        style={{ fontSize: "16px", marginRight: "5px" }}
                    />
                );
            case "Sink":
                return (
                    <SaveIcon
                        style={{ fontSize: "16px", marginRight: "5px" }}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div
            style={{
                padding: "10px",
                borderRadius: "var(--border-radius)",
                border: `${borderThickness} ${borderLine} ${borderColor}`,
                width: "fit-content",
                background: backgroundColor,
                boxShadow: "0px 0px 9px 3px rgb(0 0 0 / 10%)",
                textAlign: "center",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
            }}
        >
            {/* Input handle on left for incoming connections */}
            <Handle type="target" position={Position.Left} />
            {/* Label container with icon and text, styled for bold uppercase display */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                }}
            >
                {getIcon()}
                {data.label}
            </div>
            {/* Delete button container with icon for node removal */}
            <div>
                <DeleteIcon
                    style={{ fontSize: "16px", cursor: "pointer" }}
                    className="node-delete"
                    onClick={() => data.onDelete(id)}
                />
            </div>
            {/* Output handle on right for outgoing connections */}
            <Handle type="source" position={Position.Right} />
        </div>
    );
}
