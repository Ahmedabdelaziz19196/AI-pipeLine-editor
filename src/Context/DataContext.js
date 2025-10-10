import { useContext, createContext, useState, useEffect } from "react";
import axios from "axios";
const DataContext = createContext();
function DataProvider({ children }) {
    const [responseData, setResponseData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    // ====== Fetch Node Types from API ======
    useEffect(() => {
        const controller = new AbortController();

        axios
            .get("http://localhost:8000/api/nodes")
            .then((response) => {
                // Save the fetched data to state
                setResponseData(response.data);
                // Hide loading spinner
                setIsLoading(false);
            })
            .catch((error) => {
                // Display error message and stop loading spinner
                setError("Error Loading Data From Back-End");
                setIsLoading(false);
            });

        // Cleanup function to abort the API call if component unmounts
        return () => {
            controller.abort();
        };
    }, []);
    return (
        <DataContext.Provider value={{ responseData, isLoading, error }}>
            {children}
        </DataContext.Provider>
    );
}

export default DataProvider;

export function useData() {
    return useContext(DataContext);
}
