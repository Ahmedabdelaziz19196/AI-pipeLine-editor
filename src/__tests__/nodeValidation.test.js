import nodeValidation from "../functions/nodeValidation";

const mockResponseData = [
    { id: 1, name: "Data Source" },
    { id: 2, name: "Transformer" },
    { id: 3, name: "Model" },
    { id: 4, name: "Sink" },
];

const mockNodes = [
    { id: "source1", data: { type: "Data Source" } },
    { id: "target1", data: { type: "Transformer" } },
];

describe("nodeValidation", () => {
    test("allows valid connection", () => {
        const params = { source: "source1", target: "target1" };
        const result = nodeValidation(params, mockNodes, [], mockResponseData);
        expect(result.state).toBe(true);
    });

    test("rejects self-connection", () => {
        const params = { source: "source1", target: "source1" };
        const result = nodeValidation(params, mockNodes, [], mockResponseData);
        expect(result.state).toBe(false);
        expect(result.error).toBe("Can't connect node to itself");
    });

    test("rejects wrong order", () => {
        const invalidNodes = [
            { id: "source2", data: { type: "Transformer" } },
            { id: "target2", data: { type: "Data Source" } },
        ];
        const params = { source: "source2", target: "target2" };
        const result = nodeValidation(
            params,
            invalidNodes,
            [],
            mockResponseData
        );
        expect(result.state).toBe(false);
        expect(result.error).toBe("Can't connect TO a Data Source");
    });

    test("rejects if target has input", () => {
        const edgesWithInput = [{ source: "other", target: "target1" }];
        const params = { source: "source1", target: "target1" };
        const result = nodeValidation(
            params,
            mockNodes,
            edgesWithInput,
            mockResponseData
        );
        expect(result.state).toBe(false);
        expect(result.error).toBe("Target already has an input");
    });
});
