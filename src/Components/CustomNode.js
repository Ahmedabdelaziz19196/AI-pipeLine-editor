import "./CustomNode.css";
import { Handle, Position } from "reactflow";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CustomNode({ data, id, selected }) {
    let bgColor = "#f6f8fa";
    if (data.status === "running") bgColor = "#fff7a1";
    else if (data.status === "done") bgColor = "#a8e6a1";
    else if (data.status === "error") bgColor = "#ffb3b3";

    const borderColor = selected ? "#ffb84d" : "var(--main-color)";
    const borderThickness = selected ? "3px" : "1px";
    const borderLine = selected ? "dashed" : "solid";
    return (
        <div
            style={{
                padding: "10px",
                borderRadius: "var(--border-radius)",
                border: `${borderThickness} ${borderLine} ${borderColor}`,
                width: "fit-content",
                background: bgColor,
                boxShadow: "0px 0px 9px 3px rgb(0 0 0 / 10%)",
                textAlign: "center",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
            }}
        >
            <Handle type="target" position={Position.Left} />
            <div style={{ fontWeight: "bold", textTransform: "uppercase" }}>
                {data.label}
            </div>
            <div>
                <DeleteIcon
                    style={{
                        fontSize: "16px",
                        cursor: "pointer",
                    }}
                    className="node-delete"
                    onClick={() => data.onDelete(id)}
                />
            </div>
            <Handle type="source" position={Position.Right} />
        </div>
    );
}
