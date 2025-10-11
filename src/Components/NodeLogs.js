import CloseIcon from "@mui/icons-material/Close";
import { useMediaQuery } from "react-responsive";

/**
 * NodeLogs component: Renders a floating panel for displaying execution logs with close functionality.
 * Supports responsive positioning and styling for mobile/desktop, with special formatting for errors and completion messages.
 */
function NodeLogs({ logs, setLogs }) {
    // Detect mobile viewport to adjust panel size, position, and layout
    const isMobile = useMediaQuery({ maxWidth: 768 });

    return (
        <div
            style={{
                background: "#f6f8fa",
                height: isMobile ? "200px" : "500px",
                width: isMobile ? "80%" : "400px",
                transform: isMobile
                    ? " translate(-50%, -50%)"
                    : "translateY(-50%)",
                position: "fixed",
                top: isMobile ? (logs.length > 0 ? "324px" : "0px") : "50%",
                right: isMobile ? "0px" : logs.length > 0 ? "0px" : "-400px",
                left: isMobile ? "50%" : "",
                borderRadius: "var(--border-radius)",
                boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 9px 3px",
                transition: "0.2s",
                overflowY: "auto",
                zIndex: 1,
            }}
        >
            {/* Sticky header with close button to clear all logs */}
            <div
                style={{
                    padding: "10px",
                    background: "#ebebeb",
                    borderRadius: "var(--border-radius)",
                    display: "flex",
                    justifyContent: "flex-end",
                    fontWeight: "bold",
                    cursor: "pointer",
                    position: "sticky",
                    top: "0px",
                }}
                className="close-log"
                onClick={() => setLogs([])}
            >
                <CloseIcon />
            </div>

            {/* Content area for logs or empty state message */}
            <div style={{ padding: "0px 10px" }}>
                {logs.length === 0 ? (
                    <p
                        style={{
                            textAlign: "center",
                            color: "#888",
                        }}
                    >
                        No logs available.
                    </p>
                ) : (
                    logs.map((logEntry, index) => (
                        <p
                            key={index}
                            style={{
                                borderBottom:
                                    logEntry.includes("completed") ||
                                    logEntry.includes("Error ")
                                        ? "2px solid #ebebeb"
                                        : "",
                                paddingBottom: "5px",
                                color: logEntry.includes("Error")
                                    ? "red"
                                    : logEntry ===
                                      "You can edit and re-run the pipeline."
                                    ? "var(--main-color)"
                                    : "inherit",
                                textAlign:
                                    logEntry ===
                                    "You can edit and re-run the pipeline."
                                        ? "center"
                                        : "inherit",
                                fontWeight:
                                    logEntry ===
                                    "You can edit and re-run the pipeline."
                                        ? "bold"
                                        : "inherit",
                                textDecoration:
                                    logEntry ===
                                    "You can edit and re-run the pipeline."
                                        ? "underline"
                                        : "inherit",
                            }}
                        >
                            {logEntry}
                        </p>
                    ))
                )}
            </div>
        </div>
    );
}

export default NodeLogs;
