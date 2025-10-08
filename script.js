// Siddha Medicine Database
const siddhaMedicineDB = {
    fever: {
        title: "காய்ச்சலுக்கான சித்த மருத்துவ தீர்வு",
        description: "இயற்கையான முறையில் காய்ச்சலை குணப்படுத்தும் பாரம்பரிய மருந்து",
        ingredients: [
            { name: "துளசி இலைகள்", quantity: "10-15 இலைகள்", availability: "available" },
            { name: "இஞ்சி", quantity: "1 அங்குல துண்டு", availability: "available" },
            { name: "மிளகு", quantity: "5-6 மணிகள்", availability: "available" },
            { name: "தேன்", quantity: "1 தேக்கரண்டி", availability: "available" },
            { name: "எலுமிச்சை சாறு", quantity: "1 தேக்கரண்டி", availability: "available" }
        ],
        steps: [
            "துளசி இலைகளை நன்றாக கழுவி சுத்தம் செய்யவும்",
            "இஞ்சியை தோல் உரித்து சிறு துண்டுகளாக நறுக்கவும்",
            "மிளகை லேசாக இடித்து பொடியாக்கவும்",
            "1 கப் தண்ணீரில் துளசி, இஞ்சி, மிளகு சேர்த்து கொதிக்க வைக்கவும்",
            "10 நிமிடங்கள் கொதித்த பின் வடிகட்டவும்",
            "சூடாக இருக்கும் போது தேன் மற்றும் எலுமிச்சை சாறு சேர்க்கவும்",
            "தினம் 2-3 முறை சூடாக அருந்தவும்"
        ],
        dosage: "தினம் 3 முறை, உணவுக்கு முன் 30 நிமிடங்களுக்கு முன்பு",
        duration: "2-3 நாட்கள் வரை தொடரவும்",
        warnings: "கர்ப்பிணி பெண்கள் மருத்துவரின் ஆலோசனை பெற்று பயன்படுத்தவும்"
    },
    headache: {
        title: "தலைவலிக்கான சித்த மருத்துவ தீர்வு",
        description: "தலைவலியை இயற்கையாக குணப்படுத்தும் பாரம்பரிய முறை",
        ingredients: [
            { name: "லவங்கம்", quantity: "3-4 மணிகள்", availability: "available" },
            { name: "ஏலக்காய்", quantity: "2-3 மணிகள்", availability: "available" },
            { name: "இஞ்சி", quantity: "1/2 அங்குல துண்டு", availability: "available" },
            { name: "புதினா இலைகள்", quantity: "8-10 இலைகள்", availability: "seasonal" },
            { name: "நல்லெண்ணெய்", quantity: "2 தேக்கரண்டி", availability: "available" }
        ],
        steps: [
            "லவங்கம், ஏலக்காய், இஞ்சியை நன்றாக இடித்து பொடியாக்கவும்",
            "புதினா இலைகளை கழுவி நறுக்கவும்",
            "1 கப் தண்ணீரில் எல்லா பொருட்களையும் சேர்த்து கொதிக்க வைக்கவும்",
            "5-7 நிமிடங்கள் கொதித்த பின் வடிகட்டவும்",
            "சூடாக இருக்கும் போது மெதுவாக பருகவும்",
            "நல்லெண்ணெயை சூடாக்கி நெற்றி மற்றும் தலையில் மசாஜ் செய்யவும்",
            "15-20 நிமிடங்கள் ஓய்வு எடுக்கவும்"
        ],
        dosage: "தலைவலி இருக்கும் போது தேவைக்கேற்ப",
        duration: "தலைவலி நீங்கும் வரை",
        warnings: "அதிக தலைவலி இருந்தால் மருத்துவரை அணுகவும்"
    },
    stomach: {
        title: "வயிற்றுப்போக்குக்கான சித்த மருத்துவ தீர்வு",
        description: "செரிமான கோளாறுகளை சரிசெய்யும் இயற்கை மருந்து",
        ingredients: [
            { name: "சீரகம்", quantity: "1 தேக்கரண்டி", availability: "available" },
            { name: "வெந்தயம்", quantity: "1/2 தேக்கரண்டி", availability: "available" },
            { name: "கறிவேப்பிலை", quantity: "10-12 இலைகள்", availability: "available" },
            { name: "இஞ்சி", quantity: "1/2 அங்குல துண்டு", availability: "available" },
            { name: "உப்பு", quantity: "சிறிதளவு", availability: "available" }
        ],
        steps: [
            "சீரகம் மற்றும் வெந்தயத்தை லேசாக வறுத்து பொடியாக்கவும்",
            "கறிவேப்பிலையை கழுவி நறுக்கவும்",
            "இஞ்சியை அரைத்து சாறு எடுக்கவும்",
            "1 கப் தண்ணீரில் எல்லா பொருட்களையும் சேர்த்து கொதிக்க வைக்கவும்",
            "10 நிமிடங்கள் கொதித்த பின் வடிகட்டவும்",
            "சிறிதளவு உப்பு சேர்த்து கலக்கவும்",
            "சூடாக இருக்கும் போது மெதுவாக பருகவும்"
        ],
        dosage: "தினம் 2-3 முறை உணவுக்கு பின்",
        duration: "வயிற்றுப்போக்கு நின்றதும் 1 நாள் கூடுதலாக",
        warnings: "நீர்ச்சத்து குறைபாடு ஏற்படாமல் அதிக தண்ணீர் அருந்தவும்"
    },
    cold: {
        title: "சளி & இருமலுக்கான சித்த மருத்துவ தீர்வு",
        description: "மூச்சுக்குழாய் பிரச்சினைகளை நீக்கும் இயற்கை மருந்து",
        ingredients: [
            { name: "மஞ்சள் தூள்", quantity: "1/2 தேக்கரண்டி", availability: "available" },
            { name: "மிளகு தூள்", quantity: "1/4 தேக்கரண்டி", availability: "available" },
            { name: "தேன்", quantity: "1 தேக்கரண்டி", availability: "available" },
            { name: "இஞ்சி சாறு", quantity: "1 தேக்கரண்டி", availability: "available" },
            { name: "வெந்நீர்", quantity: "1 கப்", availability: "available" }
        ],
        steps: [
            "இஞ்சியை அரைத்து சாறு எடுக்கவும்",
            "ஒரு கப்பில் வெந்நீர் ஊற்றவும்",
            "மஞ்சள் தூள் மற்றும் மிளகு தூள் சேர்க்கவும்",
            "இஞ்சி சாறு சேர்த்து நன்றாக கலக்கவும்",
            "சூடு குறைந்ததும் தேன் சேர்க்கவும்",
            "மெதுவாக பருகவும்",
            "இரவு தூங்குவதற்கு முன் அருந்துவது சிறந்தது"
        ],
        dosage: "தினம் 2 முறை காலை மற்றும் இரவு",
        duration: "சளி குணமாகும் வரை",
        warnings: "அதிக சூடாக அருந்த வேண்டாம்"
    },
    acidity: {
        title: "அமிலத்தன்மைக்கான சித்த மருத்துவ தீர்வு",
        description: "வயிற்று அமிலத்தன்மையை சமநிலைப்படுத்தும் இயற்கை மருந்து",
        ingredients: [
            { name: "சோம்பு", quantity: "1 தேக்கரண்டி", availability: "available" },
            { name: "கொத்தமல்லி விதை", quantity: "1 தேக்கரண்டி", availability: "available" },
            { name: "சீரகம்", quantity: "1/2 தேக்கரண்டி", availability: "available" },
            { name: "கறிவேப்பிலை", quantity: "8-10 இலைகள்", availability: "available" },
            { name: "எலுமிச்சை சாறு", quantity: "1/2 தேக்கரண்டி", availability: "available" }
        ],
        steps: [
            "சோம்பு, கொத்தமல்லி விதை, சீரகத்தை லேசாக வறுக்கவும்",
            "வறுத்த பொருட்களை பொடியாக அரைக்கவும்",
            "கறிவேப்பிலையை கழுவி நறுக்கவும்",
            "1 கப் தண்ணீரில் அரைத்த பொடி மற்றும் கறிவேப்பிலை சேர்க்கவும்",
            "5-8 நிமிடங்கள் கொதிக்க வைக்கவும்",
            "வடிகட்டி சூடு குறைந்ததும் எலுமிச்சை சாறு சேர்க்கவும்",
            "உணவுக்கு முன் அருந்தவும்"
        ],
        dosage: "தினம் 2 முறை உணவுக்கு 30 நிமிடங்களுக்கு முன்",
        duration: "அமிலத்தன்மை குறையும் வரை",
        warnings: "அதிக எலுமிச்சை சாறு சேர்க்க வேண்டாம்"
    },
    skin: {
        title: "தோல் பிரச்சினைகளுக்கான சித்த மருத்துவ தீர்வு",
        description: "தோல் நோய்களை குணப்படுத்தும் வெளிப்பூச்சு மருந்து",
        ingredients: [
            { name: "மஞ்சள் தூள்", quantity: "2 தேக்கரண்டி", availability: "available" },
            { name: "வேப்பிலை", quantity: "15-20 இலைகள்", availability: "available" },
            { name: "தேங்காய் எண்ணெய்", quantity: "3 தேக்கரண்டி", availability: "available" },
            { name: "கற்றாழை ஜெல்", quantity: "2 தேக்கரண்டி", availability: "seasonal" },
            { name: "சந்தனம்", quantity: "1 தேக்கரண்டி", availability: "rare" }
        ],
        steps: [
            "வேப்பிலையை கழுவி நன்றாக அரைக்கவும்",
            "மஞ்சள் தூளுடன் வேப்பிலை பேஸ்ட் கலக்கவும்",
            "தேங்காய் எண்ணெய் சேர்த்து நன்றாக கலக்கவும்",
            "கற்றாழை ஜெல் மற்றும் சந்தனம் சேர்க்கவும்",
            "எல்லாவற்றையும் நன்றாக கலந்து பேஸ்ட் ஆக்கவும்",
            "பாதிக்கப்பட்ட இடத்தில் தடவவும்",
            "20-30 நிமிடங்கள் கழித்து குளிர்ந்த நீரில் கழுவவும்"
        ],
        dosage: "தினம் 2 முறை காலை மற்றும் மாலை",
        duration: "தோல் பிரச்சினை குணமாகும் வரை",
        warnings: "முதலில் சிறு பகுதியில் சோதித்துப் பார்க்கவும்"
    }
};

// Enhanced multilingual problem keywords mapping (Tamil, English, Thunglish)
const problemKeywords = {
    fever: [
        // Tamil
        'காய்ச்சல்', 'சூடு', 'வெப்பம்', 'ஜுரம்', 'உடல்சூடு',
        // English
        'fever', 'temperature', 'hot', 'burning', 'high temp', 'body heat',
        // Thunglish (Tamil-English mix)
        'fever வந்துது', 'body சூடு', 'temperature அதிகம்', 'சூடு fever', 'hot feeling'
    ],
    headache: [
        // Tamil
        'தலைவலி', 'தலை', 'வலி', 'மைக்ரேன்', 'தலைக்கனம்',
        // English
        'headache', 'head pain', 'migraine', 'head ache', 'brain pain', 'skull pain',
        // Thunglish
        'head வலி', 'தலை pain', 'headache வந்துது', 'migraine problem', 'head heavy'
    ],
    stomach: [
        // Tamil
        'வயிற்றுப்போக்கு', 'வயிறு', 'செரிமானம்', 'வயிற்றுவலி', 'பேதி', 'வயிற்றுக்கோளாறு',
        // English
        'stomach', 'diarrhea', 'loose motion', 'stomach pain', 'belly pain', 'digestion', 'stomach upset', 'stomach ache',
        // Thunglish
        'stomach வலி', 'வயிறு pain', 'loose motion problem', 'digestion சரியில்லை', 'stomach upset'
    ],
    cold: [
        // Tamil
        'சளி', 'இருமல்', 'மூக்கடைப்பு', 'சளிக்காய்ச்சல்', 'கபம்',
        // English
        'cold', 'cough', 'runny nose', 'blocked nose', 'sneezing', 'congestion', 'flu', 'phlegm',
        // Thunglish
        'cold problem', 'cough வந்துது', 'nose block', 'சளி cold', 'running nose'
    ],
    acidity: [
        // Tamil
        'அமிலத்தன்மை', 'நெஞ்செரிச்சல்', 'வயிற்று எரிச்சல்', 'புளிப்பு', 'நெஞ்சுவலி',
        // English
        'acidity', 'heartburn', 'acid reflux', 'stomach burn', 'chest burn', 'gastric', 'gas problem',
        // Thunglish
        'acidity problem', 'heartburn வந்துது', 'gas trouble', 'stomach burn', 'நெஞ்சு burning'
    ],
    skin: [
        // Tamil
        'தோல்', 'அரிப்பு', 'படை', 'சொறி', 'சிரங்கு', 'தோல்நோய்',
        // English
        'skin', 'itching', 'rash', 'allergy', 'skin problem', 'eczema', 'dermatitis', 'skin irritation',
        // Thunglish
        'skin problem', 'itching வந்துது', 'rash problem', 'தோல் allergy', 'skin irritation'
    ]
};

// DOM Elements
const problemInput = document.getElementById('problemInput');
const searchBtn = document.getElementById('searchBtn');
const resultsSection = document.getElementById('resultsSection');
const remedyTitle = document.getElementById('remedyTitle');
const remedyContent = document.getElementById('remedyContent');
const problemCards = document.querySelectorAll('.problem-card');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
problemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSearch();
    }
});

problemCards.forEach(card => {
    card.addEventListener('click', () => {
        const problem = card.getAttribute('data-problem');
        displayRemedy(problem);
    });
});

// Main search function
function handleSearch() {
    const problem = problemInput.value.trim().toLowerCase();
    
    if (!problem) {
        alert('தயவுசெய்து உங்கள் உடல்நலப் பிரச்சினையை விவரிக்கவும்');
        return;
    }

    showLoading();
    
    // Simulate API delay for better UX
    setTimeout(() => {
        const detectedProblem = detectProblem(problem);
        if (detectedProblem) {
            displayRemedy(detectedProblem);
        } else {
            displayNoSolution();
        }
        hideLoading();
    }, 1500);
}

// Enhanced problem detection with better multilingual support
function detectProblem(input) {
    // Normalize input for better matching
    const normalizedInput = input.toLowerCase().trim();
    
    // Score-based matching for better accuracy
    let bestMatch = null;
    let highestScore = 0;
    
    for (const [problemType, keywords] of Object.entries(problemKeywords)) {
        let score = 0;
        
        for (const keyword of keywords) {
            if (normalizedInput.includes(keyword.toLowerCase())) {
                // Give higher score for exact matches and longer keywords
                score += keyword.length * 2;
                
                // Bonus for exact word matches
                const wordBoundaryRegex = new RegExp(`\\b${keyword.toLowerCase()}\\b`);
                if (wordBoundaryRegex.test(normalizedInput)) {
                    score += 10;
                }
            }
        }
        
        if (score > highestScore) {
            highestScore = score;
            bestMatch = problemType;
        }
    }
    
    // Return match only if confidence is high enough
    return highestScore > 0 ? bestMatch : null;
}

// Display remedy information
function displayRemedy(problemType) {
    const remedy = siddhaMedicineDB[problemType];
    
    if (!remedy) {
        displayNoSolution();
        return;
    }

    remedyTitle.textContent = remedy.title;
    
    const ingredientsHTML = remedy.ingredients.map(ingredient => 
        `<li>${ingredient.name} - ${ingredient.quantity} 
         <span class="availability-indicator ${ingredient.availability}">
            ${getAvailabilityText(ingredient.availability)}
         </span></li>`
    ).join('');

    const stepsHTML = remedy.steps.map(step => `<li>${step}</li>`).join('');

    remedyContent.innerHTML = `
        <div class="remedy-details">
            <div class="remedy-section">
                <h4>📝 விளக்கம்</h4>
                <p>${remedy.description}</p>
            </div>
            
            <div class="remedy-section">
                <h4>🌿 தேவையான பொருட்கள்</h4>
                <ul class="ingredients-list">${ingredientsHTML}</ul>
            </div>
            
            <div class="remedy-section">
                <h4>👩‍🍳 தயாரிக்கும் முறை</h4>
                <ol class="steps-list">${stepsHTML}</ol>
            </div>
            
            <div class="dosage-info">
                <h5>💊 அளவு மற்றும் காலம்</h5>
                <p><strong>அளவு:</strong> ${remedy.dosage}</p>
                <p><strong>காலம்:</strong> ${remedy.duration}</p>
            </div>
            
            <div class="warning-box">
                <h5>⚠️ முக்கியமான குறிப்பு</h5>
                <p>${remedy.warnings}</p>
            </div>
        </div>
    `;

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Display when no solution is found
function displayNoSolution() {
    remedyTitle.textContent = 'தீர்வு கிடைக்கவில்லை';
    remedyContent.innerHTML = `
        <div class="remedy-details">
            <div class="remedy-section">
                <h4>😔 மன்னிக்கவும்</h4>
                <p>உங்கள் பிரச்சினைக்கான சித்த மருத்துவ தீர்வு தற்போது எங்கள் தரவுத்தளத்தில் இல்லை.</p>
                <p>கீழே உள்ள பொதுவான பிரச்சினைகளில் ஏதேனும் ஒன்றைத் தேர்வு செய்யவும் அல்லது வேறு வார்த்தைகளில் உங்கள் பிரச்சினையை விவரிக்கவும்.</p>
            </div>
            
            <div class="warning-box">
                <h5>🏥 மருத்துவ ஆலோசனை</h5>
                <p>கடுமையான அல்லது நீடித்த உடல்நலப் பிரச்சினைகளுக்கு தகுந்த மருத்துவரை அணுகவும்.</p>
            </div>
        </div>
    `;
    
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Get availability text in Tamil
function getAvailabilityText(availability) {
    switch (availability) {
        case 'available': return 'கிடைக்கும்';
        case 'seasonal': return 'பருவகாலம்';
        case 'rare': return 'அரிதாக';
        default: return 'கிடைக்கும்';
    }
}

// Loading functions
function showLoading() {
    searchBtn.innerHTML = '<div class="spinner"></div>தேடுகிறது...';
    searchBtn.disabled = true;
}

function hideLoading() {
    searchBtn.innerHTML = 'தீர்வு தேடுங்கள்';
    searchBtn.disabled = false;
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    console.log('உணவே மருந்து platform loaded successfully!');
    
    // Add multilingual example problems to the input placeholder
    const examples = [
        'காய்ச்சல் மற்றும் உடல்வலி',
        'I have fever and body pain',
        'headache வந்துது',
        'stomach upset problem',
        'சளி cold வந்துது',
        'skin rash problem',
        'acidity மற்றும் gas trouble',
        'தலைவலி மற்றும் மயக்கம்'
    ];
    
    let exampleIndex = 0;
    setInterval(() => {
        if (problemInput.value === '') {
            problemInput.placeholder = `உதாரணம்: ${examples[exampleIndex]}...`;
            exampleIndex = (exampleIndex + 1) % examples.length;
        }
    }, 3000);
});
