import CloseIcon from "@mui/icons-material/Close";
import { useMediaQuery } from "react-responsive";

function NodeLogs({ logs, setLogs }) {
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
