// --- ज्ञात विशिष्ट गुरुत्व (Densities) ---
const SG_SILVER = 10.49; // शुद्ध चाँदी (999)
const SG_GOLD = 19.32;   // शुद्ध सोना (999.9)
const SG_COPPER = 8.96;  // शुद्ध तांबा (सामान्य मिश्र धातु)

// यह मुख्य फ़ंक्शन है जो सिल्वर या गोल्ड के लिए शुद्धता की गणना करता है
function calculateAlloyPurity(sgPure, sgImpurity) {
    // 1. इनपुट वैल्यू लें
    const weightAir = parseFloat(document.getElementById('weightAir').value);
    const weightWater = parseFloat(document.getElementById('weightWater').value);
    
    // पिछले परिणाम और संदेश साफ़ करें
    document.getElementById('sgResult').textContent = '--';
    document.getElementById('purityResult').textContent = '--';
    document.getElementById('alertMessage').textContent = '';
    
    // 2. इनपुट की जाँच करें
    if (isNaN(weightAir) || isNaN(weightWater) || weightAir <= 0 || weightWater <= 0 || weightWater >= weightAir) {
        document.getElementById('alertMessage').textContent = 'कृपया वैध वजन दर्ज करें। हवा में वजन पानी में वजन से अधिक होना चाहिए।';
        document.getElementById('alertMessage').style.color = 'red';
        return;
    }

    // --- कोर गणना ---

    // 3. वॉल्यूम की गणना (Loss of Weight)
    const lossOfWeight = weightAir - weightWater;

    // 4. विशिष्ट गुरुत्व (SG) की गणना
    const sgJewelry = weightAir / lossOfWeight;
    
    // SG परिणाम प्रदर्शित करें
    document.getElementById('sgResult').textContent = sgJewelry.toFixed(4);

    // 5. घनत्व मिश्रण सूत्र का उपयोग करके शुद्धता की गणना:
    const numerator = (1 / sgJewelry) - (1 / sgImpurity);
    const denominator = (1 / sgPure) - (1 / sgImpurity);
    
    const purityDecimal = numerator / denominator;
    
    // 6. अंतिम शुद्धता (Fineness)
    let fineness = purityDecimal * 1000;

    // --- परिणाम व्याख्या और प्रदर्शन ---
    let alertMessage = '';
    let alertColor = 'black';

    if (fineness > 1000) {
        document.getElementById('purityResult').textContent = `>999`;
        alertMessage = 'शुद्धता 999 से अधिक है। यह शुद्ध धातु या माप त्रुटि का सुझाव देता है।';
        alertColor = 'green';
    } else if (fineness < 0) {
        document.getElementById('purityResult').textContent = `N/A`;
        alertMessage = `SG (${sgJewelry.toFixed(3)}) बहुत कम है। यह एक बेस मेटल (तांबा आदि) होने की संभावना है।`;
        alertColor = 'red';
    } else {
        document.getElementById('purityResult').textContent = Math.round(fineness);
        
        if (sgPure === SG_SILVER) { // चांदी के लिए विशिष्ट संदेश
            if (fineness >= 920 && fineness <= 930) {
                alertMessage = `यह स्टर्लिंग सिल्वर (925) के अनुरूप है।`;
                alertColor = 'blue';
            } else {
                alertMessage = `अनुमानित शुद्धता (Fineness): ${Math.round(fineness)}`;
                alertColor = 'black';
            }
        } else if (sgPure === SG_GOLD) { // सोने के लिए विशिष्ट संदेश
             if (fineness >= 910 && fineness <= 925) {
                alertMessage = `यह 22 कैरेट गोल्ड (916) के अनुरूप है।`;
                alertColor = 'orange';
             } else if (fineness >= 745 && fineness <= 755) {
                alertMessage = `यह 18 कैरेट गोल्ड (750) के अनुरूप है।`;
                alertColor = 'orange';
             } else {
                alertMessage = `अनुमानित शुद्धता (Fineness): ${Math.round(fineness)}`;
                alertColor = 'black';
             }
        }
    }
    
    document.getElementById('alertMessage').textContent = alertMessage;
    document.getElementById('alertMessage').style.color = alertColor;
}

// चांदी की गणना के लिए रैपर फ़ंक्शन
function calculateSilverPurity() {
    calculateAlloyPurity(SG_SILVER, SG_COPPER);
}

// सोने की गणना के लिए रैपर फ़ंक्शन
function calculateGoldPurity() {
    calculateAlloyPurity(SG_GOLD, SG_COPPER);
}

// --- गोल्ड/सिल्वर स्विचिंग लॉजिक ---
function showCalculator(material) {
    const silverBtn = document.getElementById('silver-selector-btn');
    const goldBtn = document.getElementById('gold-selector-btn');
    const silverCalcBtn = document.getElementById('silver-calc-button');
    const goldCalcBtn = document.getElementById('gold-calc-button');
    const title = document.getElementById('calculator-type-title');

    // स्विच करते समय इनपुट और परिणाम साफ़ करें
    document.getElementById('weightAir').value = '';
    document.getElementById('weightWater').value = '';
    document.getElementById('sgResult').textContent = '--';
    document.getElementById('purityResult').textContent = '--';
    document.getElementById('alertMessage').textContent = '';


    if (material === 'silver') {
        silverBtn.classList.add('active');
        goldBtn.classList.remove('active');
        silverCalcBtn.classList.remove('hidden'); // चांदी का बटन दिखाएं
        goldCalcBtn.classList.add('hidden'); // सोने का बटन छिपाएं
        title.textContent = 'चाँदी की शुद्धता (Silver Purity)';
    } else if (material === 'gold') {
        silverBtn.classList.remove('active');
        goldBtn.classList.add('active');
        silverCalcBtn.classList.add('hidden'); // चांदी का बटन छिपाएं
        goldCalcBtn.classList.remove('hidden'); // सोने का बटन दिखाएं
        title.textContent = 'सोने की शुद्धता (Gold Purity)';
    }
}

// पेज लोड होने पर डिफ़ॉल्ट रूप से सिल्वर कैलकुलेटर दिखाएं
document.addEventListener('DOMContentLoaded', () => {
    showCalculator('silver'); 
});