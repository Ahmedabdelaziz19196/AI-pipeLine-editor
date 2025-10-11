import "./NodePalette.css";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { Alert } from "react-bootstrap";
import { useData } from "../Context/DataContext";
import { useMediaQuery } from "react-responsive";
import Grid from "@mui/material/Grid";
function NodePalette({
    handleExecute,
    isRunning,
    logsError,
    setLogsError,
    setIsRunClicked,
    addNodeHandler,
}) {
    const { responseData, isLoading, error } = useData();
    function excutePipline() {
        handleExecute();
        setTimeout(() => {
            setLogsError("");
        }, 2000);
    }
    const isMobile = useMediaQuery({ maxWidth: 768 });
    return (
        <div
            style={{
                height: isMobile ? "220px" : "100vh",
                backgroundColor: "#ebebeb",
                borderRight: "1px solid #d5d5d5",
                boxShadow: "2px 0 8px rgba(0, 0, 0, 0.08)",
                padding: "15px",
                display: "flex",
                flexDirection: "column",
                gap: isMobile ? "0px" : "30px",
                width: isMobile ? "100%" : "195px",
                zIndex: "999",
            }}
            className="palette"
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

                <Grid container spacing={1}>
                    {!isLoading ? (
                        // Render fetched node types
                        responseData.map((type) => (
                            <Grid
                                key={type.id}
                                size={{ xs: 6, sm: 6, md: 12, lg: 12 }}
                            >
                                <div
                                    className="draggable-type center-element"
                                    style={{
                                        height: isMobile ? "40px" : "70px",
                                        width: "100%",
                                        background: "#f6f8fa",
                                        borderRadius: "var(--border-radius)",
                                        boxShadow:
                                            "0px 0px 10px rgba(0, 0, 0, 0.1)",
                                        fontWeight: "bold",
                                        textTransform: "uppercase",
                                        cursor: isMobile ? "pointer" : "grab",
                                        marginBottom: isMobile ? "0px" : "15px",
                                        textAlign: "center",
                                    }}
                                    // Make each node draggable on desktop
                                    draggable={!isMobile}
                                    onDragStart={(e) => {
                                        e.dataTransfer.setData(
                                            "application/reactflow",
                                            type.name
                                        );
                                        e.dataTransfer.effectAllowed = "move";
                                    }}
                                    onClick={() => {
                                        if (isMobile && addNodeHandler) {
                                            addNodeHandler(type.name);
                                        }
                                    }}
                                >
                                    {type.name}
                                </div>
                            </Grid>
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
                </Grid>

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
                    {isRunning ? "...Running" : "Run"}
                </Button>

                {/* ====== Error Message Alert ====== */}
                <div
                    style={{
                        position: "absolute",
                        top: error ? "10px" : "-100px",
                        left: isMobile ? "50%" : "calc(50% + 195px / 2)",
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
                        left: isMobile ? "50%" : "calc(50% + 195px / 2)",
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
