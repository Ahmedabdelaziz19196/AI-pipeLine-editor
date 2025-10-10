import "./CustomNode.css";
import { Handle, Position } from "reactflow";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CustomNode({ data, id }) {
    let bgColor = "#f6f8fa";
    if (data.status === "running") bgColor = "#fff3cd";
    else if (data.status === "done") bgColor = "#d4edda";
    return (
        <div
            style={{
                padding: "10px",
                borderRadius: "var(--border-radius)",
                border: "1px solid var(--main-color)",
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
