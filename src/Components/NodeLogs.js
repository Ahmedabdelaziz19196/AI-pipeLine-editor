import CloseIcon from "@mui/icons-material/Close";
function NodeLogs({ logs, setLogs }) {
    return (
        <div
            style={{
                background: "#f6f8fa",
                height: "500px",
                width: "400px",
                transform: "translateY(-50%)",
                position: "absolute",
                top: "50%",
                right: logs.length > 0 ? "0px" : "-400px",
                borderRadius: "var(--border-radius)",
                boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 9px 3px",
                transition: "0.2s",
                overflowY: "auto",
                zIndex: 1000,
            }}
        >
            <div
                style={{
                    padding: "10px",
                    background: "#ebebeb",
                    borderRadius: "var(--border-radius)",
                    display: "flex",
                    justifyContent: "flex-end",
                    fontWeight: "bold",
                    cursor: "pointer",
                }}
                className="close-log"
                onClick={() => setLogs([])}
            >
                <CloseIcon />
            </div>

            <div style={{ padding: "0px 10px" }}>
                {logs.length === 0 ? (
                    <p style={{ textAlign: "center", color: "#888" }}>
                        No logs available.
                    </p>
                ) : (
                    logs.map((log, index) => (
                        <p
                            key={index}
                            style={{
                                borderBottom:
                                    log.includes("completed") ||
                                    log.includes("Error ")
                                        ? "2px solid #ebebeb"
                                        : "",
                                paddingBottom: "5px",
                                color: log.includes("Error")
                                    ? "red"
                                    : log ===
                                      "You can edit and re-run the pipeline."
                                    ? "var(--main-color)"
                                    : "inherit",
                                textAlign:
                                    log ===
                                    "You can edit and re-run the pipeline."
                                        ? "center"
                                        : "inherit",
                                fontWeight:
                                    log ===
                                    "You can edit and re-run the pipeline."
                                        ? "bold"
                                        : "inherit",
                                textDecoration:
                                    log ===
                                    "You can edit and re-run the pipeline."
                                        ? "underline"
                                        : "inherit",
                            }}
                        >
                            {log}
                        </p>
                    ))
                )}
            </div>
        </div>
    );
}

export default NodeLogs;
