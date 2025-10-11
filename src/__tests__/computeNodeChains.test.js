import { computeNodeChains } from "../functions/computeNodeChains";

/**
 * Test suite for computeNodeChains function: Validates the topological sorting logic
 * to identify execution chains in the node graph. Ensures correct traversal from starting nodes
 * and handling of connected/disconnected components for pipeline simulation.
 */
describe("computeNodeChains", () => {
    /**
     * Test case: Verifies that a linear chain of connected nodes is computed as a single sequence.
     * Simulates a valid pipeline flow (Data Source -> Transformer -> Model -> Sink) and checks the output order.
     */
    test("should correctly compute linear chains from nodes and edges", () => {
        const nodes = [
            { id: "Data Source_1" },
            { id: "Transformer_2" },
            { id: "Model_3" },
            { id: "Sink_4" },
        ];

        const edges = [
            { source: "Data Source_1", target: "Transformer_2" },
            { source: "Transformer_2", target: "Model_3" },
            { source: "Model_3", target: "Sink_4" },
        ];

        const result = computeNodeChains(nodes, edges);

        expect(result).toEqual([
            ["Data Source_1", "Transformer_2", "Model_3", "Sink_4"],
        ]);
    });

    /**
     * Test case: Verifies that disconnected components result in separate chains.
     * Simulates two independent pipelines and ensures both chains are identified without order dependency.
     */
    test("should create separate chains for disconnected graphs", () => {
        const nodes = [
            { id: "Data Source_1" },
            { id: "Transformer_2" },
            { id: "Data Source_3" },
            { id: "Sink_4" },
        ];

        const edges = [
            { source: "Data Source_1", target: "Transformer_2" },
            { source: "Data Source_3", target: "Sink_4" },
        ];

        const result = computeNodeChains(nodes, edges);

        // The order of chains is not important here, so we ensure both are present
        expect(result).toEqual(
            expect.arrayContaining([
                ["Data Source_1", "Transformer_2"],
                ["Data Source_3", "Sink_4"],
            ])
        );
    });
});
