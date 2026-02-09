const tricksData = [
    // --- MATHEMATICS (High Level: JEE/12th) ---
    {
        id: 1,
        title: "Integration by Parts Killer",
        exam: "JEE / 12th Board",
        category: "Maths",
        tagline: "DI Method (Bernoulli's Rule)",
        problem: "∫ x³ * e²ˣ dx",
        traditional: "Apply UV rule 3 times. Lengthy calculation.",
        antigravity: "DI Method: \n1. Differentiate x³ -> 3x² -> 6x -> 6 -> 0 \n2. Integrate e²ˣ -> e²ˣ/2 -> e²ˣ/4 -> e²ˣ/8 -> e²ˣ/16 \n3. Multiply diagonals with (+ - + -) signs.\nAnswer: e²ˣ/2(x³ - 3x²/2 + 6x/4 - 6/8)",
        timeSave: "3 mins -> 30 secs"
    },
    {
        id: 4,
        title: "L'Hospital's Rule (0/0 Form)",
        exam: "JEE Main / NDA",
        category: "Maths",
        tagline: "Differentiate num & den.",
        problem: "lim(x->0) (sin x - x) / x³",
        traditional: "Series expansion. 1/6 coeff check.",
        antigravity: "Diff Numerator: cos x - 1\nDiff Denominator: 3x²\nStill 0/0? Diff again: -sin x / 6x -> -cos x / 6 -> -1/6.",
        timeSave: "2 mins -> 20 secs"
    },
    {
        id: 6,
        title: "Matrix Inverse shortcut (2x2)",
        exam: "Linear Algebra",
        category: "Maths",
        tagline: "Swap & Sign.",
        problem: "Inverse of [[4, 7], [2, 6]]",
        traditional: "Adjoint matrix, determinant, transpose...",
        antigravity: "1. Swap main diagonal (4,6 -> 6,4). \n2. Change sign of off-diagonal (7,2 -> -7,-2). \n3. Divide by det(24-14=10).",
        timeSave: "2 mins -> 15 secs"
    },
    {
        id: 11,
        title: "Partial Fractions (Heaviside Cover-up)",
        exam: "JEE / Calculus",
        category: "Maths",
        tagline: "Cover & Solve.",
        problem: "Integrate 1/((x-1)(x-2))",
        traditional: "Let A/(x-1) + B/(x-2)... solve for A, B.",
        antigravity: "To find A (under x-1): Cover (x-1), put x=1 in rest -> 1/(1-2) = -1.\nTo find B (under x-2): Cover (x-2), put x=2 in rest -> 1/(2-1) = 1.\nAns: -1/(x-1) + 1/(x-2).",
        timeSave: "2 mins -> 10 secs"
    },
    {
        id: 12,
        title: "Vector Cross Product",
        exam: "JEE / Physics",
        category: "Maths",
        tagline: "Determinant Trick.",
        problem: "A = 2i+3j+k, B = i-j+2k. Find A x B.",
        traditional: "Cycle rule i->j->k.",
        antigravity: "Write i j k top row. 2 3 1 middle. 1 -1 2 bottom.\ni(6 - (-1)) - j(4 - 1) + k(-2 - 3)\n= 7i - 3j - 5k.",
        timeSave: "1.5 mins -> 30 secs"
    },
    {
        id: 13,
        title: "Definite Integral (King's Property)",
        exam: "JEE Main",
        category: "Maths",
        tagline: "I = I -> 2I.",
        problem: "∫(0 to π/2) sin(x) / (sin(x)+cos(x)) dx",
        traditional: "Complex substitution.",
        antigravity: "Replace x with (π/2 - x). Function remains same denominator, numerator becomes cos(x).\nAdd both Integrals 2I = ∫ 1 dx = [x] from 0 to π/2.\n2I = π/2 => I = π/4.",
        timeSave: "3 mins -> 20 secs"
    },

    // --- PHYSICS (NEET/JEE) ---
    {
        id: 5,
        title: "Projectile Max Range",
        exam: "NEET / Physics",
        category: "Physics",
        tagline: "Angle is Key.",
        problem: "Ball thrown at speed u. Max horizontal range?",
        traditional: "R = u²sin(2θ)/g. Differentiate for max...",
        antigravity: "Range is MAX at 45°. \nJust put θ=45. sin(90)=1. \nR_max = u²/g.",
        timeSave: "1 min -> 5 secs"
    },
    {
        id: 10,
        title: "Mirror Formula Sign Convention",
        exam: "NEET / Physics",
        category: "Physics",
        tagline: "Concave = Cavity (In/Negative).",
        problem: "Focal length of Concave Mirror.",
        traditional: "Thinking hard about cartesian plane.",
        antigravity: "ConCAVE = Cave = Go inside = Negative (-). \nConVEX = Flex = Out = Positive (+). \nU is always negative.",
        timeSave: "Thinking Time -> Instant"
    },
    {
        id: 14,
        title: "Current Divider Rule",
        exam: "NEET / Auto",
        category: "Physics",
        tagline: "Opposite Resistance.",
        problem: "Current I splits into R1 and R2. Find I1.",
        traditional: "Find V=IReq, then I1=V/R1.",
        antigravity: "I1 = I_total * (R2 / (R1+R2)). \nCurrent loves the path of LEAST resistance.",
        timeSave: "1 min -> 15 secs"
    },
    {
        id: 15,
        title: "Moment of Inertia (Parallel Axis)",
        exam: "JEE / Physics",
        category: "Physics",
        tagline: "Shift + Md².",
        problem: "MI of Disc about tangent perp to plane.",
        traditional: "Integration from scratch.",
        antigravity: "I_com = MR²/2. \nI_tangent = I_com + Md² (d=R).\n= MR²/2 + MR² = 3/2 MR².",
        timeSave: "2 mins -> 20 secs"
    },
    {
        id: 16,
        title: "Carnot Engine Efficiency",
        exam: "Thermodynamics",
        category: "Physics",
        tagline: "1 - Tc/Th.",
        problem: "Efficiency if Sink=300K, Source=600K.",
        traditional: "Q2/Q1 ratios...",
        antigravity: "Efficiency = 1 - (Lower Temp / Higher Temp).\n= 1 - (300/600) = 1 - 0.5 = 50%.",
        timeSave: "40 secs -> 5 secs"
    },

    // --- SPEED MATH / SSC / BANKING ---
    {
        id: 2,
        title: "Magic Triplet (Pythagoras)",
        exam: "SSC CGL / RRB",
        category: "Maths",
        tagline: "Don't calculate hypotenuse.",
        problem: "Right triangle sides: 20, 21. Find Hypotenuse.",
        traditional: "√(20² + 21²) = √(400 + 441) = √841 = 29",
        antigravity: "Odd Number Rule:\nSmallest side 20 isn't odd. Divide by 2 -> 10.\nOnly 10 (even)? Look for triplet family m²-1, 2m, m²+1? No.\nJust memorize: 20-21-29 is a standard primitive triplet.",
        timeSave: "40 secs -> 2 secs"
    },
    {
        id: 3,
        title: "11 Multiplication Hack",
        exam: "Bank PO / CSAT",
        category: "Speed Math",
        tagline: "Add neighbors.",
        problem: "1234 × 11",
        traditional: "Long multiplication.",
        antigravity: "1. Write first digit (1). \n2. Add neighbors: 1+2=3, 2+3=5, 3+4=7. \n3. Write last digit (4). \nResult: 13574",
        timeSave: "10 secs -> 2 secs"
    },
    {
        id: 7,
        title: "Cube Root of Perfect Cubes",
        exam: "Bank Clerk",
        category: "Speed Math",
        tagline: "Last digit tells all.",
        problem: "∛39304",
        traditional: "Prime factorization method.",
        antigravity: "1. Last digit 4 -> Root ends in 4. \n2. Ignore last 3 digits (304). \n3. Nearest cube below 39 is 3³=27. \nAnswer: 34.",
        timeSave: "1 min -> 5 secs"
    },
    {
        id: 9,
        title: "Compound Interest (2 Years)",
        exam: "SSC CGL",
        category: "Speed Math",
        tagline: "Successive Percentage.",
        problem: "CI on 1000 at 10% for 2 years.",
        traditional: "A = P(1+r/100)^t formula.",
        antigravity: "Net Rate = x + y + (xy/100) \n10 + 10 + 1 = 21%. \n21% of 1000 = 210.",
        timeSave: "45 secs -> 10 secs"
    },
    {
        id: 17,
        title: "Square of Number ending in 5",
        exam: "General Math",
        category: "Speed Math",
        tagline: "Next number multiply.",
        problem: "Square of 85",
        traditional: "85 * 85 long multiplication.",
        antigravity: "1. Last part is always 25. \n2. First part is 8 * (8+1) = 8*9 = 72. \nAnswer: 7225.",
        timeSave: "20 secs -> 3 secs"
    },
    {
        id: 18,
        title: "Multiply numbers close to 100",
        exam: "CAT / GMAT",
        category: "Speed Math",
        tagline: "Deficit Method.",
        problem: "98 * 97",
        traditional: "Long multiplication.",
        antigravity: "98 is (-2) from 100. 97 is (-3). \n1. 98 - 3 = 95 (First part). \n2. (-2)*(-3) = 06 (Last part). \nAnswer: 9506.",
        timeSave: "30 secs -> 5 secs"
    },
    {
        id: 19,
        title: "Percentage Split",
        exam: "Data Interpretation",
        category: "Speed Math",
        tagline: "Break it down.",
        problem: "51% of 4200",
        traditional: "0.51 * 4200 calculation.",
        antigravity: "50% = 2100. \n1% = 42. \nTotal = 2100 + 42 = 2142.",
        timeSave: "20 secs -> 4 secs"
    },
    {
        id: 20,
        title: "Digital Sum Verification",
        exam: "All Exams",
        category: "Speed Math",
        tagline: "Check answer without solving.",
        problem: "Is 123 * 456 = 56088?",
        traditional: "Full multiplication.",
        antigravity: "Sum digits: 1+2+3=6. 4+5+6=15->6. \nLHS: 6*6=36->9. \nRHS: 5+6+0+8+8=27->9. \nMatch! Likely correct.",
        timeSave: "30 secs -> 5 secs"
    },

    // --- CHEMISTRY ---
    {
        id: 8,
        title: "Bond Order Formula",
        exam: "Chemistry (JEE/NEET)",
        category: "Science",
        tagline: "Electron Count Hack.",
        problem: "Bond Order of O2+ (15e-)",
        traditional: "MO Theory Diagram drawing...",
        antigravity: "Standard 14e- = Bond Order 3. \nFor every +1 or -1 electron from 14, subtract 0.5. \nO2+ is 15e (1 extra). 3 - 0.5 = 2.5.",
        timeSave: "2 mins -> 10 secs"
    },
    {
        id: 21,
        title: "Hybridization Calculator",
        exam: "Chemistry",
        category: "Science",
        tagline: "V + M - C + A",
        problem: "Hybridization of SO4(2-)",
        traditional: "Drawing Lewis structure.",
        antigravity: "H = 1/2 [Valence(S) + Monovalent(0) - Cation + Anion(2)]. \n= 1/2 [6 + 0 - 0 + 2] = 4 -> sp3.",
        timeSave: "1 min -> 15 secs"
    },
    {
        id: 22,
        title: "Periodic Table Magic Numbers",
        exam: "Chemistry",
        category: "Science",
        tagline: "2, 8, 8, 18, 18, 32",
        problem: "Atomic number of element below Iodine (53).",
        traditional: "Memorizing whole table.",
        antigravity: "Iodine is Group 17, Period 5. \nNext period jump adds +32 (Lanthanides included). \n53 + 32 = 85 (Astatine).",
        timeSave: "30 secs -> 5 secs"
    },

    // --- ALGORITHMS / CS (Bonus) ---
    {
        id: 23,
        title: "Binary to Decimal",
        exam: "CS / Digital Logic",
        category: "Tech",
        tagline: "Doubling Method.",
        problem: "Convert 1101 to Decimal.",
        traditional: "1*2^3 + 1*2^2...",
        antigravity: "Start 0. Read Left to Right. \nDouble previous, add bit. \n0->1, 1->(2+1)=3, 3->(6+0)=6, 6->(12+1)=13.",
        timeSave: "20 secs -> 5 secs"
    },
    {
        id: 24,
        title: "Total Handshakes",
        exam: "Combinatorics",
        category: "Maths",
        tagline: "n(n-1)/2",
        problem: "10 people shake hands with each other once.",
        traditional: "Drawing lines...",
        antigravity: "10 people * 9 others / 2 (unique pair). \n10*9/2 = 45.",
        timeSave: "20 secs -> 2 secs"
    },
    {
        id: 25,
        title: "Calendar Day Trick",
        exam: "Aptitude",
        category: "Speed Math",
        tagline: "Odd days code.",
        problem: "What day was 1 Jan 2007 if 1 Jan 2006 was Sun?",
        traditional: "Long calculation.",
        antigravity: "Normal year = +1 day. Leap year = +2 days. \n2006 is normal. \nSunday + 1 = Monday.",
        timeSave: "15 secs -> 2 secs"
    },
    // --- IMPORTED TRICKS (TheShortcutMaths) ---
    {
        id: 26,
        title: "Multiply by 5",
        exam: "Basic Arithmetic",
        category: "Speed Math",
        tagline: "Halve and add 0.",
        problem: "248 * 5",
        traditional: "Long multiplication.",
        antigravity: "1. Half of 248 = 124.\n2. Add zero -> 1240.",
        timeSave: "10 secs -> 2 secs"
    },
    {
        id: 27,
        title: "Multiplying by 25",
        exam: "Basic Arithmetic",
        category: "Speed Math",
        tagline: "Divide by 4, add 00.",
        problem: "36 * 25",
        traditional: "Long multiplication.",
        antigravity: "1. 36 / 4 = 9.\n2. Add two zeros -> 900.",
        timeSave: "15 secs -> 3 secs"
    },
    {
        id: 28,
        title: "Multiplying numbers near 100",
        exam: "Speed Math",
        category: "Maths",
        tagline: "(100-a)(100-b)",
        problem: "97 * 96",
        traditional: "Long multiplication.",
        antigravity: "Base 100.\n97(-3), 96(-4).\n1. 97-4 = 93.\n2. (-3)*(-4) = 12.\nAnswer: 9312.",
        timeSave: "20 secs -> 5 secs"
    },
    {
        id: 29,
        title: "Square of Number ending in 1",
        exam: "Number System",
        category: "Speed Math",
        tagline: "Add, Drop, Add 21?",
        problem: "51^2",
        traditional: "51*51",
        antigravity: "(50+1)^2 = 2500 + 100 + 1 = 2601.",
        timeSave: "15 secs -> 5 secs"
    },
    {
        id: 30,
        title: "Divide by 5",
        exam: "Basic Arithmetic",
        category: "Speed Math",
        tagline: "Double and Decimal.",
        problem: "235 / 5",
        traditional: "Long division.",
        antigravity: "1. Double 235 -> 470.\n2. Move decimal left -> 47.0.",
        timeSave: "10 secs -> 2 secs"
    },
    {
        id: 31,
        title: "Successive Percentage Change",
        exam: "Percentage",
        category: "Maths",
        tagline: "a + b + ab/100",
        problem: "Price +10%, then +20%. Net change?",
        traditional: "100 -> 110 -> 132.",
        antigravity: "10 + 20 + (200/100) = 30 + 2 = 32%.",
        timeSave: "20 secs -> 5 secs"
    },
    {
        id: 32,
        title: "Time & Work Efficiency",
        exam: "Time & Work",
        category: "Maths",
        tagline: "Efficiency is Inverse of Time.",
        problem: "A takes 10 days, B takes 20 days. Ratio of Work?",
        traditional: "Calculating individual rates.",
        antigravity: "Time Ratio A:B = 1:2.\nEfficiency Ratio A:B = 2:1.",
        timeSave: "10 secs -> 2 secs"
    },
    {
        id: 33,
        title: "Check Divisibility by 4",
        exam: "Number System",
        category: "Speed Math",
        tagline: "Last 2 digits.",
        problem: "Is 123456 divisible by 4?",
        traditional: "Full division.",
        antigravity: "Check last two digits (56).\n56/4 = 14. Yes, it is divisible.",
        timeSave: "10 secs -> 2 secs"
    },
    {
        id: 34,
        title: "Simple Average",
        exam: "Averages",
        category: "Maths",
        tagline: "Assume Mean Method.",
        problem: "Avg of 42, 45, 48, 50, 55",
        traditional: "Sum all / 5.",
        antigravity: "Assume 50.\n-8, -5, -2, 0, +5.\nSum diffs: -10.\nAvg diff: -2.\nFinal Avg: 50 - 2 = 48.",
        timeSave: "30 secs -> 10 secs"
    },
    {
        id: 35,
        title: "Profit % Calculation",
        exam: "Profit Loss",
        category: "Commercial Math",
        tagline: "Profit/CP * 100",
        problem: "CP=40, SP=50. Profit %?",
        traditional: "Formula application.",
        antigravity: "Profit = 10.\n10/40 = 1/4 = 25%.",
        timeSave: "15 secs -> 3 secs"
    }
];
