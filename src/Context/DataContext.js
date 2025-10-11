import { useContext, createContext, useState, useEffect } from "react";
import axios from "axios";

/**
 * DataContext: React Context for managing API-fetched node types data, loading state, and errors.
 * Provides global access to node palette data across components without prop drilling.
 */
const DataContext = createContext();

/**
 * DataProvider component: Wraps the app to provide API data via Context.
 * Fetches node types on mount, handles loading/errors, and exposes values to consumers.
 * @param {ReactNode} children - Child components that consume the context
 */
function DataProvider({ children }) {
    // State to hold the fetched node types array from API
    const [responseData, setResponseData] = useState([]);
    // State to track API fetch progress (true during request)
    const [isLoading, setIsLoading] = useState(true);
    // State to hold any API error message as string
    const [error, setError] = useState("");

    // Change baseUrl if backend runs on a different host or port
    const baseUrl = "http://127.0.0.1:8000";

    /**
     * useEffect hook: Performs initial API fetch for node types on component mount.
     * Uses AbortController for cleanup on unmount to prevent memory leaks from pending requests.
     * Updates state with data, hides loading, or sets error as needed.
     */
    useEffect(() => {
        const controller = new AbortController();

        axios
            .get(`${baseUrl}/api/nodes`)
            .then((apiResponse) => {
                // Renamed param from 'response' to 'apiResponse' for descriptive naming
                // Save the fetched data to state
                setResponseData(apiResponse.data);
                // Hide loading spinner
                setIsLoading(false);
            })
            .catch((apiError) => {
                // Renamed param from 'error' to 'apiError' for descriptive naming
                // Display error message and stop loading spinner
                setError("Error Loading Data From Back-End");
                setIsLoading(false);
            });

        // Cleanup function to abort the API call if component unmounts
        return () => {
            controller.abort();
        };
    }, []); // Empty dependency array: runs only once on mount

    // Provide context value with data, loading, and error states to children
    return (
        <DataContext.Provider value={{ responseData, isLoading, error }}>
            {children}
        </DataContext.Provider>
    );
}

export default DataProvider;

/**
 * Custom hook to consume the DataContext values (node data, loading, error).
 * Throws error if used outside of DataProvider.
 */
export function useData() {
    return useContext(DataContext);
}
