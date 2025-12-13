// --- Known Specific Gravities (Densities) ---
const SG_SILVER = 10.49; // Pure Silver (999)
const SG_COPPER = 8.96;  // Pure Copper (Common alloying agent for Sterling)

function calculatePurity() {
    // 1. Get input values
    const weightAir = parseFloat(document.getElementById('weightAir').value);
    const weightWater = parseFloat(document.getElementById('weightWater').value);
    
    // Clear previous results and messages
    document.getElementById('sgResult').textContent = '--';
    document.getElementById('purityResult').textContent = '--';
    document.getElementById('alertMessage').textContent = '';
    
    // 2. Validate inputs
    if (isNaN(weightAir) || isNaN(weightWater) || weightAir <= 0 || weightWater <= 0 || weightWater >= weightAir) {
        document.getElementById('alertMessage').textContent = 'Please enter valid weights. Weight in Air must be greater than Weight in Water.';
        return;
    }

    // --- Core Calculation Steps ---

    // 3. Calculate Volume (Loss of Weight)
    const lossOfWeight = weightAir - weightWater;

    // 4. Calculate Specific Gravity (SG)
    const sgJewelry = weightAir / lossOfWeight;
    
    // Display SG result
    document.getElementById('sgResult').textContent = sgJewelry.toFixed(4);

    // 5. Calculate Purity (P) using the density mixing formula:
    // P = (1/SG_jewelry - 1/SG_Copper) / (1/SG_Silver - 1/SG_Copper)
    const numerator = (1 / sgJewelry) - (1 / SG_COPPER);
    const denominator = (1 / SG_SILVER) - (1 / SG_COPPER);
    
    const purityDecimal = numerator / denominator;
    
    // 6. Final Fineness Result
    let fineness = purityDecimal * 1000;

    // --- Result Interpretation and Display ---

    if (fineness > 1000) {
        document.getElementById('purityResult').textContent = `>999`;
        document.getElementById('alertMessage').textContent = 'Result is over 999. This suggests the item is fine silver (or possibly measurement error).';
        document.getElementById('alertMessage').style.color = 'green';
    } else if (fineness < 0) {
        document.getElementById('purityResult').textContent = `N/A`;
        document.getElementById('alertMessage').textContent = `SG (${sgJewelry.toFixed(3)}) is too low. The item is likely a base metal (SG is less than pure Copper).`;
        document.getElementById('alertMessage').style.color = 'red';
    } else {
        document.getElementById('purityResult').textContent = Math.round(fineness);
        if (fineness >= 920 && fineness <= 930) {
            document.getElementById('alertMessage').textContent = `This is consistent with Sterling Silver (925).`;
            document.getElementById('alertMessage').style.color = 'blue';
        } else {
            document.getElementById('alertMessage').textContent = `Estimated Purity: ${Math.round(fineness)}`;
            document.getElementById('alertMessage').style.color = 'black';
        }
    }
}