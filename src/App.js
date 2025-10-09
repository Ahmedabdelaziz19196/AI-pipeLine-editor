import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import CanvasArea from "./Components/CanvasArea";
import NodePalette from "./Components/NodePalette";
// import Grid from "@mui/material/Grid";

function App() {
    return (
        <div style={{ display: "flex" }}>
            <NodePalette />

            <div style={{ flex: "1" }}>
                <CanvasArea />
            </div>
        </div>
        // <Grid container>
        //     <Grid size={{ xs: 12, sm: 12, md: 2, lg: 1 }}>
        //         <NodePalette />
        //     </Grid>
        // </Grid>
    );
}

export default App;
