function convertToDecimal(value, base) {
    return parseInt(value, base);
}

function lagrangeInterpolation(points, k) {
    let secret = 0;
    
    for (let i = 0; i < k; i++) {
        let xi = points[i][0];
        let yi = points[i][1];
        
        let li = 1;
        for (let j = 0; j < k; j++) {
            if (i !== j) {
                let xj = points[j][0];
                li *= (0 - xj) / (xi - xj);
            }
        }
        secret += yi * li;
    }
    
    return Math.round(secret);
}

function solveSecret(jsonData) {
    const n = jsonData.keys.n;
    const k = jsonData.keys.k;
    
    let points = [];
    
    for (let i = 1; i <= n; i++) {
        if (jsonData[i.toString()]) {
            const base = parseInt(jsonData[i.toString()].base);
            const value = jsonData[i.toString()].value;
            const decimalValue = convertToDecimal(value, base);
            points.push([i, decimalValue]);
        }
    }
    
    const selectedPoints = points.slice(0, k);
    const secret = lagrangeInterpolation(selectedPoints, k);
    
    return secret;
}

const testCase1 = {
    "keys": { "n": 4, "k": 3 },
    "1": { "base": "10", "value": "4" },
    "2": { "base": "2", "value": "111" },
    "3": { "base": "10", "value": "12" },
    "6": { "base": "4", "value": "213" }
};

const testCase2 = {
    "keys": { "n": 10, "k": 7 },
    "1": { "base": "6", "value": "13444211440455345511" },
    "2": { "base": "15", "value": "aed7015a346d635" },
    "3": { "base": "15", "value": "6aeeb69631c227c" },
    "4": { "base": "16", "value": "e1b5e05623d881f" },
    "5": { "base": "8", "value": "316034514573652620673" },
    "6": { "base": "3", "value": "2122212201122002221120200210011020220200" },
    "7": { "base": "3", "value": "20120221122211000100210021102001201112121" },
    "8": { "base": "6", "value": "20220554335330240002224253" },
    "9": { "base": "12", "value": "45153788322a1255483" },
    "10": { "base": "7", "value": "1101613130313526312514143" }
};

console.log("Test Case 1 Secret:", solveSecret(testCase1));
console.log("Test Case 2 Secret:", solveSecret(testCase2));
