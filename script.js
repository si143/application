// Global Variables
let currentUser = null;
let isTeacher = false;
let isRegistering = false;
let gameScore = 0;
let studentsData = [];
let leaderboardData = [];

// Recycling Variables
let currentWasteItem = null;
let recyclingScore = 0;
let itemsSorted = 0;


// Snake Game Variables
let snake, food, direction, snakeGame;

// Puzzle Variables
let puzzleCards = [];
let flippedCards = [];
let puzzleMatches = 0;
let puzzleMoves = 0;

// Memory Game Variables
let memoryCards = [];
let memoryFlipped = [];
let memoryMatches = 0;
let memoryMoves = 0;

// Quiz Variables
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;
let currentQuizType = '';

// Notes Variables
let notes = [];
let currentNoteId = null;

// Module Variables
let currentModule = null;
let moduleQuizQuestions = [];
let currentModuleQuizIndex = 0;
let moduleQuizScore = 0;

// Default Notes
const defaultNotes = [
    {
        title: "🌍 1. Environmental Awareness",
        content: "Environmental awareness is the understanding of how natural systems work and how human actions influence those systems. It involves recognizing the impact of pollution, deforestation, climate change, and waste generation on the planet. Building awareness helps individuals and communities take responsible steps toward protecting the environment.\n\nIn today's world, raising environmental awareness is crucial because rapid urbanization and industrialization have increased environmental degradation. Through educational initiatives, workshops, campaigns, and gamified learning, students can learn about sustainable practices such as energy conservation, waste segregation, and reducing single-use plastics.\n\nImportance:\nEnvironmental awareness forms the foundation for sustainable development. It encourages people to protect biodiversity, conserve resources, and make environmentally responsible decisions in their everyday lives.",
        category: "general"
    },
    {
        title: "🌿 2. Climate Change",
        content: "Climate change refers to long-term changes in the Earth's temperature, rainfall, wind patterns, and other elements of the climate system. It is primarily caused by the increase in greenhouse gases such as carbon dioxide, methane, and nitrous oxide due to activities like burning fossil fuels, industrial emissions, and deforestation.\n\nImpacts of Climate Change:\n\nRising global temperatures leading to heatwaves.\n\nMelting glaciers causing sea-level rise and floods.\n\nIncreased frequency of extreme weather events such as storms and droughts.\n\nChanges in ecosystems, resulting in loss of species and reduced biodiversity.\n\nSolutions:\n\nPromoting renewable energy (solar, wind, hydro).\n\nReducing carbon footprint by using sustainable transport.\n\nAfforestation and reforestation programs.",
        category: "climate"
    },
    {
        title: "🔄 3. Waste Management",
        content: "Waste management is the process of handling waste from its generation to its final disposal. It includes collection, segregation, recycling, composting, and landfill management. Proper waste management ensures that waste materials are reused, recycled, or safely disposed of to minimize environmental pollution.\n\nTypes of Waste:\n\nOrganic waste: Food scraps, garden waste.\n\nRecyclable waste: Paper, metals, glass, and plastics.\n\nNon-recyclable waste: Styrofoam, mixed plastics, and hazardous materials.\n\nTechniques:\n\nReduce: Limit the use of unnecessary products.\n\nReuse: Repurpose items before discarding them.\n\nRecycle: Convert old materials into new, usable ones.\n\nComposting: Decompose organic waste into nutrient-rich soil.\n\nSignificance:\nProper waste management prevents soil and water contamination, reduces pollution, and conserves natural resources. Encouraging students to segregate waste at the source and recycle effectively develops lifelong sustainable habits.\n\nAwareness and policy measures to promote green development.",
        category: "waste"
    },
    {
        title: "🌱 4. Biodiversity and Conservation",
        content: "Biodiversity refers to the variety of all living organisms — plants, animals, fungi, and microorganisms — and their interactions within ecosystems. High biodiversity ensures ecosystem stability, resilience, and productivity.\n\nThreats to Biodiversity:\n\nHabitat destruction due to deforestation and urban expansion.\n\nPollution and overexploitation of natural resources.\n\nIntroduction of invasive species.\n\nClimate change leading to habitat shifts and species extinction.\n\nConservation Approaches:\n\nIn-situ conservation: Protecting species in their natural habitats (national parks, sanctuaries).\n\nEx-situ conservation: Protecting species outside their habitats (zoos, botanical gardens, seed banks).\n\nImportance:\nBiodiversity provides food, medicine, oxygen, and ecosystem services. Its conservation ensures balance and supports human survival.",
        category: "biodiversity"
    },
    {
        title: "💧 5. Water Conservation",
        content: "Water conservation means the careful management of water to prevent wastage and ensure its availability for future generations. Though water covers 71% of Earth, only 1% is usable for human consumption. Increasing population and pollution threaten this limited supply.\n\nMethods of Conservation:\n\nRainwater harvesting: Collecting rainwater for reuse.\n\nDrip irrigation: Reducing water waste in agriculture.\n\nFixing leaks: Preventing unnecessary wastage at home.\n\nWater recycling: Reusing wastewater for non-drinking purposes.\n\nImportance:\nConserving water maintains ecosystem balance, prevents droughts, and supports sustainable agriculture and human survival.",
        category: "general"
    },
    {
        title: "☀️ 6. Renewable Energy",
        content: "Renewable energy is derived from sources that naturally replenish themselves, such as sunlight, wind, rain, tides, and geothermal heat. Unlike fossil fuels, renewable energy is clean, sustainable, and reduces carbon emissions.\n\nTypes of Renewable Energy:\n\nSolar Energy: Uses sunlight to generate electricity.\n\nWind Energy: Converts kinetic wind energy into electrical energy.\n\nHydropower: Utilizes flowing water to produce electricity.\n\nBiomass and Geothermal: Use organic material and Earth's heat.\n\nBenefits:\n\nReduces dependency on fossil fuels.\n\nMinimizes greenhouse gas emissions.\n\nCreates green jobs and supports energy security.\n\nConclusion:\nTransitioning to renewable energy is a key step in achieving a sustainable, low-carbon future.",
        category: "energy"
    },
    {
        title: "🏡 7. Sustainable Living",
        content: "Sustainable living involves making daily choices that reduce negative impacts on the environment. It focuses on balancing economic, social, and environmental needs to ensure that natural resources are available for future generations.\n\nPrinciples:\n\nReduce waste and energy consumption.\n\nUse renewable energy and eco-friendly products.\n\nSupport local, organic, and fair-trade products.\n\nPromote green transport — walking, cycling, or public transit.\n\nGoal:\nThe ultimate aim is to live harmoniously with nature, ensuring both human development and ecological preservation.",
        category: "general"
    },
    {
        title: "🌾 8. Agriculture and Environment",
        content: "Agriculture is deeply linked to the environment as it depends on natural resources like soil, water, and sunlight. Unsustainable farming practices can lead to soil degradation, deforestation, and water pollution.\n\nSustainable Agricultural Practices:\n\nOrganic farming: Avoiding synthetic fertilizers and pesticides.\n\nCrop rotation: Maintaining soil fertility.\n\nIntegrated pest management: Using natural pest control methods.\n\nAgroforestry: Combining trees and crops for ecological balance.\n\nImportance:\nSustainable agriculture ensures food security while protecting the environment and biodiversity.",
        category: "general"
    },
    {
        title: "🌬️ 9. Air Pollution and Control",
        content: "Air pollution occurs when harmful gases, dust, and smoke enter the atmosphere. Common pollutants include carbon monoxide, nitrogen oxides, sulfur dioxide, and particulate matter.\n\nSources:\n\nVehicle emissions.\n\nIndustrial activities.\n\nBurning of fossil fuels and waste.\n\nControl Measures:\n\nPromoting public transport and electric vehicles.\n\nPlanting trees to absorb pollutants.\n\nUsing clean technologies and emission filters.\n\nHealth Impact:\nAir pollution leads to respiratory issues, heart diseases, and global warming. Clean air is essential for maintaining life and ecosystem stability.",
        category: "general"
    },
    {
        title: "🌊 10. Ocean and Marine Conservation",
        content: "Oceans cover over 70% of Earth and are home to a vast range of biodiversity. They regulate climate, provide oxygen, and are a major source of food. However, marine ecosystems are under threat from pollution, overfishing, and coral bleaching.\n\nProtection Strategies:\n\nReducing plastic waste entering oceans.\n\nSupporting sustainable fishing practices.\n\nEstablishing marine protected areas.\n\nReducing oil spills and chemical dumping.\n\nHealthy oceans sustain life, regulate the climate, and support coastal economies.",
        category: "general"
    },
    {
        title: "♻️ 11. Recycling and Upcycling",
        content: "Recycling means converting waste into reusable materials, while upcycling gives waste items a new and creative purpose without breaking them down.\n\nExamples:\n\nRecycling: Turning plastic bottles into fiber.\n\nUpcycling: Making planters from old cans.\n\nBenefits:\n\nReduces landfill waste.\n\nSaves natural resources and energy.\n\nEncourages creativity and sustainability.\n\nIn a gamified education system, students can learn recycling through activities like the 'Recycling Sort Game.'",
        category: "waste"
    },
    {
        title: "🌳 12. Deforestation and Reforestation",
        content: "Deforestation is the removal of forests for human use — agriculture, logging, or construction — leading to habitat loss and carbon emissions.\nReforestation, on the other hand, involves planting trees to restore ecosystems.\n\nEffects of Deforestation:\n\nIncreased global warming.\n\nSoil erosion and loss of biodiversity.\n\nDisturbed rainfall patterns.\n\nImportance of Reforestation:\nTrees act as natural carbon sinks, reduce air pollution, and provide habitat to wildlife. Large-scale plantation drives help fight climate change and desertification.",
        category: "biodiversity"
    },
    {
        title: "⚡ 13. Energy Conservation",
        content: "Energy conservation refers to using energy efficiently to reduce consumption and environmental impact. It helps in saving resources and cutting greenhouse gas emissions.\n\nWays to Conserve Energy:\n\nUse LED lights and energy-efficient appliances.\n\nSwitch off devices when not in use.\n\nImprove home insulation and promote solar energy use.\n\nOutcome:\nEnergy conservation reduces fossil fuel dependency, lowers costs, and promotes sustainability.",
        category: "energy"
    },
    {
        title: "🧠 14. Environmental Education",
        content: "Environmental education aims to teach individuals how to live sustainably by understanding the environment and taking responsible actions.\nThrough Gamified Environmental Platforms, students learn via interactive games like quizzes, puzzles, and eco-themed challenges.\n\nObjectives:\n\nRaise awareness about global environmental issues.\n\nBuild problem-solving and critical-thinking skills.\n\nEncourage participation in eco-friendly activities.\n\nImpact:\nGamified education fosters curiosity, creativity, and collaboration among students, making them responsible global citizens who care for the Earth.",
        category: "general"
    }
];

// Module Data
const modulesData = [
    {
        title: 'Climate Change Explained',
        description: 'An interactive guide to understanding climate change, its causes, and impacts.',
        type: 'Article',
        icon: '🌡️',
        category: 'Climate & Energy',
        theory: `Climate change refers to long-term shifts in temperature and weather patterns.

It is mainly caused by human activities like burning fossil fuels.

Greenhouse gases (CO₂, methane, nitrous oxide) trap heat in the atmosphere.

This leads to global warming (rise in Earth's average temperature).

Melting glaciers and polar ice caps increase sea levels.

Climate change increases the frequency of heatwaves, storms, and droughts.

It affects crop production and global food security.

Ocean temperatures rise, harming marine ecosystems.

Deforestation is a major driver of climate change.

Air pollution from industries and vehicles increases greenhouse gas levels.

Coral bleaching occurs due to warmer oceans.

Biodiversity loss happens as species struggle to adapt.

Climate change impacts human health (heat stress, diseases).

Renewable energy helps reduce emissions.

Individual actions like reducing waste and saving energy help slow climate change.`,
        quiz: [
            { q: 'Which gas is mainly responsible for global warming?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'], correct: 1 },
            { q: 'Melting of glaciers is a result of –', options: ['Global cooling', 'Global warming', 'Acid rain', 'Volcanic eruptions'], correct: 1 },
            { q: 'Which human activity increases greenhouse gases?', options: ['Planting trees', 'Fossil fuel burning', 'Cycling', 'Reusing items'], correct: 1 },
            { q: 'Climate change causes –', options: ['Stable weather', 'More extreme weather events', 'Less rainfall only', 'More snowfall only'], correct: 1 },
            { q: 'Which solution reduces climate change?', options: ['Deforestation', 'Renewable energy', 'Burning waste', 'Excess packaging'], correct: 1 }
        ]
    },
    {
        title: 'Ocean Conservation Documentary',
        description: 'Watch this powerful documentary about marine life and ocean protection efforts.',
        type: 'Video',
        icon: '🌊',
        category: 'Biodiversity',
        theory: `Oceans cover more than 70% of Earth's surface.

They host millions of marine species.

Oceans help regulate Earth's temperature.

Plastic pollution is one of the biggest threats to marine life.

Overfishing reduces fish populations drastically.

Coral reefs are biodiversity hotspots.

Coral bleaching occurs due to rising sea temperatures.

Oil spills harm sea birds, fish, and marine ecosystems.

Marine animals often mistake plastic for food.

Mangroves protect coastlines and marine life.

Climate change increases ocean acidity (ocean acidification).

Reduced oxygen levels harm sea creatures.

Marine protected areas help conserve biodiversity.

Reducing plastic use protects marine animals.

Educating people about oceans improves conservation efforts.`,
        quiz: [
            { q: 'Oceans cover about what percentage of Earth\'s surface?', options: ['40%', '60%', '70%', '90%'], correct: 2 },
            { q: 'Coral bleaching happens mainly because of –', options: ['Cold water', 'Warm water', 'Rainwater', 'Freshwater flow'], correct: 1 },
            { q: 'Which is a major threat to marine life?', options: ['Plastic pollution', 'Clean water', 'Sea breeze', 'Coral growth'], correct: 0 },
            { q: 'Overfishing leads to –', options: ['More fish', 'Ecosystem imbalance', 'Better biodiversity', 'Cleaner oceans'], correct: 1 },
            { q: 'Oil spills affect –', options: ['Soil ecosystems', 'Marine ecosystems', 'Forest animals', 'None'], correct: 1 }
        ]
    },
    {
        title: 'Recycling Guide',
        description: 'Complete guide to proper waste segregation and recycling practices.',
        type: 'Guide',
        icon: '♻️',
        category: 'Waste & Recycling',
        theory: `Recycling is the process of converting waste into reusable materials.

It reduces pollution and saves natural resources.

Waste must be segregated into dry and wet waste.

Dry waste includes plastic, paper, metal, and glass.

Wet waste includes food scraps and kitchen waste.

Hazardous waste includes batteries, chemicals, and medical waste.

Paper recycling reduces the cutting of trees.

Plastic recycling reduces landfill waste.

Metal recycling saves energy and resources.

Glass can be recycled multiple times without losing quality.

Composting is a form of recycling organic waste.

Proper segregation makes recycling more efficient.

E-waste needs special handling to avoid toxic pollution.

Recycling reduces greenhouse gas emissions.

Public awareness is key to improving recycling rates.`,
        quiz: [
            { q: 'Which of the following is recyclable?', options: ['Glass', 'Food waste', 'Used tissues', 'Oil'], correct: 0 },
            { q: 'Wet waste includes –', options: ['Plastic', 'Kitchen waste', 'Metal', 'Paper'], correct: 1 },
            { q: 'Hazardous waste includes –', options: ['Batteries', 'Leaves', 'Torn paper', 'Plastic bottles'], correct: 0 },
            { q: 'Which material can be recycled endlessly?', options: ['Plastic', 'Glass', 'Wood', 'Rubber'], correct: 1 },
            { q: 'Recycling helps in reducing –', options: ['Trees', 'Landfills', 'Soil fertility', 'Water bodies'], correct: 1 }
        ]
    },
    {
        title: 'Sustainable Living Tips',
        description: 'Practical tips for reducing your carbon footprint in daily life.',
        type: 'Article',
        icon: '🏠',
        category: 'Sustainable Living',
        theory: `Sustainable living means reducing environmental impact.

It includes saving energy, water, and natural resources.

Using reusable items reduces waste.

Avoiding single-use plastics protects the environment.

Saving electricity reduces carbon emissions.

Using public transport reduces pollution.

Solar energy is a clean, renewable energy source.

Composting reduces kitchen waste.

Buying eco-friendly products reduces chemical pollution.

Planting trees helps improve air quality.

Waste segregation supports recycling.

Water-saving practices help preserve freshwater.

Eco-friendly habits improve personal health.

Reducing consumption lowers carbon footprint.

Sustainable living ensures a healthier future planet.`,
        quiz: [
            { q: 'Sustainable living mainly aims to reduce –', options: ['Carbon footprint', 'Clean air', 'Rainfall', 'Natural plants'], correct: 0 },
            { q: 'Which is a sustainable habit?', options: ['Using plastic bags', 'Reusing bottles', 'Burning waste', 'Wasting water'], correct: 1 },
            { q: 'Solar energy is –', options: ['Non-renewable', 'Renewable', 'Limited', 'Harmful'], correct: 1 },
            { q: 'Composting is used for –', options: ['Plastic waste', 'Wet waste', 'E-waste', 'Metal waste'], correct: 1 },
            { q: 'Using public transport helps reduce –', options: ['CO₂ emissions', 'Trees', 'Soil nutrients', 'Marine life'], correct: 0 }
        ]
    },
    {
        title: 'Biodiversity Hotspots',
        description: 'Explore the most biodiverse regions on Earth and why they matter.',
        type: 'Interactive Map',
        icon: '🗺️',
        category: 'Biodiversity',
        theory: `A biodiversity hotspot is a region rich in species but threatened by human activities.

Hotspots contain many endemic species (found nowhere else).

They cover only a small part of Earth but hold high biodiversity.

Hotspots face threats like deforestation, climate change, and pollution.

Conservation of hotspots protects thousands of species at once.

Examples include the Western Ghats, Himalayas, and Amazon rainforest.

Habitat destruction is the biggest cause of biodiversity loss.

Species in hotspots are highly sensitive to environmental changes.

Many hotspots are located in tropical regions.

Protecting hotspots helps maintain ecological balance.

Human activities like mining and urbanization affect hotspots.

Wildlife corridors help connect fragmented habitats.

Hotspots store large amounts of carbon in forests.

Loss of biodiversity affects ecosystem services like pollination.

Governments and NGOs work together to conserve these areas.`,
        quiz: [
            { q: 'A biodiversity hotspot is a region with –', options: ['Low biodiversity', 'High biodiversity under threat', 'No species', 'Only marine life'], correct: 1 },
            { q: 'Endemic species are –', options: ['Found worldwide', 'Found only in a specific region', 'Farm animals', 'Newly discovered plants'], correct: 1 },
            { q: 'Which is a major threat to hotspots?', options: ['Reading books', 'Deforestation', 'Tourism', 'Fishing only'], correct: 1 },
            { q: 'Western Ghats is an example of a –', options: ['Desert', 'Biodiversity hotspot', 'Lake', 'Mountain peak'], correct: 1 },
            { q: 'Biodiversity loss affects –', options: ['Ecosystem balance', 'Vehicle speed', 'Internet', 'Solar energy'], correct: 0 }
        ]
    },
    {
        title: 'Renewable Energy Calculator',
        description: 'Calculate your potential savings with solar panels and other renewable sources.',
        type: 'Tool',
        icon: '☀️',
        category: 'Climate & Energy',
        theory: `A renewable energy calculator estimates energy savings from solar, wind, or other renewable sources.

It helps users understand how much electricity renewable energy can generate.

It shows cost savings compared to traditional electricity use.

Solar panels convert sunlight into electricity using photovoltaic cells.

Renewable energy reduces carbon footprint.

Calculators estimate monthly and yearly energy output.

They consider factors like sunlight hours, panel size, and efficiency.

Renewable energy lowers electricity bills.

It reduces dependence on fossil fuels.

Calculators help in planning installation of solar systems.

Government subsidies can reduce installation costs.

Renewable energy is eco-friendly and sustainable.

Wind and solar are the most widely used renewable sources.

Calculators show break-even time for investments.

They promote awareness about clean energy benefits.`,
        quiz: [
            { q: 'A renewable energy calculator is used to estimate –', options: ['Water usage', 'Energy savings', 'Internet speed', 'Vehicle fuel'], correct: 1 },
            { q: 'Solar panels convert –', options: ['Water to energy', 'Sunlight to electricity', 'Soil to nutrients', 'Gas to heat'], correct: 1 },
            { q: 'Renewable energy helps reduce –', options: ['CO₂ emissions', 'Sunshine', 'Food waste', 'Soil erosion'], correct: 0 },
            { q: 'Which factor affects solar energy output?', options: ['Shoe size', 'Sunlight hours', 'Music volume', 'Screen brightness'], correct: 1 },
            { q: 'Renewable energy mainly promotes –', options: ['Air pollution', 'Sustainability', 'Deforestation', 'Soil pollution'], correct: 1 }
        ]
    },
    {
        title: 'Water Conservation Methods',
        description: 'Learn effective techniques to save water at home and in your community.',
        type: 'Guide',
        icon: '💧',
        category: 'Water & Conservation',
        theory: `Water conservation means using water efficiently and avoiding waste.

Freshwater is limited and must be conserved.

Fixing leaks saves large amounts of water.

Rainwater harvesting collects and stores rain for later use.

Using low-flow taps reduces water wastage.

Turning off the tap while brushing saves water.

Drip irrigation helps farmers use water efficiently.

Reusing water for gardening conserves freshwater.

Industries can recycle wastewater.

Planting native plants reduces water use.

Overuse of groundwater leads to water scarcity.

Community awareness helps improve conservation.

Water-efficient appliances reduce daily usage.

Avoiding pollution keeps water sources clean.

Conserving water helps protect ecosystems.`,
        quiz: [
            { q: 'Water conservation means –', options: ['Wasting water', 'Using water efficiently', 'Polluting water', 'Storing only seawater'], correct: 1 },
            { q: 'Rainwater harvesting is used to –', options: ['Create electricity', 'Store rainwater', 'Generate wind', 'Clean beaches'], correct: 1 },
            { q: 'A method used by farmers to save water is –', options: ['Pouring water randomly', 'Drip irrigation', 'Burning fields', 'Overwatering'], correct: 1 },
            { q: 'Turning off the tap while brushing helps –', options: ['Increase bills', 'Save water', 'Waste time', 'Block pipes'], correct: 1 },
            { q: 'Water pollution affects –', options: ['Ecosystems', 'Space', 'Volcanoes', 'Airplanes'], correct: 0 }
        ]
    },
    {
        title: 'Environmental News Feed',
        description: 'Stay updated with the latest environmental news and developments.',
        type: 'News',
        icon: '📰',
        category: 'General',
        theory: `An environmental news feed provides updates on environmental issues.

It covers climate change, pollution, wildlife, and sustainability.

News helps people stay aware of global environmental conditions.

It spreads awareness about conservation efforts and policies.

Environmental disasters like storms or wildfires are reported.

News includes updates on renewable energy developments.

It highlights government actions on environmental protection.

Wildlife protection success stories are often featured.

New scientific discoveries about the environment are shared.

News helps communities learn about eco-friendly habits.

It encourages public participation in environmental programs.

Awareness helps reduce pollution and promote climate action.

It reports on global biodiversity trends.

Environmental education benefits students and researchers.

News feeds inspire communities to take action for the planet.`,
        quiz: [
            { q: 'An environmental news feed provides –', options: ['Sports updates', 'Environmental updates', 'Cooking lessons', 'Fashion shows'], correct: 1 },
            { q: 'Environmental news increases –', options: ['Ignorance', 'Awareness', 'Air pollution', 'Soil erosion'], correct: 1 },
            { q: 'A common topic in environmental news is –', options: ['Climate change', 'Football scores', 'Movie reviews', 'Cooking tips'], correct: 0 },
            { q: 'News about wildlife protection helps –', options: ['Decrease awareness', 'Increase conservation efforts', 'Reduce forests', 'Increase waste'], correct: 1 },
            { q: 'Environmental news encourages people to –', options: ['Waste water', 'Reduce pollution', 'Cut more trees', 'Use more plastic'], correct: 1 }
        ]
    }
];

// Show Login Screen
function showLogin() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('authScreen').style.display = 'flex';
}

// Show Teacher Login
function showTeacherLogin() {
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('registerScreen').style.display = 'none';
    document.getElementById('teacherLoginScreen').style.display = 'flex';
    document.getElementById('teacherRegisterScreen').style.display = 'none';
}

// Show Teacher Register
function showTeacherRegister() {
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('registerScreen').style.display = 'none';
    document.getElementById('teacherLoginScreen').style.display = 'none';
    document.getElementById('teacherRegisterScreen').style.display = 'flex';
}

// Show Student Login
function showStudentLogin() {
    document.getElementById('teacherLoginScreen').style.display = 'none';
    document.getElementById('teacherRegisterScreen').style.display = 'none';
    document.getElementById('authScreen').style.display = 'flex';
}

// Toggle Auth Mode
function toggleAuthMode() {
    const loginScreen = document.getElementById('authScreen');
    const registerScreen = document.getElementById('registerScreen');

    if (loginScreen.style.display === 'flex') {
        loginScreen.style.display = 'none';
        registerScreen.style.display = 'flex';
    } else {
        registerScreen.style.display = 'none';
        loginScreen.style.display = 'flex';
    }
}

// Toggle Teacher Auth Mode
function toggleTeacherAuthMode() {
    const loginScreen = document.getElementById('teacherLoginScreen');
    const registerScreen = document.getElementById('teacherRegisterScreen');

    if (loginScreen.style.display === 'flex') {
        loginScreen.style.display = 'none';
        registerScreen.style.display = 'flex';
    } else {
        registerScreen.style.display = 'none';
        loginScreen.style.display = 'flex';
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Accept any username and password
    if (username && password) {
        const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
        let user = users.find(u => u.username === username);

        if (!user) {
            // Create new user if not exists
            user = {
                id: Date.now(),
                name: username,
                username: username,
                language: 'English',
                grade: '1',
                password: password,
                state: 'Delhi',
                points: 0,
                gamesPlayed: 0,
                challengesCompleted: 0,
                joinedDate: new Date().toISOString(),
                lastActivity: new Date().toISOString(),
                activityHistory: []
            };
            users.push(user);
            localStorage.setItem('ecoSparkleUsers', JSON.stringify(users));
        }

        // Update last activity
        user.lastActivity = new Date().toISOString();
        if (!user.activityHistory) user.activityHistory = [];
        user.activityHistory.push({
            type: 'login',
            timestamp: new Date().toISOString(),
            description: 'Logged into the system'
        });

        const allUsers = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
        const userIndex = allUsers.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            allUsers[userIndex] = user;
            localStorage.setItem('ecoSparkleUsers', JSON.stringify(allUsers));
        }

        currentUser = user;
        isTeacher = false;
        document.getElementById('authScreen').style.display = 'none';
        showMainDashboard();
    }
}

// Handle Teacher Login
function handleTeacherLogin(e) {
    e.preventDefault();
    const teacherName = document.getElementById('teacherName').value;
    const password = document.getElementById('teacherPassword').value;

    // Accept any teacher name and password
    if (teacherName && password) {
        const teachers = JSON.parse(localStorage.getItem('ecoSparkleTeachers') || '[]');
        let teacher = teachers.find(t => t.teacherName === teacherName);

        if (!teacher) {
            // Create new teacher if not exists
            teacher = {
                id: Date.now(),
                fullName: teacherName,
                teacherName: teacherName,
                school: 'Default School',
                subject: 'Environmental Science',
                password: password,
                joinedDate: new Date().toISOString()
            };
            teachers.push(teacher);
            localStorage.setItem('ecoSparkleTeachers', JSON.stringify(teachers));
        }

        isTeacher = true;
        currentUser = {
            id: teacher.id,
            name: teacher.fullName,
            username: teacher.teacherName,
            role: 'teacher',
            school: teacher.school,
            subject: teacher.subject
        };
        document.getElementById('teacherLoginScreen').style.display = 'none';
        showTeacherDashboard();
    }
}

// Handle Register
function handleRegister(e) {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value;
    const dateOfBirth = document.getElementById('dateOfBirth').value;
    const schoolName = document.getElementById('schoolName').value;
    const language = document.getElementById('language').value;
    const grade = document.getElementById('grade').value;
    const password = document.getElementById('regPassword').value;
    const state = document.getElementById('state').value;

    if (fullName && dateOfBirth && schoolName && language && grade && password && state) {
        // Create new user
        const newUser = {
            id: Date.now(),
            name: fullName,
            dateOfBirth: dateOfBirth,
            schoolName: schoolName,
            language: language,
            grade: grade,
            password: password,
            state: state,
            points: 0,
            gamesPlayed: 0,
            challengesCompleted: 0,
            joinedDate: new Date().toISOString()
        };

        const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
        users.push(newUser);
        localStorage.setItem('ecoSparkleUsers', JSON.stringify(users));

        currentUser = newUser;
        document.getElementById('registerScreen').style.display = 'none';
        showMainDashboard();
    }
}

// Handle Teacher Register
function handleTeacherRegister(e) {
    e.preventDefault();
    const fullName = document.getElementById('teacherFullName').value;
    const dateOfBirth = document.getElementById('teacherDateOfBirth').value;
    const teacherName = document.getElementById('teacherRegName').value;
    const school = document.getElementById('teacherSchool').value;
    const subject = document.getElementById('teacherSubject').value;
    const password = document.getElementById('teacherRegPassword').value;

    if (fullName && dateOfBirth && teacherName && school && subject && password) {
        // Check if teacher name already exists
        const teachers = JSON.parse(localStorage.getItem('ecoSparkleTeachers') || '[]');
        const existingTeacher = teachers.find(t => t.teacherName === teacherName);

        if (existingTeacher) {
            alert('Teacher name already exists. Please choose a different teacher name.');
            return;
        }

        // Create new teacher
        const newTeacher = {
            id: Date.now(),
            fullName: fullName,
            dateOfBirth: dateOfBirth,
            teacherName: teacherName,
            school: school,
            subject: subject,
            password: password,
            joinedDate: new Date().toISOString()
        };

        teachers.push(newTeacher);
        localStorage.setItem('ecoSparkleTeachers', JSON.stringify(teachers));

        isTeacher = true;
        currentUser = {
            id: newTeacher.id,
            name: newTeacher.fullName,
            username: newTeacher.teacherName,
            role: 'teacher',
            school: newTeacher.school,
            subject: newTeacher.subject
        };
        document.getElementById('teacherRegisterScreen').style.display = 'none';
        showTeacherDashboard();
    }
}

// Show Main Dashboard
function showMainDashboard() {
    document.getElementById('mainScreen').style.display = 'block';
    document.getElementById('teacherScreen').style.display = 'none';
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userPoints').textContent = currentUser.points;
    updateProfile();
    loadChallenges();
    generateLeaderboardData();
    displayLeaderboard();
    loadNotes();
    loadModules();
}

// Show Teacher Dashboard
function showTeacherDashboard() {
    document.getElementById('mainScreen').style.display = 'none';
    document.getElementById('teacherScreen').style.display = 'block';
    document.getElementById('teacherHeaderName').textContent = currentUser.name;

    loadStudentProgressData();
    displayProgressAlerts();
}

// Show Section
function showSection(sectionName) {
    if (isTeacher) return; // Don't allow section switching for teachers

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(sectionName + 'Section').classList.add('active');
    event.target.classList.add('active');
}

// Show Teacher Section
function showTeacherSection(sectionName) {
    document.querySelectorAll('.teacher-nav .nav-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    // Hide all teacher sections
    document.getElementById('teacherDashboard').style.display = 'none';
    document.getElementById('teacherOverviewSection').style.display = 'none';
    document.getElementById('teacherReportsSection').style.display = 'none';
    document.getElementById('teacherProfileSection').style.display = 'none';

    // Show selected section
    if (sectionName === 'progress') {
        document.getElementById('teacherDashboard').style.display = 'block';
    } else if (sectionName === 'overview') {
        document.getElementById('teacherOverviewSection').style.display = 'block';
        updateTeacherOverview();
    } else if (sectionName === 'reports') {
        document.getElementById('teacherReportsSection').style.display = 'block';
        generateReport();
    } else if (sectionName === 'profile') {
        document.getElementById('teacherProfileSection').style.display = 'block';
        updateTeacherProfile();
    }
}

// Update Profile
function updateProfile() {
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileDateOfBirth').textContent = currentUser.dateOfBirth ? new Date(currentUser.dateOfBirth).toLocaleDateString() : 'Not provided';
    document.getElementById('profileSchoolName').textContent = currentUser.schoolName || 'Not provided';
    document.getElementById('profileLanguage').textContent = currentUser.language;
    document.getElementById('profileGrade').textContent = 'Grade ' + currentUser.grade;
    document.getElementById('profileState').textContent = currentUser.state;
    document.getElementById('profilePoints').textContent = currentUser.points;
    document.getElementById('profileGames').textContent = currentUser.gamesPlayed;
    document.getElementById('profileChallenges').textContent = currentUser.challengesCompleted;
}

// Update Teacher Profile
function updateTeacherProfile() {
    // Get full teacher data from localStorage
    const teachers = JSON.parse(localStorage.getItem('ecoSparkleTeachers') || '[]');
    const teacher = teachers.find(t => t.id === currentUser.id);

    if (teacher) {
        const profileHtml = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 15px; color: white; margin-bottom: 30px;">
                <h3 style="font-size: 1.8em; margin-bottom: 10px;">${teacher.fullName}</h3>
                <div style="font-size: 1.2em;">👨‍🏫 Teacher</div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px;">
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    <strong>Full Name:</strong>
                    <p style="margin-top: 5px;">${teacher.fullName}</p>
                </div>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    <strong>Teacher Name:</strong>
                    <p style="margin-top: 5px;">${teacher.teacherName}</p>
                </div>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    <strong>School/Organization:</strong>
                    <p style="margin-top: 5px;">${teacher.school}</p>
                </div>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    <strong>Subject:</strong>
                    <p style="margin-top: 5px;">${teacher.subject}</p>
                </div>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    <strong>Date of Birth:</strong>
                    <p style="margin-top: 5px;">${teacher.dateOfBirth ? new Date(teacher.dateOfBirth).toLocaleDateString() : 'Not provided'}</p>
                </div>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    <strong>Member Since:</strong>
                    <p style="margin-top: 5px;">${teacher.joinedDate ? new Date(teacher.joinedDate).toLocaleDateString() : 'Not provided'}</p>
                </div>
            </div>
        `;
        document.getElementById('teacherProfileContent').innerHTML = profileHtml;
    }
}

// Update Teacher Overview
function updateTeacherOverview() {
    // Calculate statistics from student data
    const totalStudents = studentsData.length;
    const totalPoints = studentsData.reduce((sum, student) => sum + student.points, 0);
    const averagePoints = totalStudents > 0 ? Math.round(totalPoints / totalStudents) : 0;
    const totalGames = studentsData.reduce((sum, student) => sum + student.gamesPlayed, 0);
    const totalChallenges = studentsData.reduce((sum, student) => sum + student.challengesCompleted, 0);

    const overviewHtml = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px; color: white;">
                <div style="font-size: 2em; margin-bottom: 10px;">👥</div>
                <div style="font-size: 1.5em; font-weight: bold;">${totalStudents}</div>
                <div>Total Students</div>
            </div>
            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 20px; border-radius: 10px; color: white;">
                <div style="font-size: 2em; margin-bottom: 10px;">⭐</div>
                <div style="font-size: 1.5em; font-weight: bold;">${averagePoints}</div>
                <div>Average Points</div>
            </div>
            <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 20px; border-radius: 10px; color: white;">
                <div style="font-size: 2em; margin-bottom: 10px;">🎮</div>
                <div style="font-size: 1.5em; font-weight: bold;">${totalGames}</div>
                <div>Total Games Completed</div>
            </div>
            <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); padding: 20px; border-radius: 10px; color: white;">
                <div style="font-size: 2em; margin-bottom: 10px;">🌍</div>
                <div style="font-size: 1.5em; font-weight: bold;">${totalChallenges}</div>
                <div>Total Challenges Completed</div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <h3 style="color: #667eea; margin-bottom: 15px;">🏆 Top Performing Students</h3>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
    `;

    // Top performing students
    const topStudents = [...studentsData]
        .sort((a, b) => b.points - a.points)
        .slice(0, 5);

    const topStudentsHtml = topStudents.map((student, index) => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: ${index === 0 ? '#fff3cd' : '#f8f9fa'}; border-radius: 8px; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-weight: bold; color: #667eea;">#${index + 1}</span>
                <div>
                    <div style="font-weight: bold;">${student.name}</div>
                    <div style="font-size: 0.8em; color: #666;">Grade ${student.grade}</div>
                </div>
            </div>
            <div style="font-weight: bold; color: #10b981;">${student.points} pts</div>
        </div>
    `).join('');

    const gradeDistributionHtml = `
                </div>
            </div>

            <div>
                <h3 style="color: #667eea; margin-bottom: 15px;">📊 Grade Distribution</h3>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
    `;

    // Grade distribution
    const gradeCounts = {};
    studentsData.forEach(student => {
        const grade = student.grade;
        gradeCounts[grade] = (gradeCounts[grade] || 0) + 1;
    });

    const gradeDistHtml = Object.entries(gradeCounts)
        .sort(([a], [b]) => parseInt(a) - parseInt(b))
        .map(([grade, count]) => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid #e5e7eb;">
                <span>Grade ${grade}</span>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 100px; height: 8px; background: #e5e7eb; border-radius: 4px;">
                        <div style="width: ${totalStudents > 0 ? (count / totalStudents * 100) : 0}%; height: 100%; background: #667eea; border-radius: 4px;"></div>
                    </div>
                    <span style="font-weight: bold; min-width: 30px; text-align: right;">${count}</span>
                </div>
            </div>
        `).join('');

    const activitiesHtml = `
                </div>
            </div>
        </div>

        <div style="margin-top: 30px;">
            <h3 style="color: #667eea; margin-bottom: 15px;">📅 Recent Student Activities</h3>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px; max-height: 300px; overflow-y: auto;">
    `;

    // Recent activities
    const allActivities = [];
    studentsData.forEach(student => {
        if (student.activityHistory) {
            student.activityHistory.forEach(activity => {
                allActivities.push({
                    ...activity,
                    studentName: student.name,
                    studentId: student.id
                });
            });
        }
    });

    // Sort by timestamp descending and take recent 10
    const recentActivities = allActivities
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 10);

    const recentActivitiesHtml = recentActivities.length > 0 ? recentActivities.map(activity => `
        <div style="display: flex; align-items: center; padding: 10px; border-bottom: 1px solid #e5e7eb;">
            <div style="width: 12px; height: 12px; background: #10b981; border-radius: 50%; margin-right: 15px; flex-shrink: 0;"></div>
            <div style="flex: 1;">
                <div style="font-weight: bold; font-size: 0.9em;">${activity.studentName}</div>
                <div style="font-size: 0.8em; color: #666;">${activity.description}</div>
                <div style="font-size: 0.7em; color: #999;">${new Date(activity.timestamp).toLocaleString()}</div>
            </div>
        </div>
    `).join('') : '<div style="text-align: center; color: #666; padding: 20px;">No recent activities</div>';

    const finalHtml = overviewHtml + topStudentsHtml + gradeDistributionHtml + gradeDistHtml + activitiesHtml + recentActivitiesHtml + `
            </div>
        </div>
    `;

    document.getElementById('teacherOverviewContent').innerHTML = finalHtml;
}

// Load Challenges
function loadChallenges() {
    const challenges = [
        {
            title: 'Plant a Tree',
            description: 'Plant a tree in your school or home garden and take care of it for a month.',
            points: 50,
            difficulty: 'medium',
            category: 'Biodiversity',
            explanation: 'Trees absorb CO2, provide oxygen, and support biodiversity. One tree can absorb up to 48 pounds of CO2 per year.'
        },
        {
            title: 'Zero Plastic Week',
            description: 'Go one week without using single-use plastics. Use reusable alternatives.',
            points: 30,
            difficulty: 'easy',
            category: 'Waste & Recycling',
            explanation: 'Reduces plastic pollution that harms marine life. Plastic takes 450+ years to decompose.'
        },
        {
            title: 'Water Conservation',
            description: 'Reduce your household water usage by 20% for two weeks.',
            points: 40,
            difficulty: 'medium',
            category: 'Water & Conservation',
            explanation: 'Conserves freshwater resources. Only 2.5% of Earth\'s water is freshwater.'
        },
        {
            title: 'Clean Local Area',
            description: 'Organize a group to clean up litter in your neighborhood or park.',
            points: 35,
            difficulty: 'medium',
            category: 'Pollution',
            explanation: 'Removes harmful waste from the environment and educates others about pollution.'
        },
        {
            title: 'Energy Audit',
            description: 'Conduct an energy audit of your home and implement 3 energy-saving changes.',
            points: 45,
            difficulty: 'hard',
            category: 'Climate & Energy',
            explanation: 'Reduces carbon emissions and energy waste. Homes account for 20% of global energy use.'
        },
        {
            title: 'Compost at Home',
            description: 'Start composting kitchen waste and use it in your garden.',
            points: 25,
            difficulty: 'easy',
            category: 'Waste & Recycling',
            explanation: 'Creates natural fertilizer and reduces methane emissions from landfills.'
        },
        {
            title: 'Bike to School',
            description: 'Use bicycle or walk instead of motorized transport for school for one week.',
            points: 30,
            difficulty: 'easy',
            category: 'Climate & Energy',
            explanation: 'Reduces carbon emissions from transportation. Transport accounts for 14% of global emissions.'
        },
        {
            title: 'Recycling Program',
            description: 'Set up a recycling program in your classroom or home.',
            points: 40,
            difficulty: 'medium',
            category: 'Waste & Recycling',
            explanation: 'Promotes proper waste management and reduces landfill waste.'
        },
        {
            title: 'Save Electricity',
            description: 'Reduce electricity usage by 15% for two weeks through conscious habits.',
            points: 35,
            difficulty: 'medium',
            category: 'Climate & Energy',
            explanation: 'Reduces energy consumption and carbon footprint.'
        },
        {
            title: 'Environmental Education',
            description: 'Teach 5 friends or family members about environmental protection.',
            points: 30,
            difficulty: 'easy',
            category: 'Sustainable Living',
            explanation: 'Spreads environmental awareness and encourages sustainable behaviors.'
        }
    ];

    const challengesList = document.getElementById('challengesList');
    challengesList.innerHTML = challenges.map(challenge => `
        <div class="challenge-card">
            <div class="challenge-title">${challenge.title}</div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <div style="display: flex; gap: 10px; align-items: center;">
                    <span class="challenge-difficulty difficulty-${challenge.difficulty}">${challenge.difficulty.charAt(0).toUpperCase() + challenge.difficulty.slice(1)}</span>
                    <span style="background: #e5e7eb; color: #374151; padding: 3px 8px; border-radius: 12px; font-size: 0.8em; font-weight: bold;">${challenge.category}</span>
                </div>
                <div class="challenge-points">Earn ${challenge.points} points</div>
            </div>
            <div class="challenge-description">${challenge.description}</div>
            <div class="challenge-explanation" style="background: #f0f9ff; padding: 10px; border-radius: 8px; margin: 10px 0; border-left: 3px solid #0ea5e9;">
                <strong>Why this matters:</strong> ${challenge.explanation}
            </div>
            <div style="margin: 15px 0;">
                <label style="display: block; margin-bottom: 8px; color: #666; font-weight: 500;">Upload Photo Proof:</label>
                <input type="file" accept="image/*" id="photo-${challenge.title.replace(/\s+/g, '')}" style="width: 100%; padding: 8px; border: 2px solid #e5e7eb; border-radius: 8px;">
                <small style="color: #888; font-size: 0.9em; display: block; margin-top: 5px;">We ask for photos to verify your challenge completion and share your environmental impact!</small>
            </div>
            <button class="btn-complete" onclick="completeChallenge('${challenge.title}', ${challenge.points}, '${challenge.difficulty}')">Complete Challenge</button>
        </div>
    `).join('');
}

// Load Modules
function loadModules() {
    const modulesList = document.getElementById('modulesList');
    modulesList.innerHTML = modulesData.map((module, index) => `
        <div class="module-card">
            <div class="module-icon">${module.icon}</div>
            <div class="module-content">
                <div class="module-title">${module.title}</div>
                <div class="module-type">${module.type}</div>
                <div class="module-description">${module.description}</div>
                <div class="module-category">${module.category}</div>
            </div>
            <button class="btn-module" onclick="openModule(${index})">Explore</button>
        </div>
    `).join('');
}

// Open Module
function openModule(moduleIndex) {
    currentModule = modulesData[moduleIndex];
    moduleQuizQuestions = [...currentModule.quiz];
    currentModuleQuizIndex = 0;
    moduleQuizScore = 0;

    // Hide modules list and show module content
    document.getElementById('modulesList').style.display = 'none';
    document.getElementById('moduleContent').style.display = 'block';

    // Check if it's an interactive map
    if (currentModule.type === 'Interactive Map') {
        // Hide theory and quiz, show map
        document.getElementById('moduleTheory').style.display = 'none';
        document.getElementById('startModuleQuiz').style.display = 'none';
        document.getElementById('moduleQuiz').style.display = 'none';
        document.getElementById('biodiversityMap').style.display = 'block';

        // Initialize the map
        initBiodiversityMap();
    } else {
        // Display theory for other modules
        const theoryDiv = document.getElementById('moduleTheory');
        theoryDiv.style.display = 'block';
        theoryDiv.innerHTML = `
            <h3 style="color: #667eea; margin-bottom: 20px;">${currentModule.title}</h3>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px; line-height: 1.8; white-space: pre-line;">
                ${currentModule.theory}
            </div>
        `;

        // Show start quiz button
        document.getElementById('startModuleQuiz').style.display = 'inline-block';
        document.getElementById('moduleQuiz').style.display = 'none';
        document.getElementById('biodiversityMap').style.display = 'none';
    }
}

// Start Module Quiz
function startModuleQuiz() {
    document.getElementById('moduleTheory').style.display = 'none';
    document.getElementById('startModuleQuiz').style.display = 'none';
    document.getElementById('moduleQuiz').style.display = 'block';
    showModuleQuizQuestion();
}

// Show Module Quiz Question
function showModuleQuizQuestion() {
    if (currentModuleQuizIndex >= moduleQuizQuestions.length) {
        // Quiz completed
        currentUser.points += 10;
        document.getElementById('userPoints').textContent = currentUser.points;
        updateLeaderboard();

        // Save user data
        const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('ecoSparkleUsers', JSON.stringify(users));
        }

        document.getElementById('moduleQuiz').innerHTML = `
            <h3 style="color: #667eea; margin-bottom: 20px;">Quiz Completed! 🎉</h3>
            <div style="background: #d1fae5; padding: 20px; border-radius: 10px; text-align: center;">
                <h4 style="color: #059669; margin-bottom: 10px;">Congratulations!</h4>
                <p>You scored ${moduleQuizScore}/${moduleQuizQuestions.length}</p>
                <p>You earned <strong>10 points</strong> for completing this module!</p>
            </div>
            <button class="btn btn-primary" onclick="backToModules()" style="margin-top: 20px;">Back to Modules</button>
        `;
        return;
    }

    const question = moduleQuizQuestions[currentModuleQuizIndex];
    const quizDiv = document.getElementById('moduleQuiz');
    quizDiv.innerHTML = `
        <h3 style="color: #667eea; margin-bottom: 20px;">Module Quiz</h3>
        <div style="background: #f9fafb; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <div style="font-weight: bold; margin-bottom: 15px;">Question ${currentModuleQuizIndex + 1} of ${moduleQuizQuestions.length}</div>
            <div style="font-size: 1.1em; margin-bottom: 20px;">${question.q}</div>
            <div class="quiz-options" style="display: grid; gap: 10px;">
                ${question.options.map((option, index) => `
                    <button class="btn-option" onclick="answerModuleQuiz(${index})" style="padding: 12px; border: 2px solid #e5e7eb; border-radius: 8px; background: white; cursor: pointer; text-align: left;">${option}</button>
                `).join('')}
            </div>
        </div>
    `;
}

// Answer Module Quiz
function answerModuleQuiz(selectedIndex) {
    const question = moduleQuizQuestions[currentModuleQuizIndex];
    const options = document.querySelectorAll('.btn-option');

    options.forEach((option, index) => {
        if (index === question.correct) {
            option.style.background = '#d1fae5';
            option.style.borderColor = '#10b981';
        } else if (index === selectedIndex && index !== question.correct) {
            option.style.background = '#fee2e2';
            option.style.borderColor = '#ef4444';
        }
        option.disabled = true;
    });

    if (selectedIndex === question.correct) {
        moduleQuizScore++;
    }

    currentModuleQuizIndex++;
    setTimeout(() => {
        showModuleQuizQuestion();
    }, 2000);
}

// Back to Modules
function backToModules() {
    document.getElementById('modulesList').style.display = 'grid';
    document.getElementById('moduleContent').style.display = 'none';
    document.getElementById('moduleTheory').style.display = 'block';
    document.getElementById('moduleQuiz').style.display = 'none';
    document.getElementById('startModuleQuiz').style.display = 'none';
    document.getElementById('biodiversityMap').style.display = 'none';
}

// Biodiversity Map Data
const biodiversityRegions = {
    'north-america': {
        name: 'North America',
        info: 'North America is home to diverse ecosystems from Arctic tundra to tropical rainforests. It contains the Rocky Mountains, Great Plains, and extensive coastal regions.',
        stats: [
            { label: 'Endemic Species', value: '25,000+' },
            { label: 'Threatened Species', value: '1,200+' },
            { label: 'National Parks', value: '400+' }
        ],
        threats: 'Deforestation, urbanization, climate change, invasive species'
    },
    'south-america': {
        name: 'South America',
        info: 'South America boasts the Amazon Rainforest, the world\'s largest tropical rainforest, and the Andes Mountains. It has incredible biodiversity with thousands of unique species.',
        stats: [
            { label: 'Endemic Species', value: '40,000+' },
            { label: 'Threatened Species', value: '2,500+' },
            { label: 'Rainforest Coverage', value: '5.5 million km²' }
        ],
        threats: 'Deforestation, mining, agriculture expansion, climate change'
    },
    'europe': {
        name: 'Europe',
        info: 'Europe has been heavily modified by human activity but still contains important biodiversity hotspots in the Mediterranean region and northern forests.',
        stats: [
            { label: 'Endemic Species', value: '8,000+' },
            { label: 'Threatened Species', value: '800+' },
            { label: 'Protected Areas', value: '25%' }
        ],
        threats: 'Urbanization, agriculture, pollution, invasive species'
    },
    'africa': {
        name: 'Africa',
        info: 'Africa is known for its savannas, rainforests, and deserts. It contains the Congo Basin rainforest and the Serengeti plains with incredible wildlife diversity.',
        stats: [
            { label: 'Endemic Species', value: '35,000+' },
            { label: 'Threatened Species', value: '2,000+' },
            { label: 'Largest Mammals', value: 'Home to most' }
        ],
        threats: 'Poaching, habitat loss, climate change, human-wildlife conflict'
    },
    'asia': {
        name: 'Asia',
        info: 'Asia contains diverse ecosystems from the Himalayas to tropical rainforests. It includes biodiversity hotspots in Southeast Asia and the Indian subcontinent.',
        stats: [
            { label: 'Endemic Species', value: '45,000+' },
            { label: 'Threatened Species', value: '3,000+' },
            { label: 'Population Density', value: 'Highest globally' }
        ],
        threats: 'Deforestation, urbanization, overexploitation, pollution'
    },
    'australia': {
        name: 'Australia & Oceania',
        info: 'Australia has unique marsupial species and ancient ecosystems. Oceania includes island nations with high marine biodiversity.',
        stats: [
            { label: 'Endemic Species', value: '15,000+' },
            { label: 'Threatened Species', value: '1,500+' },
            { label: 'Marine Species', value: '4,000+' }
        ],
        threats: 'Invasive species, habitat loss, climate change, overfishing'
    }
};

// Initialize Biodiversity Map
function initBiodiversityMap() {
    const regions = document.querySelectorAll('.map-region');

    regions.forEach(region => {
        region.addEventListener('click', function() {
            const regionId = this.dataset.region;
            const regionData = biodiversityRegions[regionId];

            if (regionData) {
                showRegionInfo(regionData);
            }
        });

        // Add hover effects
        region.addEventListener('mouseenter', function() {
            this.style.opacity = '0.8';
            this.style.strokeWidth = '3';
        });

        region.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
            this.style.strokeWidth = '2';
        });
    });
}

// Show Region Information
function showRegionInfo(regionData) {
    const mapInfo = document.getElementById('mapInfo');
    const regionTitle = document.getElementById('regionTitle');
    const regionInfo = document.getElementById('regionInfo');
    const regionStats = document.getElementById('regionStats');

    regionTitle.textContent = regionData.name;
    regionInfo.textContent = regionData.info;

    regionStats.innerHTML = regionData.stats.map(stat => `
        <div style="background: white; padding: 10px; border-radius: 8px; text-align: center;">
            <div style="font-weight: bold; color: #667eea;">${stat.value}</div>
            <div style="font-size: 0.9em; color: #666;">${stat.label}</div>
        </div>
    `).join('');

    // Add threats information
    regionStats.innerHTML += `
        <div style="background: #fee2e2; padding: 10px; border-radius: 8px; grid-column: 1 / -1;">
            <div style="font-weight: bold; color: #dc2626; margin-bottom: 5px;">Major Threats:</div>
            <div style="font-size: 0.9em; color: #991b1b;">${regionData.threats}</div>
        </div>
    `;

    mapInfo.style.display = 'block';

    // Award points for exploring
    currentUser.points += 5;
    document.getElementById('userPoints').textContent = currentUser.points;
    updateLeaderboard();
}

// Complete Challenge
function completeChallenge(title, points, difficulty) {
    const photoInput = document.getElementById(`photo-${title.replace(/\s+/g, '')}`);
    const file = photoInput.files[0];

    if (!file) {
        alert('Please upload a photo as proof of completing this challenge.');
        return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file.');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Photo size must be less than 5MB.');
        return;
    }

    currentUser.points += points;
    currentUser.challengesCompleted++;
    document.getElementById('userPoints').textContent = currentUser.points;
    updateLeaderboard();

    // Disable the button and mark as completed
    const button = event.target;
    button.textContent = 'Completed! ✓';
    button.classList.add('completed');
    button.disabled = true;

    // Save updated user data
    const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('ecoSparkleUsers', JSON.stringify(users));
    }

    alert(`Congratulations! You completed "${title}" and earned ${points} points! Your photo proof has been uploaded.`);
}

// Start Game
function startGame(gameName) {
    document.getElementById('gamesMenu').style.display = 'none';
    document.querySelectorAll('.game-container').forEach(g => g.classList.remove('active'));

    switch(gameName) {
        case 'ecoSnake':
            document.getElementById('ecoSnakeGame').classList.add('active');
            initSnakeGame();
            break;
        case 'puzzle':
            document.getElementById('puzzleGame').classList.add('active');
            initPuzzle();
            break;
        case 'memory':
            document.getElementById('memoryGame').classList.add('active');
            initMemoryGame();
            break;
        case 'recycling':
            document.getElementById('recyclingGame').classList.add('active');
            initRecyclingGame();
            break;
    }
}

// Back to Games
function backToGames() {
    document.querySelectorAll('.game-container').forEach(g => g.classList.remove('active'));
    document.getElementById('gamesMenu').style.display = 'block';

    // Stop snake game if running
    if (snakeGame) {
        clearInterval(snakeGame);
        snakeGame = null;
    }
}


// Recycling Game
function initRecyclingGame() {
    const allWasteItems = [
        // Organic Waste
        { item: 'Banana peel', category: 'organic' },
        { item: 'Apple core', category: 'organic' },
        { item: 'Tea leaves', category: 'organic' },
        { item: 'Coffee grounds', category: 'organic' },
        { item: 'Vegetable scraps', category: 'organic' },

        // Plastic Waste
        { item: 'Plastic bottle', category: 'plastic' },
        { item: 'Plastic bag', category: 'plastic' },
        { item: 'Plastic straw', category: 'plastic' },
        { item: 'Food container (plastic)', category: 'plastic' },

        // Paper Waste
        { item: 'Newspaper', category: 'paper' },
        { item: 'Cardboard box', category: 'paper' },
        { item: 'Office paper', category: 'paper' },

        // General Waste
        { item: 'Styrofoam cup', category: 'general' },
        { item: 'Old battery', category: 'general' },
        { item: 'Broken glass', category: 'general' }
    ];

    // Shuffle and select 10 random items
    const shuffled = [...allWasteItems].sort(() => Math.random() - 0.5);
    const wasteItems = shuffled.slice(0, 10);

    const itemsDiv = document.getElementById('wasteItems');
    itemsDiv.innerHTML = '';

    wasteItems.forEach(waste => {
        const item = document.createElement('div');
        item.className = 'waste-item';
        item.textContent = waste.item;
        item.dataset.category = waste.category;
        item.onclick = () => selectWasteItem(item);
        itemsDiv.appendChild(item);
    });

    recyclingScore = 0;
    itemsSorted = 0;
    document.getElementById('recyclingScore').textContent = 0;
    document.getElementById('itemsSorted').textContent = '0/10';
}

function selectWasteItem(item) {
    if (currentWasteItem) {
        currentWasteItem.classList.remove('selected');
    }
    currentWasteItem = item;
    item.classList.add('selected');
}

function sortWaste(category) {
    if (!currentWasteItem) return;

    if (currentWasteItem.dataset.category === category) {
        currentWasteItem.classList.add('correct');
        recyclingScore += 1;
        itemsSorted++;
        currentUser.points += 1;
        document.getElementById('recyclingScore').textContent = recyclingScore;
        document.getElementById('itemsSorted').textContent = itemsSorted + '/10';
        document.getElementById('userPoints').textContent = currentUser.points;

        if (itemsSorted === 10) {
            currentUser.gamesPlayed++;
            updateLeaderboard();
            alert('Congratulations! You sorted all waste correctly! ♻️');
        }
    } else {
        currentWasteItem.classList.add('incorrect');
        setTimeout(() => {
            currentWasteItem.classList.remove('incorrect');
        }, 1000);
    }

    currentWasteItem.classList.remove('selected');
    currentWasteItem = null;
}

function resetRecycling() {
    initRecyclingGame();
}

function initSnakeGame() {
    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');
    const gridSize = 20;
    const tileCount = canvas.width / gridSize;

    snake = [{x: 10, y: 10}];
    food = {x: 15, y: 15, emoji: '🌱'};
    direction = {x: 1, y: 0};
    gameScore = 0;
    document.getElementById('snakeScore').textContent = 0;

    document.addEventListener('keydown', changeDirection);

    snakeGame = setInterval(() => {
        updateSnake(tileCount);
        drawSnake(ctx, gridSize);
    }, 150);
}

function changeDirection(e) {
    const key = e.key;
    if ((key === 'ArrowUp' || key === 'w' || key === 'W') && direction.y === 0) direction = {x: 0, y: -1};
    else if ((key === 'ArrowDown' || key === 's' || key === 'S') && direction.y === 0) direction = {x: 0, y: 1};
    else if ((key === 'ArrowLeft' || key === 'a' || key === 'A') && direction.x === 0) direction = {x: -1, y: 0};
    else if ((key === 'ArrowRight' || key === 'd' || key === 'D') && direction.x === 0) direction = {x: 1, y: 0};
}

function updateSnake(tileCount) {
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};

    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameOver();
        return;
    }

    // Check self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        gameScore += 10;
        document.getElementById('snakeScore').textContent = gameScore;
        currentUser.points += 10;
        document.getElementById('userPoints').textContent = currentUser.points;

        // Generate new food
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount),
            emoji: ['🌱', '🌿', '🌳', '🌸', '🍃'][Math.floor(Math.random() * 5)]
        };
    } else {
        snake.pop();
    }
}

function drawSnake(ctx, gridSize) {
    ctx.fillStyle = '#f0fdf4';
    ctx.fillRect(0, 0, 400, 400);

    // Draw snake
    ctx.fillStyle = '#10b981';
    for (let segment of snake) {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    }

    // Draw food
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(food.emoji, food.x * gridSize + gridSize/2, food.y * gridSize + gridSize/2 + 7);
}

function gameOver() {
    clearInterval(snakeGame);
    snakeGame = null;
    currentUser.gamesPlayed++;
    updateLeaderboard();
    alert(`Game Over! Score: ${gameScore}. You earned ${gameScore} points!`);
}

// Puzzle Game
function initPuzzle() {
    const puzzleGrid = document.getElementById('puzzleGrid');
    puzzleCards = [];
    flippedCards = [];
    puzzleMatches = 0;
    puzzleMoves = 0;

    const ecoItems = ['🌱', '🌿', '🌳', '🌸', '🍃', '🌺', '🌷', '🌹'];
    const cards = [...ecoItems, ...ecoItems]; // Create pairs

    // Shuffle cards
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    puzzleGrid.innerHTML = '';
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'puzzle-card';
        cardElement.dataset.index = index;
        cardElement.dataset.emoji = card;
        cardElement.onclick = () => flipPuzzleCard(cardElement);
        puzzleGrid.appendChild(cardElement);
        puzzleCards.push(cardElement);
    });

    document.getElementById('puzzleMoves').textContent = 0;
    document.getElementById('puzzleMatches').textContent = 0;
}

function flipPuzzleCard(card) {
    if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }

    card.classList.add('flipped');
    card.textContent = card.dataset.emoji;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        puzzleMoves++;
        document.getElementById('puzzleMoves').textContent = puzzleMoves;

        setTimeout(() => {
            if (flippedCards[0].dataset.emoji === flippedCards[1].dataset.emoji) {
                // Match found
                flippedCards.forEach(card => {
                    card.classList.add('matched');
                    card.classList.remove('flipped');
                });
                puzzleMatches++;
                document.getElementById('puzzleMatches').textContent = puzzleMatches;
                currentUser.points += 5;
                document.getElementById('userPoints').textContent = currentUser.points;

                if (puzzleMatches === 8) {
                    currentUser.gamesPlayed++;
                    updateLeaderboard();
                    alert('Congratulations! You completed the puzzle!');
                }
            } else {
                // No match
                flippedCards.forEach(card => {
                    card.classList.remove('flipped');
                    card.textContent = '';
                });
            }
            flippedCards = [];
        }, 1000);
    }
}

function resetPuzzle() {
    initPuzzle();
}

// Memory Game
function initMemoryGame() {
    const memoryGrid = document.getElementById('memoryGrid');
    memoryCards = [];
    memoryFlipped = [];
    memoryMatches = 0;
    memoryMoves = 0;

    const ecoItems = ['🌱', '🌿', '🌳', '🌸', '🍃', '🌺'];
    const cards = [...ecoItems, ...ecoItems]; // Create pairs

    // Shuffle cards
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    memoryGrid.innerHTML = '';
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'puzzle-card';
        cardElement.dataset.index = index;
        cardElement.dataset.emoji = card;
        cardElement.onclick = () => flipMemoryCard(cardElement);
        memoryGrid.appendChild(cardElement);
        memoryCards.push(cardElement);
    });

    document.getElementById('memoryMoves').textContent = 0;
    document.getElementById('memoryScore').textContent = 0;
}

function flipMemoryCard(card) {
    if (memoryFlipped.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }

    card.classList.add('flipped');
    card.textContent = card.dataset.emoji;
    memoryFlipped.push(card);

    if (memoryFlipped.length === 2) {
        memoryMoves++;
        document.getElementById('memoryMoves').textContent = memoryMoves;

        setTimeout(() => {
            if (memoryFlipped[0].dataset.emoji === memoryFlipped[1].dataset.emoji) {
                // Match found
                memoryFlipped.forEach(card => {
                    card.classList.add('matched');
                    card.classList.remove('flipped');
                });
                memoryMatches++;
                document.getElementById('memoryScore').textContent = memoryMatches;
                currentUser.points += 5;
                document.getElementById('userPoints').textContent = currentUser.points;

                if (memoryMatches === 6) {
                    currentUser.gamesPlayed++;
                    updateLeaderboard();
                    alert('Congratulations! You completed the memory game!');
                }
            } else {
                // No match
                memoryFlipped.forEach(card => {
                    card.classList.remove('flipped');
                    card.textContent = '';
                });
            }
            memoryFlipped = [];
        }, 1000);
    }
}

function resetMemory() {
    initMemoryGame();
}




// Generate Leaderboard Data
function generateLeaderboardData() {
    const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');

    leaderboardData = users.map(user => ({
        name: user.name,
        points: user.points,
        state: user.state,
        gamesPlayed: user.gamesPlayed,
        challengesCompleted: user.challengesCompleted,
        rank: 0
    }));

    // Sort by points descending
    leaderboardData.sort((a, b) => b.points - a.points);

    // Assign ranks
    leaderboardData.forEach((player, index) => {
        player.rank = index + 1;
    });
}

// Update Leaderboard
function updateLeaderboard() {
    if (leaderboardData.length === 0) return;

    // Update current user's data in leaderboard
    const userIndex = leaderboardData.findIndex(player => player.name === currentUser.name);
    if (userIndex !== -1) {
        leaderboardData[userIndex].points = currentUser.points;
        leaderboardData[userIndex].gamesPlayed = currentUser.gamesPlayed;
        leaderboardData[userIndex].challengesCompleted = currentUser.challengesCompleted;
    }

    // Re-sort leaderboard
    leaderboardData.sort((a, b) => b.points - a.points);

    // Re-assign ranks
    leaderboardData.forEach((player, index) => {
        player.rank = index + 1;
    });

    // Re-display leaderboard
    displayLeaderboard();

    // Save updated user data
    const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
    const userIndex2 = users.findIndex(u => u.id === currentUser.id);
    if (userIndex2 !== -1) {
        users[userIndex2] = currentUser;
        localStorage.setItem('ecoSparkleUsers', JSON.stringify(users));
    }
}

// Display Leaderboard
function displayLeaderboard() {
    if (leaderboardData.length === 0) return;

    const leaderboardContent = document.getElementById('leaderboardContent');

    // Top 3 display
    let top3Html = '';
    if (leaderboardData.length >= 3) {
        top3Html = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px;">
                <div style="text-align: center; background: linear-gradient(135deg, #ffd700, #ffb347); padding: 30px; border-radius: 15px; color: white;">
                    <div style="font-size: 4em; margin-bottom: 10px;">🥈</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${leaderboardData[1].name}</div>
                    <div style="font-size: 1.2em;">${leaderboardData[1].points} Points</div>
                </div>
                <div style="text-align: center; background: linear-gradient(135deg, #c0c0c0, #a8a8a8); padding: 30px; border-radius: 15px; color: white;">
                    <div style="font-size: 4em; margin-bottom: 10px;">🥉</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${leaderboardData[2].name}</div>
                    <div style="font-size: 1.2em;">${leaderboardData[2].points} Points</div>
                </div>
                <div style="text-align: center; background: linear-gradient(135deg, #cd7f32, #a0522d); padding: 30px; border-radius: 15px; color: white;">
                    <div style="font-size: 4em; margin-bottom: 10px;">🏅</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${leaderboardData[0].name}</div>
                    <div style="font-size: 1.2em;">${leaderboardData[0].points} Points</div>
                </div>
            </div>
        `;
    }

    // Full rankings
    const rankingsHtml = leaderboardData.slice(0, 20).map(player => {
        const isCurrentUser = player.name === currentUser.name;
        const rankEmoji = player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : player.rank === 3 ? '🥉' : `#${player.rank}`;

        return `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: ${isCurrentUser ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)'}; border-radius: 10px; border: ${isCurrentUser ? '2px solid #10b981' : '1px solid rgba(255,255,255,0.2)'}; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 1.2em; font-weight: bold; min-width: 50px;">${rankEmoji}</div>
                    <div>
                        <div style="font-weight: bold; color: ${isCurrentUser ? '#10b981' : '#333'}; font-size: 1.1em;">${player.name}</div>
                        <div style="color: #666; font-size: 0.9em;">${player.state}</div>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: bold; color: #10b981; font-size: 1.2em;">${player.points} pts</div>
                    <div style="color: #666; font-size: 0.9em;">${player.gamesPlayed} games • ${player.challengesCompleted} challenges</div>
                </div>
            </div>
        `;
    }).join('');

    leaderboardContent.innerHTML = top3Html + '<h3 style="color: #667eea; margin-bottom: 20px;">Full Rankings</h3>' + rankingsHtml;
}

// Quiz Functions
function startQuiz(quizType) {
    currentQuizType = quizType;
    document.getElementById('quizMenu').style.display = 'none';
    document.getElementById('quizGame').style.display = 'block';
    initQuiz(quizType);
}

function backToQuiz() {
    document.getElementById('quizGame').style.display = 'none';
    document.getElementById('quizMenu').style.display = 'block';
}

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function initQuiz(quizType) {
    const quizData = {
        general: [
            { q: "Which planet is known as the Blue Planet?", options: ["Mars", "Earth", "Venus", "Jupiter"], correct: 1 },
            { q: "Which gas do plants release during photosynthesis?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], correct: 0 },
            { q: "What percentage of the Earth's surface is covered by water?", options: ["50%", "60%", "70%", "80%"], correct: 2 },
            { q: "Which is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], correct: 2 },
            { q: "Which layer of Earth contains the ozone layer?", options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], correct: 1 },
            { q: "Which is the fastest land animal?", options: ["Lion", "Cheetah", "Horse", "Tiger"], correct: 1 },
            { q: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "India", "Thailand"], correct: 1 },
            { q: "Which gas do humans exhale?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1 },
            { q: "What percentage of oxygen is present in the Earth's atmosphere?", options: ["21%", "25%", "50%", "10%"], correct: 0 },
            { q: "What is the natural satellite of the Earth called?", options: ["Mars", "Sun", "Moon", "Venus"], correct: 2 },
            { q: "Which part of the plant conducts photosynthesis?", options: ["Roots", "Stem", "Leaves", "Flowers"], correct: 2 },
            { q: "Which animal is known as the Ship of the Desert?", options: ["Elephant", "Camel", "Horse", "Donkey"], correct: 1 },
            { q: "Which is the smallest continent?", options: ["Asia", "Australia", "Europe", "Antarctica"], correct: 1 },
            { q: "Which energy is obtained from the heat of the Earth?", options: ["Wind", "Geothermal", "Solar", "Hydro"], correct: 1 },
            { q: "Which is the largest land animal?", options: ["Giraffe", "Elephant", "Rhino", "Hippopotamus"], correct: 1 },
            { q: "Which organ purifies blood in the human body?", options: ["Heart", "Liver", "Kidney", "Lungs"], correct: 2 },
            { q: "Which country has the largest population?", options: ["India", "China", "USA", "Russia"], correct: 1 },
            { q: "Which gas protects Earth from harmful solar radiation?", options: ["Ozone", "Oxygen", "Nitrogen", "Carbon Dioxide"], correct: 0 },
            { q: "What is the main source of energy on Earth?", options: ["Wind", "Sun", "Water", "Coal"], correct: 1 },
            { q: "Which animal is known for its black and white stripes?", options: ["Tiger", "Leopard", "Zebra", "Cow"], correct: 2 },
            { q: "Which part of the human body is affected by asthma?", options: ["Heart", "Lungs", "Liver", "Kidney"], correct: 1 },
            { q: "Which ocean lies between Africa and Australia?", options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"], correct: 0 },
            { q: "Which device is used to measure temperature?", options: ["Barometer", "Thermometer", "Anemometer", "Hygrometer"], correct: 1 },
            { q: "What is the main source of rainwater?", options: ["Condensation", "Evaporation", "Clouds", "Rivers"], correct: 2 },
            { q: "Which type of energy is produced by flowing water?", options: ["Thermal", "Hydro", "Solar", "Wind"], correct: 1 },
            { q: "Which element is essential for making bones strong?", options: ["Iron", "Calcium", "Magnesium", "Zinc"], correct: 1 },
            { q: "Which of these is an example of a renewable resource?", options: ["Coal", "Oil", "Wind", "Gasoline"], correct: 2 },
            { q: "Which type of pollution is caused by loud sounds?", options: ["Air", "Water", "Noise", "Soil"], correct: 2 },
            { q: "Which is the longest river in the world?", options: ["Amazon", "Ganga", "Nile", "Yangtze"], correct: 2 },
            { q: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], correct: 1 },
            { q: "Which animal is known for building dams?", options: ["Otter", "Beaver", "Squirrel", "Rabbit"], correct: 1 },
            { q: "Which is the largest forest in the world?", options: ["Amazon", "Congo", "Sundarbans", "Taiga"], correct: 0 },
            { q: "What is the chemical formula of water?", options: ["CO2", "H2O", "O2", "NaCl"], correct: 1 },
            { q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Earth", "Jupiter"], correct: 0 },
            { q: "Which energy source is non-renewable?", options: ["Wind", "Solar", "Coal", "Hydro"], correct: 2 },
            { q: "What is the hardest natural substance?", options: ["Iron", "Gold", "Diamond", "Silver"], correct: 2 },
            { q: "Which tree is known for producing oxygen even at night?", options: ["Neem", "Peepal", "Mango", "Banyan"], correct: 1 },
            { q: "Which disease is caused by mosquitoes?", options: ["Malaria", "Tuberculosis", "Cholera", "Typhoid"], correct: 0 },
            { q: "Which is the main gas in the atmosphere?", options: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Hydrogen"], correct: 0 },
            { q: "What percentage of Earth's water is freshwater?", options: ["10%", "5%", "3%", "1%"], correct: 2 },
            { q: "Which organ is called the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], correct: 1 }
        ],
        climate: [
            { q: "What is the main cause of climate change?", options: ["Greenhouse gases", "Volcanoes", "Earthquakes", "Ozone"], correct: 0 },
            { q: "Which gas is primarily responsible for global warming?", options: ["Carbon Dioxide", "Oxygen", "Hydrogen", "Helium"], correct: 0 },
            { q: "What is the main effect of melting glaciers?", options: ["Rising sea levels", "Desert expansion", "More rainfall", "None"], correct: 0 },
            { q: "Which human activity increases greenhouse gases?", options: ["Burning fossil fuels", "Planting trees", "Using solar panels", "Composting"], correct: 0 },
            { q: "Which layer protects Earth from UV radiation?", options: ["Ozone layer", "Troposphere", "Stratosphere", "Thermosphere"], correct: 0 },
            { q: "What does CO2 stand for?", options: ["Carbon Dioxide", "Carbon Monoxide", "Calcium Oxide", "Copper Dioxide"], correct: 0 },
            { q: "Which is a renewable energy source?", options: ["Coal", "Oil", "Solar", "Natural gas"], correct: 2 },
            { q: "Which of these contributes to global warming?", options: ["Deforestation", "Afforestation", "Recycling", "Rainfall"], correct: 0 },
            { q: "Which gas is not a greenhouse gas?", options: ["Oxygen", "CO2", "Methane", "Water vapor"], correct: 0 },
            { q: "What do we call the effect of trapped heat on Earth?", options: ["Greenhouse Effect", "Rain Effect", "Shadow Effect", "Cold Effect"], correct: 0 },
            { q: "Which organization studies global climate?", options: ["IPCC", "WHO", "UNESCO", "WTO"], correct: 0 },
            { q: "What is one major result of climate change?", options: ["Ice melting", "Forest growth", "Less CO2", "Cooler weather"], correct: 0 },
            { q: "Which region is most affected by melting ice?", options: ["Arctic", "Africa", "Asia", "Europe"], correct: 0 },
            { q: "What can individuals do to reduce emissions?", options: ["Use bicycles", "Burn plastic", "Use diesel cars", "Cut trees"], correct: 0 },
            { q: "Which energy type is carbon-free?", options: ["Nuclear", "Coal", "Diesel", "Oil"], correct: 0 },
            { q: "What is carbon footprint?", options: ["Amount of CO2 we produce", "Shoe size", "Air pressure", "Rainfall amount"], correct: 0 },
            { q: "Which animal is affected by melting Arctic ice?", options: ["Polar bear", "Elephant", "Tiger", "Panda"], correct: 0 },
            { q: "Which country emits the most CO2?", options: ["China", "USA", "India", "Russia"], correct: 0 },
            { q: "What is the main cause of ocean acidification?", options: ["CO2 absorption", "Oil spills", "Plastic waste", "Sunlight"], correct: 0 },
            { q: "Which renewable energy uses wind turbines?", options: ["Wind Energy", "Solar", "Hydro", "Biofuel"], correct: 0 },
            { q: "What is a result of rising sea levels?", options: ["Flooding", "Cooling", "Less rain", "Stable weather"], correct: 0 },
            { q: "Which year had the Paris Climate Agreement?", options: ["2015", "2010", "2018", "2005"], correct: 0 },
            { q: "What is the main gas in the atmosphere?", options: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Methane"], correct: 0 },
            { q: "What is afforestation?", options: ["Planting trees", "Cutting trees", "Water pollution", "Waste burning"], correct: 0 },
            { q: "Which gas is released from vehicles?", options: ["Carbon Monoxide", "Nitrogen", "Ozone", "Oxygen"], correct: 0 },
            { q: "Which planet's greenhouse effect is extreme?", options: ["Venus", "Earth", "Mars", "Jupiter"], correct: 0 },
            { q: "What is global warming?", options: ["Increase in Earth's temperature", "Decrease in rainfall", "Melting mountains", "More trees"], correct: 0 },
            { q: "What can replace coal as clean energy?", options: ["Solar power", "Diesel", "Oil", "Plastic"], correct: 0 },
            { q: "What is the main source of methane?", options: ["Cattle farming", "Solar panels", "Windmills", "Hydro power"], correct: 0 },
            { q: "Which greenhouse gas is released from rice fields?", options: ["Methane", "Oxygen", "Nitrogen", "Hydrogen"], correct: 0 },
            { q: "Which continent faces the worst droughts?", options: ["Africa", "Europe", "Asia", "Australia"], correct: 0 },
            { q: "What helps reduce CO2 naturally?", options: ["Trees", "Cars", "Factories", "Smoke"], correct: 0 },
            { q: "What are renewable sources?", options: ["Can be reused", "Can't be used", "Expire quickly", "Cause pollution"], correct: 0 },
            { q: "What is a non-renewable source?", options: ["Coal", "Wind", "Sun", "Hydro"], correct: 0 },
            { q: "What happens if polar ice melts?", options: ["Sea level rises", "Deserts shrink", "Forests grow", "Rain stops"], correct: 0 },
            { q: "Which day is Earth Day celebrated?", options: ["April 22", "June 5", "March 10", "May 8"], correct: 0 },
            { q: "Which human practice causes deforestation?", options: ["Urbanization", "Tree planting", "Wildlife protection", "Gardening"], correct: 0 },
            { q: "What does renewable mean?", options: ["Can be replaced naturally", "Used once", "Made of metal", "Artificial"], correct: 0 },
            { q: "Which energy type comes from water flow?", options: ["Hydro energy", "Solar", "Wind", "Thermal"], correct: 0 },
            { q: "What causes acid rain?", options: ["Air pollution", "Rainwater purity", "Oxygen", "Lightning"], correct: 0 }
        ],
        waste: [
            { q: "What does 3R stand for?", options: ["Reduce, Reuse, Recycle", "Remove, Restore, Reuse", "Repair, Recycle, Renew", "Reduce, Rebuild, Reuse"], correct: 0 },
            { q: "Which of these is biodegradable?", options: ["Plastic", "Glass", "Banana peel", "Metal"], correct: 2 },
            { q: "What type of waste is generated from hospitals?", options: ["Biomedical waste", "E-waste", "Agricultural waste", "Construction waste"], correct: 0 },
            { q: "What is composting?", options: ["Making fertilizer from organic waste", "Burning waste", "Burying waste", "Melting metals"], correct: 0 },
            { q: "Which waste can be recycled?", options: ["Paper", "Plastic", "Metal", "All of these"], correct: 3 },
            { q: "What color bin is used for plastic waste?", options: ["Blue", "Green", "Yellow", "Red"], correct: 2 },
            { q: "What is e-waste?", options: ["Electronic waste", "Energy waste", "Earth waste", "Environmental waste"], correct: 0 },
            { q: "Which of these causes water pollution?", options: ["Dumping waste", "Planting trees", "Cleaning rivers", "Composting"], correct: 0 },
            { q: "What should we do with old clothes?", options: ["Throw away", "Donate or reuse", "Burn", "Dump"], correct: 1 },
            { q: "Which waste can be turned into compost?", options: ["Vegetable peel", "Plastic bag", "Glass bottle", "Metal can"], correct: 0 },
            { q: "What kind of waste are batteries?", options: ["Hazardous waste", "E-waste", "Organic waste", "Solid waste"], correct: 0 },
            { q: "Which country is known for best waste management?", options: ["Sweden", "India", "China", "Brazil"], correct: 0 },
            { q: "What is landfill?", options: ["Waste disposal site", "Recycling plant", "Factory", "River"], correct: 0 },
            { q: "Which bin is used for organic waste?", options: ["Green bin", "Blue bin", "Yellow bin", "Black bin"], correct: 0 },
            { q: "What is non-biodegradable waste?", options: ["Does not decompose", "Decomposes quickly", "Organic", "Soft"], correct: 0 },
            { q: "What is recycling?", options: ["Making new products from old materials", "Burning waste", "Burying waste", "Throwing away"], correct: 0 },
            { q: "Which item cannot be recycled?", options: ["Glass", "Plastic bottles", "Food waste", "Paper"], correct: 2 },
            { q: "What does waste segregation mean?", options: ["Separating waste types", "Burning waste", "Dumping together", "Recycling everything"], correct: 0 },
            { q: "Which gas is produced from organic waste?", options: ["Methane", "Oxygen", "Hydrogen", "Nitrogen"], correct: 0 },
            { q: "What can be done to reduce paper waste?", options: ["Use both sides", "Use more paper", "Throw paper", "Print more"], correct: 0 },
            { q: "Which type of waste is kitchen waste?", options: ["Organic", "Plastic", "Metal", "E-waste"], correct: 0 },
            { q: "What should be done with broken glass?", options: ["Recycled", "Burned", "Thrown in organic bin", "Used as compost"], correct: 0 },
            { q: "What is the benefit of recycling?", options: ["Saves resources", "Increases pollution", "Wastes energy", "Causes deforestation"], correct: 0 },
            { q: "What are plastic bottles made from?", options: ["Petroleum", "Metal", "Wood", "Glass"], correct: 0 },
            { q: "Which of these can reduce waste?", options: ["Composting", "Littering", "Burning waste", "Dumping waste"], correct: 0 },
            { q: "Which of these is an example of hazardous waste?", options: ["Battery", "Banana peel", "Paper", "Glass"], correct: 0 },
            { q: "Which gas is produced in landfills?", options: ["Methane", "Oxygen", "Hydrogen", "Nitrogen"], correct: 0 },
            { q: "What happens when we burn plastic?", options: ["Air pollution", "Water purification", "Oxygen production", "None"], correct: 0 },
            { q: "What is the process of reusing materials called?", options: ["Recycling", "Disposing", "Burning", "Segregating"], correct: 0 },
            { q: "Which of these takes the longest to decompose?", options: ["Paper", "Banana peel", "Plastic bottle", "Cardboard"], correct: 2 },
            { q: "What is the goal of zero waste?", options: ["No waste to landfill", "Burn more waste", "Use more plastic", "Dump all waste"], correct: 0 },
            { q: "Which type of bag is eco-friendly?", options: ["Cloth bag", "Plastic bag", "Polythene bag", "Rubber bag"], correct: 0 },
            { q: "What does composting reduce?", options: ["Landfill waste", "Soil fertility", "Recycling rate", "Water quality"], correct: 0 },
            { q: "What is waste-to-energy?", options: ["Converting waste into energy", "Throwing waste", "Storing waste", "Recycling glass"], correct: 0 },
            { q: "What can we do with glass bottles?", options: ["Reuse or recycle", "Burn", "Throw away", "Bury"], correct: 0 },
            { q: "What should not be thrown into water bodies?", options: ["Plastic waste", "Leaves", "Sand", "Pebbles"], correct: 0 },
            { q: "What is the purpose of recycling bins?", options: ["Separate waste types", "Mix waste", "Burn waste", "Dump waste"], correct: 0 },
            { q: "Which is the first step in waste management?", options: ["Segregation", "Burning", "Dumping", "Exporting"], correct: 0 },
            { q: "What is used to make compost?", options: ["Organic waste", "Plastic waste", "Metal", "E-waste"], correct: 0 },
            { q: "Which waste can be converted into biogas?", options: ["Food waste", "Glass", "Plastic", "Paper"], correct: 0 }
        ],
        biodiversity: [
            { q: "What is biodiversity?", options: ["Variety of life on Earth", "Pollution in air", "Deforestation", "Climate change"], correct: 0 },
            { q: "Which ecosystem has the highest biodiversity?", options: ["Tropical rainforest", "Desert", "Tundra", "Grassland"], correct: 0 },
            { q: "What is the main cause of loss of biodiversity?", options: ["Deforestation", "Tree planting", "Organic farming", "Recycling"], correct: 0 },
            { q: "Which species are at risk of extinction called?", options: ["Endangered", "Domestic", "Invasive", "Migratory"], correct: 0 },
            { q: "What does conservation mean?", options: ["Protecting and preserving nature", "Cutting down trees", "Building cities", "Burning forests"], correct: 0 },
            { q: "Which of these is an example of biodiversity hotspot?", options: ["Western Ghats", "Sahara Desert", "Arctic", "Gobi Desert"], correct: 0 },
            { q: "What is the study of living organisms called?", options: ["Biology", "Ecology", "Geology", "Astronomy"], correct: 0 },
            { q: "Which of these is an extinct species?", options: ["Dodo", "Tiger", "Elephant", "Lion"], correct: 0 },
            { q: "Which animal is known as the national animal of India?", options: ["Tiger", "Lion", "Elephant", "Leopard"], correct: 0 },
            { q: "What are endemic species?", options: ["Found only in one region", "Found everywhere", "Migratory", "Domestic"], correct: 0 },
            { q: "Which type of forest supports the most biodiversity?", options: ["Rainforest", "Mangrove", "Coniferous", "Savanna"], correct: 0 },
            { q: "Which organization works globally to protect biodiversity?", options: ["WWF", "NASA", "UNESCO", "FIFA"], correct: 0 },
            { q: "What are invasive species?", options: ["Non-native species that harm ecosystems", "Native animals", "Extinct plants", "Domestic pets"], correct: 0 },
            { q: "What is poaching?", options: ["Illegal hunting of animals", "Tree planting", "Recycling", "Fishing"], correct: 0 },
            { q: "Which is a major threat to coral reefs?", options: ["Coral bleaching", "Tree growth", "Reforestation", "Snowfall"], correct: 0 },
            { q: "What is the importance of biodiversity?", options: ["Maintains ecosystem balance", "Causes pollution", "Destroys forests", "Increases waste"], correct: 0 },
            { q: "Which of these is a biodiversity conservation method?", options: ["Protected areas", "Deforestation", "Urbanization", "Mining"], correct: 0 },
            { q: "Which animal is called the ship of the desert?", options: ["Camel", "Horse", "Elephant", "Deer"], correct: 0 },
            { q: "Which is the largest mammal on Earth?", options: ["Blue Whale", "Elephant", "Giraffe", "Rhino"], correct: 0 },
            { q: "Which layer of forest receives the most sunlight?", options: ["Canopy", "Forest floor", "Understory", "Roots"], correct: 0 },
            { q: "What is an ecosystem?", options: ["Interaction between living and nonliving things", "Only plants", "Only animals", "Only soil"], correct: 0 },
            { q: "What are mangroves?", options: ["Coastal forests", "Desert plants", "Mountain trees", "Tundra grass"], correct: 0 },
            { q: "Which animal is known as the king of the jungle?", options: ["Lion", "Tiger", "Leopard", "Cheetah"], correct: 0 },
            { q: "Which type of biodiversity refers to genetic variation?", options: ["Genetic diversity", "Species diversity", "Ecosystem diversity", "Cultural diversity"], correct: 0 },
            { q: "Which plant is known for trapping insects?", options: ["Venus flytrap", "Cactus", "Bamboo", "Mango"], correct: 0 },
            { q: "Which bird is the national bird of India?", options: ["Peacock", "Parrot", "Eagle", "Crow"], correct: 0 },
            { q: "Which human activity affects biodiversity the most?", options: ["Deforestation", "Tree planting", "Eco farming", "Wildlife protection"], correct: 0 },
            { q: "What is an example of renewable biodiversity resource?", options: ["Forest", "Coal", "Petrol", "Plastic"], correct: 0 },
            { q: "Which group includes both plants and animals?", options: ["Organisms", "Mammals", "Vertebrates", "Reptiles"], correct: 0 },
            { q: "What are wildlife sanctuaries for?", options: ["Protecting wild animals", "Entertainment", "Hunting", "Tourism"], correct: 0 },
            { q: "Which is the main cause of coral bleaching?", options: ["Rising ocean temperatures", "Rainfall", "Volcanoes", "Winds"], correct: 0 },
            { q: "Which animal lays eggs?", options: ["Bird", "Elephant", "Cow", "Tiger"], correct: 0 },
            { q: "Which factor increases biodiversity?", options: ["Healthy environment", "Pollution", "Deforestation", "Overhunting"], correct: 0 },
            { q: "Which plant grows in water?", options: ["Lotus", "Neem", "Rose", "Cactus"], correct: 0 },
            { q: "What are species that no longer exist?", options: ["Extinct", "Endemic", "Exotic", "Rare"], correct: 0 },
            { q: "Which animal helps in pollination?", options: ["Bee", "Frog", "Snake", "Cat"], correct: 0 },
            { q: "What is the practice of growing plants without soil called?", options: ["Hydroponics", "Deforestation", "Irrigation", "Cultivation"], correct: 0 },
            { q: "What is the process of protecting biodiversity in natural habitats called?", options: ["In-situ conservation", "Ex-situ conservation", "Deforestation", "Urbanization"], correct: 0 },
            { q: "What is the purpose of botanical gardens?", options: ["Conservation of plant species", "Housing animals", "Mining", "Farming"], correct: 0 },
            { q: "What does sustainable development aim for?", options: ["Balance between nature and human needs", "Only human growth", "Only forest growth", "Industrial expansion"], correct: 0 }
        ]
    };

    quizQuestions = shuffleArray(quizData[quizType]).slice(0, 10);
    currentQuizIndex = 0;
    quizScore = 0;
    document.getElementById('quizScore').textContent = 0;
    document.getElementById('quizQuestion').textContent = 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
    showQuizQuestion();
}

function showQuizQuestion() {
    if (currentQuizIndex >= quizQuestions.length) {
        currentUser.points += quizScore;
        document.getElementById('userPoints').textContent = currentUser.points;
        currentUser.gamesPlayed++;
        updateLeaderboard();
        alert(`Quiz completed! Score: ${quizScore}/${quizQuestions.length}`);
        backToQuiz();
        return;
    }

    const question = quizQuestions[currentQuizIndex];
    const content = document.getElementById('quizContent');
    content.innerHTML = `
        <div class="trivia-card">
            <div class="trivia-question">${question.q}</div>
            <div class="trivia-options">
                ${question.options.map((option, index) => `
                    <div class="trivia-option" onclick="answerQuiz(${index})">${option}</div>
                `).join('')}
            </div>
        </div>
    `;
}

function answerQuiz(selectedIndex) {
    const question = quizQuestions[currentQuizIndex];
    const options = document.querySelectorAll('#quizContent .trivia-option');

    options.forEach((option, index) => {
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === selectedIndex && index !== question.correct) {
            option.classList.add('incorrect');
        }
    });

    if (selectedIndex === question.correct) {
        quizScore += 1;
        document.getElementById('quizScore').textContent = quizScore;
    }

    currentQuizIndex++;
    document.getElementById('quizQuestion').textContent = currentQuizIndex + 1;

    setTimeout(() => {
        showQuizQuestion();
    }, 2000);
}

// Notes Functions
function loadNotes() {
    const userNotesKey = `ecoSparkleNotes_${currentUser.id}`;
    notes = JSON.parse(localStorage.getItem(userNotesKey) || '[]');

    displayNotes();
}

function displayNotes(searchTerm = '') {
    const notesList = document.getElementById('notesList');
    let filteredNotes = notes;

    if (searchTerm) {
        filteredNotes = notes.filter(note =>
            note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            note.content.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (filteredNotes.length === 0) {
        notesList.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">No notes found. Create your first note!</p>';
        return;
    }

    notesList.innerHTML = filteredNotes.map(note => `
        <div class="note-card" style="background: #f9fafb; padding: 20px; border-radius: 10px; margin-bottom: 15px; border-left: 4px solid #667eea;">
            <h3 style="margin: 0 0 10px 0; color: #333; font-size: 1.2em;">${note.title}</h3>
            <div style="color: #666; font-size: 0.9em; margin-bottom: 10px;">
                Category: ${note.category.charAt(0).toUpperCase() + note.category.slice(1)} |
                Created: ${new Date(note.createdAt).toLocaleDateString()}
            </div>
            <div style="color: #555; line-height: 1.6;">${note.content.length > 200 ? note.content.substring(0, 200) + '...' : note.content}</div>
            <div style="margin-top: 15px; text-align: right;">
                <button class="btn" onclick="editNote(${note.id})" style="margin-right: 10px; background: #667eea; color: white;">Edit</button>
                <button class="btn" onclick="deleteNote(${note.id})" style="background: #dc2626; color: white;">Delete</button>
            </div>
        </div>
    `).join('');
}

function createNewNote() {
    // Hide notes list and controls
    document.getElementById('notesList').style.display = 'none';
    document.querySelector('.notes-controls').style.display = 'none';

    // Show note editor
    document.getElementById('noteEditor').style.display = 'block';
    document.getElementById('noteEditorContent').value = '';
}

function editNote(noteId) {
    const note = notes.find(n => n.id === noteId);
    if (!note) return;

    currentNoteId = noteId;
    document.getElementById('noteModalTitle').textContent = 'Edit Note';
    document.getElementById('noteTitle').value = note.title;
    document.getElementById('noteContent').value = note.content;
    document.getElementById('noteCategory').value = note.category;
    document.getElementById('noteModal').style.display = 'flex';
}

function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    const category = document.getElementById('noteCategory').value;

    if (!title || !content) {
        alert('Please fill in both title and content.');
        return;
    }

    if (currentNoteId) {
        // Edit existing note
        const noteIndex = notes.findIndex(n => n.id === currentNoteId);
        if (noteIndex !== -1) {
            notes[noteIndex].title = title;
            notes[noteIndex].content = content;
            notes[noteIndex].category = category;
            notes[noteIndex].updatedAt = new Date().toISOString();
        }
    } else {
        // Create new note
        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            category: category,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        notes.push(newNote);
    }

    // Save to localStorage
    const userNotesKey = `ecoSparkleNotes_${currentUser.id}`;
    localStorage.setItem(userNotesKey, JSON.stringify(notes));

    closeNoteModal();
    displayNotes();
}

function deleteNote(noteId) {
    if (confirm('Are you sure you want to delete this note?')) {
        notes = notes.filter(n => n.id !== noteId);
        const userNotesKey = `ecoSparkleNotes_${currentUser.id}`;
        localStorage.setItem(userNotesKey, JSON.stringify(notes));
        displayNotes();
    }
}

function closeNoteModal() {
    document.getElementById('noteModal').style.display = 'none';
    currentNoteId = null;
}

function cancelNoteEditor() {
    // Hide editor and show notes list and controls
    document.getElementById('noteEditor').style.display = 'none';
    document.getElementById('notesList').style.display = 'block';
    document.querySelector('.notes-controls').style.display = 'block';
}

function addNote() {
    const content = document.getElementById('noteEditorContent').value.trim();

    if (!content) {
        alert('Please write something in your note.');
        return;
    }

    // Create title from first part of content
    const title = content.length > 50 ? content.substring(0, 50) + '...' : content;

    const newNote = {
        id: Date.now(),
        title: title,
        content: content,
        category: 'general',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    notes.push(newNote);

    // Save to localStorage
    const userNotesKey = `ecoSparkleNotes_${currentUser.id}`;
    localStorage.setItem(userNotesKey, JSON.stringify(notes));

    // Hide editor and show notes list
    cancelNoteEditor();
    displayNotes();
}

// Search functionality
document.getElementById('noteSearch').addEventListener('input', function(e) {
    displayNotes(e.target.value);
});

// Module Quiz Start Button
document.getElementById('startModuleQuiz').addEventListener('click', startModuleQuiz);

// Logout
function logout() {
    currentUser = null;
    isTeacher = false;
    document.getElementById('mainScreen').style.display = 'none';
    document.getElementById('teacherScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'flex';
}

// Load Student Progress Data
function loadStudentProgressData() {
    const users = JSON.parse(localStorage.getItem('ecoSparkleUsers') || '[]');
    studentsData = users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        points: user.points || 0,
        gamesPlayed: user.gamesPlayed || 0,
        challengesCompleted: user.challengesCompleted || 0,
        grade: user.grade || '1',
        state: user.state || 'Unknown',
        joinedDate: user.joinedDate,
        lastActivity: user.lastActivity || user.joinedDate,
        activityHistory: user.activityHistory || []
    }));

    displayStudentProgressTable();
}

// Display Student Progress Table
function displayStudentProgressTable(filteredStudents = null) {
    const students = filteredStudents || studentsData;
    const tbody = document.getElementById('studentProgressBody');

    tbody.innerHTML = students.map(student => {
        const level = Math.floor(student.points / 100) + 1;
        const progressPercent = Math.min((student.points % 100), 100);
        const lastActivity = new Date(student.lastActivity);
        const now = new Date();
        const daysSinceActivity = Math.floor((now - lastActivity) / (1000 * 60 * 60 * 24));

        let status = 'Active';
        let statusClass = 'badge-active';

        if (daysSinceActivity > 7) {
            status = 'Inactive';
            statusClass = 'badge-inactive';
        } else if (daysSinceActivity > 3) {
            status = 'Less Active';
            statusClass = 'badge-inactive';
        }

        const lastActivityText = daysSinceActivity === 0 ? 'Today' :
                                daysSinceActivity === 1 ? 'Yesterday' :
                                `${daysSinceActivity} days ago`;

        return `
            <tr onclick="showStudentDetails('${student.id}')" style="cursor: pointer;">
                <td>${student.name}</td>
                <td>${student.gamesPlayed}</td>
                <td>${student.challengesCompleted}</td>
                <td>Level ${level}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 60px; height: 8px; background: #e5e7eb; border-radius: 4px;">
                            <div style="width: ${progressPercent}%; height: 100%; background: linear-gradient(90deg, #10b981, #059669); border-radius: 4px;"></div>
                        </div>
                        ${progressPercent}%
                    </div>
                </td>
                <td>${lastActivityText}</td>
                <td><span class="activity-badge ${statusClass}">${status}</span></td>
                <td><button class="btn" onclick="event.stopPropagation(); showStudentDetails('${student.id}')">View Details</button></td>
            </tr>
        `;
    }).join('');
}

// Filter Students
function filterStudents() {
    const filter = document.getElementById('progressFilter').value;
    let filteredStudents = [...studentsData];

    switch(filter) {
        case 'active':
            filteredStudents.sort((a, b) => {
                const aDays = Math.floor((new Date() - new Date(a.lastActivity)) / (1000 * 60 * 60 * 24));
                const bDays = Math.floor((new Date() - new Date(b.lastActivity)) / (1000 * 60 * 60 * 24));
                return aDays - bDays;
            });
            filteredStudents = filteredStudents.slice(0, 10);
            break;
        case 'inactive':
            filteredStudents = filteredStudents.filter(student => {
                const days = Math.floor((new Date() - new Date(student.lastActivity)) / (1000 * 60 * 60 * 24));
                return days > 3;
            });
            break;
        case 'recent':
            filteredStudents = filteredStudents.filter(student => {
                const days = Math.floor((new Date() - new Date(student.joinedDate)) / (1000 * 60 * 60 * 24));
                return days <= 7;
            });
            break;
        case 'highachievers':
            filteredStudents = filteredStudents.filter(student => student.points >= 500);
            break;
    }

    displayStudentProgressTable(filteredStudents);
}

// Search Students
function searchStudents() {
    const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
    const filteredStudents = studentsData.filter(student =>
        student.name.toLowerCase().includes(searchTerm) ||
        student.username.toLowerCase().includes(searchTerm)
    );
    displayStudentProgressTable(filteredStudents);
}

// Refresh Student Data
function refreshStudentData() {
    loadStudentProgressData();
    displayProgressAlerts();
    alert('Student data refreshed!');
}

// Display Progress Alerts
function displayProgressAlerts() {
    const alertsContainer = document.getElementById('alertsContainer');
    const now = new Date();

    const inactiveStudents = studentsData.filter(student => {
        const days = Math.floor((now - new Date(student.lastActivity)) / (1000 * 60 * 60 * 24));
        return days > 3;
    });

    const todayActiveStudents = studentsData.filter(student => {
        const lastActivity = new Date(student.lastActivity);
        return lastActivity.toDateString() === now.toDateString();
    });

    const milestoneStudents = studentsData.filter(student => {
        const progressPercent = student.points % 100;
        return progressPercent >= 90 && progressPercent < 100;
    });

    let alertsHtml = '';

    if (inactiveStudents.length > 0) {
        alertsHtml += `
            <div style="background: #fee2e2; border: 1px solid #fca5a5; border-radius: 10px; padding: 15px; margin-bottom: 15px;">
                <h4 style="color: #dc2626; margin: 0 0 10px 0;">⚠️ Students Needing Attention</h4>
                <p style="margin: 0; color: #991b1b;">${inactiveStudents.length} student(s) haven't been active for more than 3 days.</p>
            </div>
        `;
    }

    if (todayActiveStudents.length > 0) {
        alertsHtml += `
            <div style="background: #d1fae5; border: 1px solid #a7f3d0; border-radius: 10px; padding: 15px; margin-bottom: 15px;">
                <h4 style="color: #059669; margin: 0 0 10px 0;">🎉 Today's Active Students</h4>
                <p style="margin: 0; color: #065f46;">${todayActiveStudents.length} student(s) completed activities today!</p>
            </div>
        `;
    }

    if (milestoneStudents.length > 0) {
        alertsHtml += `
            <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 10px; padding: 15px; margin-bottom: 15px;">
                <h4 style="color: #d97706; margin: 0 0 10px 0;">🏆 Close to Milestones</h4>
                <p style="margin: 0; color: #92400e;">${milestoneStudents.length} student(s) are close to reaching the next level!</p>
            </div>
        `;
    }

    alertsContainer.innerHTML = alertsHtml;
}

// Show Student Details Modal
function showStudentDetails(studentId) {
    const student = studentsData.find(s => s.id == studentId);
    if (!student) return;

    const modal = document.getElementById('studentDetailsModal');
    const content = document.getElementById('studentDetailsContent');

    const level = Math.floor(student.points / 100) + 1;
    const progressPercent = Math.min((student.points % 100), 100);

    // Mock data for detailed view
    const gamesBreakdown = [
        { name: 'Word Search', score: Math.floor(Math.random() * 20) + 5, attempts: Math.floor(Math.random() * 10) + 1 },
        { name: 'Recycling Sort', score: Math.floor(Math.random() * 20) + 5, attempts: Math.floor(Math.random() * 10) + 1 },
        { name: 'Eco Trivia', score: Math.floor(Math.random() * 20) + 5, attempts: Math.floor(Math.random() * 10) + 1 }
    ];

    const challengesBreakdown = [
        { name: 'Plant a Tree', status: 'completed', points: 50 },
        { name: 'Zero Plastic Week', status: 'completed', points: 30 },
        { name: 'Water Conservation', status: 'in-progress', points: 0 }
    ];

    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <!-- Left Column -->
            <div>
                <h3 style="color: #667eea; margin-bottom: 20px;">Points Breakdown</h3>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>Games:</span>
                        <span>${student.gamesPlayed * 10} points</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span>Challenges:</span>
                        <span>${student.challengesCompleted * 25} points</span>
                    </div>
                    <hr style="margin: 15px 0;">
                    <div style="display: flex; justify-content: space-between; font-weight: bold;">
                        <span>Total:</span>
                        <span>${student.points} points</span>
                    </div>
                </div>
            </div>

            <!-- Right Column -->
            <div>
                <h3 style="color: #667eea; margin-bottom: 20px;">Games Progress</h3>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
                    ${gamesBreakdown.map(game => `
                        <div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb;">
                            <div style="font-weight: bold; margin-bottom: 5px;">${game.name}</div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.9em;">
                                <span>Best Score: ${game.score}</span>
                                <span>Attempts: ${game.attempts}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <h3 style="color: #667eea; margin-bottom: 20px;">Challenges Progress</h3>
                <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                    ${challengesBreakdown.map(challenge => `
                        <div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb;">
                            <div style="font-weight: bold; margin-bottom: 5px;">${challenge.name}</div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="color: ${challenge.status === 'completed' ? '#059669' : '#d97706'};">${challenge.status}</span>
                                <span>${challenge.points} points</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <div style="margin-top: 30px;">
            <h3 style="color: #667eea; margin-bottom: 20px;">Activity Timeline</h3>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                <div style="display: flex; align-items: center; margin-bottom: 15px;">
                    <div style="width: 12px; height: 12px; background: #10b981; border-radius: 50%; margin-right: 15px;"></div>
                    <div>
                        <div style="font-weight: bold;">Completed Word Search Game</div>
                        <div style="font-size: 0.9em; color: #666;">2 days ago - Earned 10 points</div>
                    </div>
                </div>
                <div style="display: flex; align-items: center; margin-bottom: 15px;">
                    <div style="width: 12px; height: 12px; background: #10b981; border-radius: 50%; margin-right: 15px;"></div>
                    <div>
                        <div style="font-weight: bold;">Completed "Plant a Tree" Challenge</div>
                        <div style="font-size: 0.9em; color: #666;">5 days ago - Earned 50 points</div>
                    </div>
                </div>
                <div style="display: flex; align-items: center;">
                    <div style="width: 12px; height: 12px; background: #3b82f6; border-radius: 50%; margin-right: 15px;"></div>
                    <div>
                        <div style="font-weight: bold;">Started "Water Conservation" Challenge</div>
                        <div style="font-size: 0.9em; color: #666;">1 week ago</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
}

// Close Student Details Modal
function closeStudentModal() {
    document.getElementById('studentDetailsModal').style.display = 'none';
}

// Generate Report
function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const reportPeriod = document.getElementById('reportPeriod').value;
    const reportContent = document.getElementById('reportContent');

    // Filter students based on period
    let filteredStudents = [...studentsData];
    const now = new Date();

    if (reportPeriod !== 'all') {
        const periodDays = reportPeriod === 'today' ? 1 : reportPeriod === 'week' ? 7 : 30;
        const cutoffDate = new Date(now.getTime() - (periodDays * 24 * 60 * 60 * 1000));

        filteredStudents = studentsData.filter(student => {
            const lastActivity = new Date(student.lastActivity);
            return lastActivity >= cutoffDate;
        });
    }

    let reportHtml = '';

    switch(reportType) {
        case 'performance':
            reportHtml = generatePerformanceReport(filteredStudents, reportPeriod);
            break;
        case 'activity':
            reportHtml = generateActivityReport(filteredStudents, reportPeriod);
            break;
        case 'achievement':
            reportHtml = generateAchievementReport(filteredStudents, reportPeriod);
            break;
        case 'progress':
            reportHtml = generateProgressReport(filteredStudents, reportPeriod);
            break;
    }

    reportContent.innerHTML = reportHtml;
}

// Generate Performance Report
function generatePerformanceReport(students, period) {
    const periodText = period === 'all' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1);

    let html = `
        <h3 style="color: #667eea; margin-bottom: 20px;">📊 Performance Report - ${periodText}</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px;">
    `;

    // Performance metrics
    const avgPoints = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.points, 0) / students.length) : 0;
    const avgGames = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.gamesPlayed, 0) / students.length) : 0;
    const avgChallenges = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.challengesCompleted, 0) / students.length) : 0;
    const highPerformers = students.filter(s => s.points >= 500).length;

    html += `
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">📈</div>
            <div style="font-size: 1.5em; font-weight: bold;">${avgPoints}</div>
            <div>Average Points</div>
        </div>
        <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">🎮</div>
            <div style="font-size: 1.5em; font-weight: bold;">${avgGames}</div>
            <div>Average Games Played</div>
        </div>
        <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">🏆</div>
            <div style="font-size: 1.5em; font-weight: bold;">${highPerformers}</div>
            <div>High Performers (500+ pts)</div>
        </div>
        <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">🌍</div>
            <div style="font-size: 1.5em; font-weight: bold;">${avgChallenges}</div>
            <div>Average Challenges</div>
        </div>
    </div>

    <h4 style="color: #667eea; margin-bottom: 15px;">Student Performance Details</h4>
    <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
        <table style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="background: #667eea; color: white;">
                    <th style="padding: 10px; text-align: left;">Student</th>
                    <th style="padding: 10px; text-align: left;">Points</th>
                    <th style="padding: 10px; text-align: left;">Games</th>
                    <th style="padding: 10px; text-align: left;">Challenges</th>
                    <th style="padding: 10px; text-align: left;">Performance Level</th>
                </tr>
            </thead>
            <tbody>
    `;

    students.forEach(student => {
        const level = Math.floor(student.points / 100) + 1;
        const performance = student.points >= 500 ? 'Excellent' : student.points >= 300 ? 'Good' : student.points >= 100 ? 'Average' : 'Needs Improvement';
        const color = performance === 'Excellent' ? '#059669' : performance === 'Good' ? '#d97706' : performance === 'Average' ? '#7c3aed' : '#dc2626';

        html += `
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${student.name}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${student.points}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${student.gamesPlayed}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${student.challengesCompleted}</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><span style="color: ${color}; font-weight: bold;">${performance}</span></td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    </div>
    `;

    return html;
}

// Generate Activity Report
function generateActivityReport(students, period) {
    const periodText = period === 'all' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1);

    let html = `
        <h3 style="color: #667eea; margin-bottom: 20px;">📅 Activity Report - ${periodText}</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
    `;

    // Activity summary
    const totalActivities = students.reduce((sum, s) => sum + (s.activityHistory ? s.activityHistory.length : 0), 0);
    const activeStudents = students.filter(s => {
        const days = Math.floor((new Date() - new Date(s.lastActivity)) / (1000 * 60 * 60 * 24));
        return days <= 1;
    }).length;

    html += `
        <div>
            <h4 style="color: #667eea; margin-bottom: 15px;">Activity Summary</h4>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>Total Activities:</span>
                    <span style="font-weight: bold;">${totalActivities}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>Active Students Today:</span>
                    <span style="font-weight: bold; color: #059669;">${activeStudents}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span>Students with Activity:</span>
                    <span style="font-weight: bold;">${students.length}</span>
                </div>
            </div>
        </div>

        <div>
            <h4 style="color: #667eea; margin-bottom: 15px;">Recent Activities</h4>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px; max-height: 300px; overflow-y: auto;">
    `;

    // Collect and sort recent activities
    const allActivities = [];
    students.forEach(student => {
        if (student.activityHistory) {
            student.activityHistory.forEach(activity => {
                allActivities.push({
                    ...activity,
                    studentName: student.name
                });
            });
        }
    });

    const recentActivities = allActivities
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 10);

    if (recentActivities.length === 0) {
        html += '<p style="text-align: center; color: #666;">No recent activities</p>';
    } else {
        recentActivities.forEach(activity => {
            html += `
                <div style="display: flex; align-items: center; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb;">
                    <div style="width: 12px; height: 12px; background: #10b981; border-radius: 50%; margin-right: 15px; flex-shrink: 0;"></div>
                    <div style="flex: 1;">
                        <div style="font-weight: bold; font-size: 0.9em;">${activity.studentName}</div>
                        <div style="font-size: 0.8em; color: #666;">${activity.description}</div>
                        <div style="font-size: 0.7em; color: #999;">${new Date(activity.timestamp).toLocaleString()}</div>
                    </div>
                </div>
            `;
        });
    }

    html += `
            </div>
        </div>
    </div>
    `;

    return html;
}

// Generate Achievement Report
function generateAchievementReport(students, period) {
    const periodText = period === 'all' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1);

    let html = `
        <h3 style="color: #667eea; margin-bottom: 20px;">🏆 Achievement Report - ${periodText}</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px;">
    `;

    // Achievement stats
    const totalGames = students.reduce((sum, s) => sum + s.gamesPlayed, 0);
    const totalChallenges = students.reduce((sum, s) => sum + s.challengesCompleted, 0);
    const highAchievers = students.filter(s => s.points >= 1000).length;
    const completedAllChallenges = students.filter(s => s.challengesCompleted >= 5).length;

    html += `
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">🎮</div>
            <div style="font-size: 1.5em; font-weight: bold;">${totalGames}</div>
            <div>Total Games Completed</div>
        </div>
        <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">🌍</div>
            <div style="font-size: 1.5em; font-weight: bold;">${totalChallenges}</div>
            <div>Total Challenges Completed</div>
        </div>
        <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">⭐</div>
            <div style="font-size: 1.5em; font-weight: bold;">${highAchievers}</div>
            <div>High Achievers (1000+ pts)</div>
        </div>
        <div style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); padding: 20px; border-radius: 10px; color: white;">
            <div style="font-size: 2em; margin-bottom: 10px;">🏅</div>
            <div style="font-size: 1.5em; font-weight: bold;">${completedAllChallenges}</div>
            <div>Challenge Masters (5+ challenges)</div>
        </div>
    </div>

    <h4 style="color: #667eea; margin-bottom: 15px;">Achievement Breakdown</h4>
    <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
        <table style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="background: #667eea; color: white;">
                    <th style="padding: 10px; text-align: left;">Achievement</th>
                    <th style="padding: 10px; text-align: left;">Students</th>
                    <th style="padding: 10px; text-align: left;">Percentage</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">Played at least 1 game</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.filter(s => s.gamesPlayed >= 1).length}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.length > 0 ? Math.round((students.filter(s => s.gamesPlayed >= 1).length / students.length) * 100) : 0}%</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">Completed at least 1 challenge</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.filter(s => s.challengesCompleted >= 1).length}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.length > 0 ? Math.round((students.filter(s => s.challengesCompleted >= 1).length / students.length) * 100) : 0}%</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">Earned 500+ points</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.filter(s => s.points >= 500).length}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.length > 0 ? Math.round((students.filter(s => s.points >= 500).length / students.length) * 100) : 0}%</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">Reached Level 5+</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.filter(s => Math.floor(s.points / 100) + 1 >= 5).length}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${students.length > 0 ? Math.round((students.filter(s => Math.floor(s.points / 100) + 1 >= 5).length / students.length) * 100) : 0}%</td>
                </tr>
            </tbody>
        </table>
    </div>
    `;

    return html;
}

// Generate Progress Report
function generateProgressReport(students, period) {
    const periodText = period === 'all' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1);

    let html = `
        <h3 style="color: #667eea; margin-bottom: 20px;">📈 Progress Trends - ${periodText}</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
    `;

    // Progress trends
    const gradeProgress = {};
    students.forEach(student => {
        const grade = student.grade;
        if (!gradeProgress[grade]) {
            gradeProgress[grade] = { count: 0, totalPoints: 0, totalGames: 0, totalChallenges: 0 };
        }
        gradeProgress[grade].count++;
        gradeProgress[grade].totalPoints += student.points;
        gradeProgress[grade].totalGames += student.gamesPlayed;
        gradeProgress[grade].totalChallenges += student.challengesCompleted;
    });

    html += `
        <div>
            <h4 style="color: #667eea; margin-bottom: 15px;">Progress by Grade</h4>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
    `;

    Object.keys(gradeProgress).sort().forEach(grade => {
        const data = gradeProgress[grade];
        const avgPoints = Math.round(data.totalPoints / data.count);
        const avgGames = Math.round(data.totalGames / data.count);
        const avgChallenges = Math.round(data.totalChallenges / data.count);

        html += `
            <div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb;">
                <div style="font-weight: bold; margin-bottom: 5px;">Grade ${grade} (${data.count} students)</div>
                <div style="display: flex; justify-content: space-between; font-size: 0.9em;">
                    <span>Avg Points: ${avgPoints}</span>
                    <span>Avg Games: ${avgGames}</span>
                    <span>Avg Challenges: ${avgChallenges}</span>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>

        <div>
            <h4 style="color: #667eea; margin-bottom: 15px;">Engagement Levels</h4>
            <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
    `;

    const engagementLevels = {
        'Highly Engaged': students.filter(s => s.points >= 500 && s.gamesPlayed >= 5).length,
        'Moderately Engaged': students.filter(s => s.points >= 200 && s.points < 500).length,
        'Low Engagement': students.filter(s => s.points < 200).length
    };

    Object.entries(engagementLevels).forEach(([level, count]) => {
        const percentage = students.length > 0 ? Math.round((count / students.length) * 100) : 0;
        const color = level === 'Highly Engaged' ? '#059669' : level === 'Moderately Engaged' ? '#d97706' : '#dc2626';

        html += `
            <div style="margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>${level}</span>
                    <span style="font-weight: bold; color: ${color};">${count} (${percentage}%)</span>
                </div>
                <div style="width: 100%; height: 8px; background: #e5e7eb; border-radius: 4px;">
                    <div style="width: ${percentage}%; height: 100%; background: ${color}; border-radius: 4px;"></div>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    </div>

    <div style="margin-top: 30px;">
        <h4 style="color: #667eea; margin-bottom: 15px;">Top Progressing Students</h4>
        <div style="background: #f9fafb; padding: 20px; border-radius: 10px;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #667eea; color: white;">
                        <th style="padding: 10px; text-align: left;">Student</th>
                        <th style="padding: 10px; text-align: left;">Current Level</th>
                        <th style="padding: 10px; text-align: left;">Progress to Next</th>
                        <th style="padding: 10px; text-align: left;">Engagement</th>
                    </tr>
                </thead>
                <tbody>
    `;

    students
        .sort((a, b) => b.points - a.points)
        .slice(0, 10)
        .forEach(student => {
            const level = Math.floor(student.points / 100) + 1;
            const progressToNext = student.points % 100;
            const engagement = student.points >= 500 ? 'High' : student.points >= 200 ? 'Medium' : 'Low';
            const color = engagement === 'High' ? '#059669' : engagement === 'Medium' ? '#d97706' : '#dc2626';

            html += `
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${student.name}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">Level ${level}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 60px; height: 8px; background: #e5e7eb; border-radius: 4px;">
                                <div style="width: ${progressToNext}%; height: 100%; background: #10b981; border-radius: 4px;"></div>
                            </div>
                            ${progressToNext}/100
                        </div>
                    </td>
                    <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><span style="color: ${color}; font-weight: bold;">${engagement}</span></td>
                </tr>
            `;
        });

    html += `
                </tbody>
            </table>
        </div>
    </div>
    `;

    return html;
}

// Export Report
function exportReport() {
    const reportType = document.getElementById('reportType').value;
    const reportPeriod = document.getElementById('reportPeriod').value;
    const reportContent = document.getElementById('reportContent');

    // Create CSV content
    let csvContent = '';

    switch(reportType) {
        case 'performance':
            csvContent = 'Student Name,Points,Games Played,Challenges Completed,Performance Level\n';
            studentsData.forEach(student => {
                const level = Math.floor(student.points / 100) + 1;
                const performance = student.points >= 500 ? 'Excellent' : student.points >= 300 ? 'Good' : student.points >= 100 ? 'Average' : 'Needs Improvement';
                csvContent += `${student.name},${student.points},${student.gamesPlayed},${student.challengesCompleted},${performance}\n`;
            });
            break;
        case 'activity':
            csvContent = 'Student Name,Activity Type,Description,Timestamp\n';
            studentsData.forEach(student => {
                if (student.activityHistory) {
                    student.activityHistory.forEach(activity => {
                        csvContent += `${student.name},${activity.type},${activity.description},${activity.timestamp}\n`;
                    });
                }
            });
            break;
        case 'achievement':
            csvContent = 'Student Name,Total Points,Games Completed,Challenges Completed,Achievement Level\n';
            studentsData.forEach(student => {
                const achievement = student.points >= 1000 ? 'Master' : student.points >= 500 ? 'Expert' : student.points >= 200 ? 'Advanced' : 'Beginner';
                csvContent += `${student.name},${student.points},${student.gamesPlayed},${student.challengesCompleted},${achievement}\n`;
            });
            break;
        case 'progress':
            csvContent = 'Student Name,Grade,Points,Level,Engagement\n';
            studentsData.forEach(student => {
                const level = Math.floor(student.points / 100) + 1;
                const engagement = student.points >= 500 ? 'High' : student.points >= 200 ? 'Medium' : 'Low';
                csvContent += `${student.name},${student.grade},${student.points},${level},${engagement}\n`;
            });
            break;
    }

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${reportType}_report_${reportPeriod}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert('Report exported successfully!');
}