// Mock data generation functions

// Generate mock price data for charts
export const generateMockPriceData = () => {
    const data = [];
    let actualPrice = 100;
    let predictedPrice = 102;

    for (let i = 0; i < 30; i++) {
        actualPrice += (Math.random() - 0.5) * 5;
        predictedPrice += (Math.random() - 0.5) * 4;

        data.push({
            date: `Day ${i + 1}`,
            actual: Math.max(actualPrice, 50),
            predicted: Math.max(predictedPrice, 50)
        });
    }
    return data;
};

// Generate Extreme Value Theory (EVT) data for analysis
export const generateEVTData = () => {
    return Array.from({ length: 20 }, (_, i) => ({
        value: i + 1,
        probability: Math.exp(-0.3 * i) * (1 + Math.sin(i * 0.5)) * 0.1
    }));
};