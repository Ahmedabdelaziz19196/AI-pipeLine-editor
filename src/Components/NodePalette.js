import "./NodePalette.css";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { Alert } from "react-bootstrap";
import { useData } from "../Context/DataContext";

function NodePalette({
    handleExecute,
    isRunning,
    logsError,
    setLogsError,
    setIsRunClicked,
}) {
    const { responseData, isLoading, error } = useData();
    function excutePipline() {
        handleExecute();
        setTimeout(() => {
            setLogsError("");
        }, 2000);
    }
    return (
        <div
            style={{
                height: "100vh",
                backgroundColor: "#ebebeb",
                borderRight: "1px solid #d5d5d5",
                boxShadow: "2px 0 8px rgba(0, 0, 0, 0.08)",
                padding: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "30px",
                width: "195px",
            }}
        >
            {/* ====== Title Section ====== */}
            <p
                style={{
                    fontFamily: "Righteous",
                    color: "var(--main-color)",
                    fontSize: "20px",
                    textAlign: "center",
                }}
            >
                NodesFlow
            </p>

            {/* ====== Main Content Area ====== */}
            <div
                style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                {/* ====== Nodes List / Loader ====== */}
                <div style={{ width: "100%", flex: "1" }}>
                    {!isLoading ? (
                        // Render fetched node types
                        responseData.map((type) => (
                            <div
                                key={type.id}
                                className="draggable-type center-element"
                                style={{
                                    height: "70px",
                                    width: "100%",
                                    background: "#f6f8fa",
                                    borderRadius: "var(--border-radius)",
                                    boxShadow:
                                        "0px 0px 10px rgba(0, 0, 0, 0.1)",
                                    fontWeight: "bold",
                                    textTransform: "uppercase",
                                    cursor: "pointer",
                                    marginBottom: "15px",
                                    textAlign: "center",
                                }}
                                // Make each node draggable
                                draggable
                                onDragStart={(e) => {
                                    e.dataTransfer.setData(
                                        "application/reactflow",
                                        type.name
                                    );
                                    e.dataTransfer.effectAllowed = "move";
                                }}
                            >
                                {type.name}
                            </div>
                        ))
                    ) : (
                        // Show loading spinner while fetching data
                        <div
                            style={{
                                color: "var(--main-color)",
                                height: "100%",
                                width: "100%",
                            }}
                            className="center-element"
                        >
                            <Spinner animation="border" role="status" />
                        </div>
                    )}
                </div>

                {/* ====== Run Button (Execute Pipeline Later) ====== */}
                <Button
                    style={{
                        width: "100%",
                        height: "50px",
                        border: "none",
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "20px",
                        borderRadius: "var(--border-radius)",
                        cursor: "pointer",
                    }}
                    onClick={() => {
                        excutePipline();
                        setIsRunClicked(true);
                    }}
                    disabled={isRunning}
                >
                    {isRunning ? "...Run" : "Run"}
                </Button>

                {/* ====== Error Message Alert ====== */}
                <div
                    style={{
                        position: "absolute",
                        top: error ? "10px" : "-100px",
                        left: "calc(50% + 195px / 2)",
                        transform: "translateX(-50%)",
                        transition: "top 0.2s",
                    }}
                >
                    <Alert variant="danger">{error}</Alert>
                </div>
                <div
                    style={{
                        position: "absolute",
                        top: logsError.length > 1 ? "10px" : "-100px",
                        left: "calc(50% + 195px / 2)",
                        transform: "translateX(-50%)",
                        transition: "top 0.2s",
                    }}
                >
                    <Alert variant="danger">{logsError}</Alert>
                </div>
            </div>
        </div>
    );
}

export default NodePalette;
