
// ============================================
// AI QUIZ BUILDER — 100 QUESTION EDITION
// ALL 100 QUESTIONS ARE ASKED
// ============================================

(() => {
    "use strict";

    const questionBank = [
        ["Which planet is known as the Red Planet?", ["Earth","Mars","Jupiter","Venus"], 1, "Mars appears reddish because of iron-rich dust."],
        ["What is the largest ocean on Earth?", ["Atlantic","Indian","Pacific","Arctic"], 2, "The Pacific is Earth's largest ocean."],
        ["What does CPU stand for?", ["Central Processing Unit","Computer Power Utility","Central Program User","Core Processing Upgrade"], 0, "CPU means Central Processing Unit."],
        ["Which gas do plants absorb?", ["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], 2, "Plants absorb carbon dioxide during photosynthesis."],
        ["How many sides does a hexagon have?", ["Five","Six","Seven","Eight"], 1, "A hexagon has six sides."],
        ["What is the capital of Japan?", ["Seoul","Beijing","Tokyo","Bangkok"], 2, "Tokyo is Japan's capital."],
        ["Which animal is the largest mammal?", ["Elephant","Blue whale","Giraffe","Polar bear"], 1, "The blue whale is the largest mammal."],
        ["What is H2O commonly known as?", ["Salt","Oxygen","Water","Hydrogen"], 2, "H2O is the chemical formula for water."],
        ["Which language styles web pages?", ["HTML","CSS","Python","SQL"], 1, "CSS controls the appearance of web pages."],
        ["How many continents are there?", ["Five","Six","Seven","Eight"], 2, "There are seven commonly recognised continents."],
        ["Which star is closest to Earth?", ["Sirius","The Sun","Polaris","Vega"], 1, "The Sun is our nearest star."],
        ["What is the freezing point of water in Celsius?", ["0°C","10°C","32°C","100°C"], 0, "Water freezes at 0°C under standard conditions."],
        ["Which instrument has black and white keys?", ["Guitar","Violin","Piano","Flute"], 2, "A piano has black and white keys."],
        ["What is the largest land animal?", ["Rhinoceros","African elephant","Hippopotamus","Giraffe"], 1, "The African elephant is the largest land animal."],
        ["Which organ pumps blood?", ["Brain","Heart","Liver","Lungs"], 1, "The heart pumps blood around the body."],
        ["What is the capital of France?", ["Madrid","Rome","Paris","Berlin"], 2, "Paris is the capital of France."],
        ["How many legs does a spider have?", ["Six","Eight","Ten","Twelve"], 1, "Spiders have eight legs."],
        ["Which planet has famous rings?", ["Mars","Saturn","Mercury","Earth"], 1, "Saturn is famous for its ring system."],
        ["What is the opposite of ancient?", ["Old","Historic","Modern","Past"], 2, "Modern means belonging to recent times."],
        ["Which material is attracted to a magnet?", ["Wood","Plastic","Iron","Glass"], 2, "Iron is a magnetic material."],
        ["What is 12 × 12?", ["124","144","132","154"], 1, "12 multiplied by 12 equals 144."],
        ["Which country has the pyramids of Giza?", ["Greece","Egypt","Mexico","India"], 1, "The pyramids of Giza are in Egypt."],
        ["What is the main language spoken in Brazil?", ["Spanish","Portuguese","French","Italian"], 1, "Portuguese is Brazil's official language."],
        ["Which bird is associated with peace?", ["Eagle","Dove","Crow","Falcon"], 1, "The dove is a traditional symbol of peace."],
        ["How many minutes are in one hour?", ["30","45","60","90"], 2, "One hour contains 60 minutes."],
        ["What is the hardest natural substance?", ["Gold","Iron","Diamond","Quartz"], 2, "Diamond is the hardest naturally occurring mineral."],
        ["Which planet is closest to the Sun?", ["Venus","Earth","Mercury","Mars"], 2, "Mercury is closest to the Sun."],
        ["What is the capital of Italy?", ["Venice","Rome","Milan","Naples"], 1, "Rome is Italy's capital."],
        ["Which part of a plant absorbs water?", ["Flower","Leaves","Roots","Stem"], 2, "Roots absorb water and minerals from soil."],
        ["How many colours are traditionally named in a rainbow?", ["Five","Six","Seven","Eight"], 2, "A rainbow is traditionally described as having seven colours."],
        ["Which animal can change its colour?", ["Cheetah","Chameleon","Wolf","Rabbit"], 1, "Chameleons are known for changing colour."],
        ["What is the largest planet in our solar system?", ["Earth","Saturn","Jupiter","Neptune"], 2, "Jupiter is the largest planet."],
        ["Which device measures temperature?", ["Barometer","Thermometer","Compass","Ruler"], 1, "A thermometer measures temperature."],
        ["What is 100 divided by 4?", ["20","25","40","50"], 1, "100 divided by 4 equals 25."],
        ["Which ocean lies between Africa and Australia?", ["Atlantic","Pacific","Indian","Arctic"], 2, "The Indian Ocean lies between Africa and Australia."],
        ["Which animal is known as man's best friend?", ["Cat","Dog","Horse","Rabbit"], 1, "Dogs are commonly called man's best friend."],
        ["What is the chemical symbol for gold?", ["Ag","Au","Fe","Go"], 1, "Au is the chemical symbol for gold."],
        ["Which season comes after summer?", ["Spring","Winter","Autumn","Summer"], 2, "Autumn follows summer."],
        ["How many players are on a football team on the pitch?", ["9","10","11","12"], 2, "A standard football team has 11 players on the pitch."],
        ["What is the capital of Germany?", ["Munich","Hamburg","Berlin","Frankfurt"], 2, "Berlin is Germany's capital."],
        ["Which planet has the Great Red Spot?", ["Mars","Jupiter","Venus","Neptune"], 1, "Jupiter's Great Red Spot is a giant storm."],
        ["What do bees collect from flowers?", ["Sand","Nectar","Leaves","Wood"], 1, "Bees collect nectar from flowers."],
        ["Which shape has three sides?", ["Square","Triangle","Pentagon","Circle"], 1, "A triangle has three sides."],
        ["What is the largest hot desert?", ["Gobi","Sahara","Kalahari","Mojave"], 1, "The Sahara is the largest hot desert."],
        ["Which metal is liquid at room temperature?", ["Iron","Mercury","Copper","Aluminium"], 1, "Mercury is liquid at typical room temperature."],
        ["What is the capital of Spain?", ["Lisbon","Barcelona","Madrid","Seville"], 2, "Madrid is Spain's capital."],
        ["Which animal is the tallest in the world?", ["Elephant","Giraffe","Ostrich","Camel"], 1, "The giraffe is the tallest living land animal."],
        ["What does HTML stand for?", ["HyperText Markup Language","HighText Machine Language","Hyper Transfer Main Link","Home Tool Markup Language"], 0, "HTML means HyperText Markup Language."],
        ["How many days are in a leap year?", ["364","365","366","367"], 2, "A leap year has 366 days."],
        ["Which gas do humans need to breathe?", ["Carbon dioxide","Oxygen","Helium","Methane"], 1, "Humans need oxygen for cellular respiration."],
        ["What is the smallest prime number?", ["0","1","2","3"], 2, "Two is the smallest prime number."],
        ["Which country developed paper in ancient times?", ["China","France","Brazil","Canada"], 0, "Paper was developed in ancient China."],
        ["What is the capital of Australia?", ["Sydney","Melbourne","Canberra","Perth"], 2, "Canberra is Australia's capital."],
        ["Which animal lays eggs?", ["Cat","Dog","Chicken","Cow"], 2, "Chickens lay eggs."],
        ["What is the square root of 81?", ["7","8","9","10"], 2, "Nine multiplied by nine equals 81."],
        ["Which planet is famous for its blue colour?", ["Neptune","Mars","Mercury","Venus"], 0, "Neptune appears blue partly because of atmospheric methane."],
        ["Which sense uses the ears?", ["Sight","Hearing","Taste","Touch"], 1, "Ears are used for hearing."],
        ["What is the capital of Canada?", ["Toronto","Vancouver","Ottawa","Montreal"], 2, "Ottawa is Canada's capital."],
        ["Which animal is a marsupial?", ["Kangaroo","Tiger","Dolphin","Penguin"], 0, "Kangaroos are marsupials."],
        ["What is 15 + 27?", ["32","42","52","44"], 1, "15 plus 27 equals 42."],
        ["Which instrument measures air pressure?", ["Thermometer","Barometer","Speedometer","Compass"], 1, "A barometer measures atmospheric pressure."],
        ["What is the main source of energy for Earth?", ["The Moon","The Sun","Volcanoes","Wind"], 1, "The Sun supplies most of Earth's energy."],
        ["Which country is shaped like a boot?", ["Greece","Italy","Norway","Japan"], 1, "Italy is often described as boot-shaped."],
        ["What is the capital of the United Kingdom?", ["Manchester","London","Edinburgh","Cardiff"], 1, "London is the UK's capital."],
        ["Which animal builds dams?", ["Beaver","Fox","Otter","Badger"], 0, "Beavers build dams using branches and mud."],
        ["How many degrees are in a right angle?", ["45","90","180","360"], 1, "A right angle measures 90 degrees."],
        ["What is the chemical symbol for oxygen?", ["Ox","O","Oy","Og"], 1, "O is oxygen's chemical symbol."],
        ["Which planet is sometimes called Earth's twin?", ["Venus","Jupiter","Saturn","Mars"], 0, "Venus is similar to Earth in size."],
        ["What is the fastest land animal?", ["Lion","Horse","Cheetah","Leopard"], 2, "The cheetah is the fastest land animal."],
        ["Which country is home to the Great Wall?", ["Japan","China","India","Thailand"], 1, "The Great Wall is in China."],
        ["How many months have 31 days?", ["Five","Six","Seven","Eight"], 2, "Seven months have 31 days."],
        ["What is the capital of Greece?", ["Athens","Thessaloniki","Patras","Sparta"], 0, "Athens is Greece's capital."],
        ["Which part of the body helps you think?", ["Heart","Brain","Lungs","Stomach"], 1, "The brain processes information and controls the body."],
        ["What is 9 squared?", ["18","72","81","99"], 2, "Nine squared is 81."],
        ["Which animal has black and white stripes?", ["Tiger","Zebra","Panda","Skunk"], 1, "Zebras have distinctive black and white stripes."],
        ["What is the largest continent?", ["Africa","Europe","Asia","South America"], 2, "Asia is the largest continent by area."],
        ["Which language creates interactive web behaviour?", ["CSS","JavaScript","HTML","XML"], 1, "JavaScript adds interactive behaviour to web pages."],
        ["What is the capital of Portugal?", ["Porto","Lisbon","Faro","Braga"], 1, "Lisbon is Portugal's capital."],
        ["What does a seismograph measure?", ["Rainfall","Earthquake activity","Wind","Temperature"], 1, "Seismographs record ground motion."],
        ["How many wheels does a standard bicycle have?", ["One","Two","Three","Four"], 1, "A standard bicycle has two wheels."],
        ["Which is the largest living land carnivore?", ["Wolf","Polar bear","Lion","Tiger"], 1, "The polar bear is the largest living land carnivore."],
        ["What is the boiling point of water at sea level?", ["50°C","75°C","100°C","150°C"], 2, "Water boils at about 100°C at sea level."],
        ["Which planet has the shortest year?", ["Mercury","Earth","Mars","Neptune"], 0, "Mercury orbits the Sun in about 88 Earth days."],
        ["What is the capital of Norway?", ["Oslo","Bergen","Stockholm","Helsinki"], 0, "Oslo is Norway's capital."],
        ["Which animal has a pouch for its young?", ["Kangaroo","Elephant","Giraffe","Crocodile"], 0, "Female kangaroos have a pouch."],
        ["What is 7 × 8?", ["48","54","56","64"], 2, "Seven times eight equals 56."],
        ["Which force pulls objects toward Earth?", ["Friction","Gravity","Magnetism","Electricity"], 1, "Gravity attracts objects toward Earth."],
        ["What is the capital of South Korea?", ["Tokyo","Seoul","Busan","Beijing"], 1, "Seoul is South Korea's capital."],
        ["Which part of the eye controls how much light enters?", ["Retina","Iris","Cornea","Lens"], 1, "The iris adjusts the pupil's size."],
        ["Which animal has a long trunk?", ["Rhino","Elephant","Tapir","Hippo"], 1, "An elephant uses its trunk for many tasks."],
        ["What is the Roman numeral for 10?", ["V","X","L","C"], 1, "X represents 10 in Roman numerals."],
        ["Which planet is farthest from the Sun?", ["Uranus","Saturn","Neptune","Jupiter"], 2, "Neptune is the farthest recognised planet from the Sun."],
        ["What is the capital of Ireland?", ["Cork","Galway","Dublin","Limerick"], 2, "Dublin is Ireland's capital."],
        ["Which food is made by bees?", ["Milk","Honey","Butter","Bread"], 1, "Bees produce honey from nectar."],
        ["How many letters are in the English alphabet?", ["24","25","26","27"], 2, "The English alphabet has 26 letters."],
        ["Which animal uses echolocation?", ["Bat","Rabbit","Sheep","Deer"], 0, "Bats use echolocation to navigate and find prey."],
        ["What is the capital of Iceland?", ["Oslo","Reykjavik","Helsinki","Copenhagen"], 1, "Reykjavik is Iceland's capital."],
        ["Which language is commonly used for data science?", ["Python","HTML","CSS","Markdown"], 0, "Python is widely used in data science."],
        ["What is the largest internal human organ?", ["Heart","Liver","Brain","Kidney"], 1, "The liver is the largest internal organ."],
        ["How many degrees are in a full circle?", ["90","180","270","360"], 3, "A full circle measures 360 degrees."]
    ];

    // ========================================
    // QUIZ STATE
    // ========================================

    let quizQuestions = [];
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const $ = id => document.getElementById(id);

    const questionElement = $("question");
    const answersElement = $("answers");
    const feedbackElement = $("feedback");
    const nextButton = $("next-btn");
    const progressElement = $("progress");
    const questionNumber = $("question-number");
    const scoreDisplay = $("score-display");
    const quizSection = $("quiz");
    const resultSection = $("result");
    const finalScore = $("final-score");
    const resultTitle = $("result-title");
    const resultMessage = $("result-message");
    const restartButton = $("restart-btn");

    const requiredElements = [
        questionElement, answersElement, feedbackElement,
        nextButton, progressElement, questionNumber,
        scoreDisplay, quizSection, resultSection,
        finalScore, resultTitle, resultMessage, restartButton
    ];

    if (requiredElements.some(element => !element)) {
        console.error("Quiz Builder: Required HTML elements are missing.");
        return;
    }

    // ========================================
    // SHUFFLE
    // ========================================

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    // ========================================
    // PREPARE ALL 100 QUESTIONS
    // ========================================

    function prepareQuiz() {
        quizQuestions = shuffle(questionBank).map(item => {
            const [question, answers, correct, explanation] = item;

            return {
                question,
                answers: shuffle(
                    answers.map((text, index) => ({
                        text,
                        correct: index === correct
                    }))
                ),
                explanation
            };
        });

        currentQuestion = 0;
        score = 0;

        console.log("Questions in this quiz:", quizQuestions.length);
    }

    // ========================================
    // DISPLAY QUESTION
    // ========================================

    function showQuestion() {
        answered = false;

        const question = quizQuestions[currentQuestion];

        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

        scoreDisplay.textContent = `Score: ${score}`;

        progressElement.style.width =
            `${(currentQuestion / quizQuestions.length) * 100}%`;

        questionElement.textContent = question.question;
        answersElement.innerHTML = "";
        feedbackElement.textContent = "";
        nextButton.style.display = "none";

        question.answers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-btn";
            button.textContent = answer.text;

            button.addEventListener("click", () => {
                selectAnswer(index, button);
            });

            answersElement.appendChild(button);
        });
    }

    // ========================================
    // CHECK ANSWER
    // ========================================

    function selectAnswer(selectedIndex, selectedButton) {
        if (answered) return;

        answered = true;

        const question = quizQuestions[currentQuestion];
        const buttons = answersElement.querySelectorAll(".answer-btn");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (question.answers[index].correct) {
                button.classList.add("correct");
            }
        });

        if (question.answers[selectedIndex].correct) {
            score++;

            feedbackElement.textContent =
                "✓ Correct! " + question.explanation;

            feedbackElement.style.color = "#42d69a";
        } else {
            selectedButton.classList.add("incorrect");

            feedbackElement.textContent =
                "✗ Not quite. " + question.explanation;

            feedbackElement.style.color = "#ff9ba7";
        }

        scoreDisplay.textContent = `Score: ${score}`;
        nextButton.style.display = "block";

        nextButton.textContent =
            currentQuestion === quizQuestions.length - 1
                ? "Finish Quiz →"
                : "Next Question →";
    }

    // ========================================
    // NEXT QUESTION
    // ========================================

    nextButton.addEventListener("click", () => {
        if (!answered) return;

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    });

    // ========================================
    // FINAL RESULTS
    // ========================================

    function showResults() {
        quizSection.style.display = "none";
        resultSection.style.display = "block";

        const percentage = Math.round(
            (score / quizQuestions.length) * 100
        );

        finalScore.textContent =
            `${score} / ${quizQuestions.length}`;

        let title;
        let message;

        if (percentage === 100) {
            title = "Perfect Score! 🏆";
            message = "Outstanding! You answered all 100 questions correctly.";
        } else if (percentage >= 80) {
            title = "Excellent Work! ⭐";
            message = "Fantastic knowledge! You did an excellent job.";
        } else if (percentage >= 60) {
            title = "Good Job! 👍";
            message = "You're doing well. Keep learning and improving.";
        } else if (percentage >= 40) {
            title = "Keep Practising! 📚";
            message = "Review the explanations and try again.";
        } else {
            title = "Keep Exploring! 💡";
            message = "Every quiz is an opportunity to learn something new.";
        }

        resultTitle.textContent = title;
        resultMessage.textContent =
            `${message} Your final percentage is ${percentage}%.`;

        progressElement.style.width = "100%";
    }

    // ========================================
    // RESTART — NEW RANDOM ORDER
    // ========================================

    restartButton.addEventListener("click", () => {
        resultSection.style.display = "none";
        quizSection.style.display = "block";

        prepareQuiz();
        showQuestion();
    });

    // ========================================
    // START QUIZ
    // ========================================

    prepareQuiz();
    showQuestion();

})();
