
// SOUND SETTINGS

let soundEnabled = true;

function toggleSound() {

    soundEnabled = !soundEnabled;

    const button = document.getElementById("sound-toggle");

    button.textContent = soundEnabled
        ? "🔊 SOUND ON"
        : "🔇 SOUND OFF";
}

// GAME SOUND EFFECTS

function playSound(type) {

    if (!soundEnabled) return;

    const audio = new AudioContext();

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.connect(gain);
    gain.connect(audio.destination);

    if (type === "reveal") {
        oscillator.frequency.value = 650;
    } else if (type === "vote") {
        oscillator.frequency.value = 420;
    } else if (type === "imposter") {
        oscillator.frequency.value = 220;
    }

    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.15, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + 0.4
    );

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.4);
}


// ============================================
// QUESTION IMPOSTER - COMPLETE GAME SCRIPT
// ============================================


// ============================================
// 1. QUESTION BANK - 63 QUESTION PAIRS
// ============================================

const questionPairs = [

    // Friendship
    { main: "Who is the funniest person here?", imposter: "Who is the most serious person here?" },
    { main: "Who is most likely to become famous?", imposter: "Who is most likely to become rich?" },
    { main: "Who gives the best advice?", imposter: "Who gives the worst advice?" },
    { main: "Who is the most trustworthy?", imposter: "Who is the most secretive?" },
    { main: "Who makes friends the fastest?", imposter: "Who takes the longest to make friends?" },
    { main: "Who is the best listener?", imposter: "Who talks the most?" },
    { main: "Who is most likely to keep a secret?", imposter: "Who is most likely to spill a secret?" },

    // College life
    { main: "Who is most likely to bunk a class?", imposter: "Who is most likely to attend every class?" },
    { main: "Who is most likely to top the exams?", imposter: "Who is most likely to study at the last minute?" },
    { main: "Who would sleep during a lecture?", imposter: "Who would ask the most questions during a lecture?" },
    { main: "Who is most likely to become a professor?", imposter: "Who is most likely to become a CEO?" },
    { main: "Who would forget an assignment?", imposter: "Who would submit an assignment early?" },
    { main: "Who is most likely to become class representative?", imposter: "Who is most likely to get into trouble with a professor?" },

    // Personality
    { main: "Who is the most adventurous?", imposter: "Who is the most cautious?" },
    { main: "Who is the most confident?", imposter: "Who is the shyest?" },
    { main: "Who gets angry the fastest?", imposter: "Who stays calm the longest?" },
    { main: "Who is the most dramatic?", imposter: "Who is the most chill?" },
    { main: "Who is the biggest overthinker?", imposter: "Who makes decisions the fastest?" },
    { main: "Who is the most competitive?", imposter: "Who is the most easygoing?" },
    { main: "Who is the most punctual?", imposter: "Who is always late?" },

    // Funny situations
    { main: "Who would survive a zombie apocalypse?", imposter: "Who would become a zombie first?" },
    { main: "Who would accidentally become a meme?", imposter: "Who would become an internet celebrity?" },
    { main: "Who would get lost even with Google Maps?", imposter: "Who could find their way anywhere?" },
    { main: "Who would laugh at the wrong moment?", imposter: "Who would stay serious in every situation?" },
    { main: "Who would send a message to the wrong person?", imposter: "Who would leave someone on read for days?" },
    { main: "Who would make the worst secret agent?", imposter: "Who would make the best detective?" },
    { main: "Who would accidentally walk into the wrong classroom?", imposter: "Who would accidentally enter the wrong college?" },

    // Food
    { main: "Who could eat biryani every day?", imposter: "Who could eat pizza every day?" },
    { main: "Who would order extra food?", imposter: "Who would share their food?" },
    { main: "Who loves spicy food the most?", imposter: "Who cannot handle spicy food?" },
    { main: "Who spends the most money on snacks?", imposter: "Who saves money by skipping snacks?" },
    { main: "Who would try the strangest food?", imposter: "Who sticks to familiar food?" },
    { main: "Who takes the longest to choose what to eat?", imposter: "Who decides what to eat immediately?" },

    // Hypothetical situations
    { main: "Who would travel around the world?", imposter: "Who would settle in one dream city?" },
    { main: "Who would win a reality show?", imposter: "Who would quit a reality show first?" },
    { main: "Who would become a millionaire first?", imposter: "Who would spend a million first?" },
    { main: "Who would make the best movie director?", imposter: "Who would make the best actor?" },
    { main: "Who would survive alone on an island?", imposter: "Who would miss home first?" },
    { main: "Who would start a successful business?", imposter: "Who would become a famous influencer?" },

    // Social life
    { main: "Who would plan a group trip?", imposter: "Who would cancel a group trip?" },
    { main: "Who replies to messages the fastest?", imposter: "Who takes the longest to reply?" },
    { main: "Who takes the most photos?", imposter: "Who avoids being in photos?" },
    { main: "Who would make friends at a party?", imposter: "Who would leave a party early?" },
    { main: "Who remembers everyone's birthday?", imposter: "Who forgets everyone's birthday?" },
    { main: "Who would organize a surprise party?", imposter: "Who would accidentally reveal a surprise?" },

    // Talents and skills
    { main: "Who would win a singing competition?", imposter: "Who would win a dancing competition?" },
    { main: "Who is the most creative?", imposter: "Who is the most logical?" },
    { main: "Who would be the best team leader?", imposter: "Who would be the best team player?" },
    { main: "Who learns new skills the fastest?", imposter: "Who is best at teaching others?" },
    { main: "Who would win a quiz competition?", imposter: "Who would win a sports competition?" },
    { main: "Who has the best memory?", imposter: "Who has the best imagination?" },

    // Random and chaotic
    { main: "Who would talk to an alien first?", imposter: "Who would run away from an alien first?" },
    { main: "Who would spend an entire day watching movies?", imposter: "Who would spend an entire day playing games?" },
    { main: "Who would be the funniest villain?", imposter: "Who would be the smartest hero?" },
    { main: "Who would win an argument?", imposter: "Who would avoid an argument?" },
    { main: "Who could survive without a phone for a week?", imposter: "Who could survive without the internet for a week?" },
    { main: "Who would accidentally become a politician?", imposter: "Who would accidentally become a celebrity?" },

    // Extra fun
    { main: "Who would become a chef?", imposter: "Who would become a food critic?" },
    { main: "Who would be the best travel vlogger?", imposter: "Who would be the best food vlogger?" },
    { main: "Who is most likely to adopt a pet?", imposter: "Who is most likely to own a farm?" },
    { main: "Who would win a staring contest?", imposter: "Who would win a laughing contest?" },
    { main: "Who would make the best game show host?", imposter: "Who would make the best contestant?" },
    { main: "Who would become a detective?", imposter: "Who would become a lawyer?" }
];


// ============================================
// 2. GAME VARIABLES
// ============================================

let currentPlayerIndex = 0;

let players = [];
let activePlayers = [];

let imposterPlayers = [];

let mainQuestion = "";
let imposterQuestion = "";

let eliminatedPlayers = [];

let votes = [];
let votingOrder = [];
let currentVoterIndex = 0;

let currentRound = 1;
document.getElementById("round-number").textContent = "ROUND 1";

document.getElementById("players-remaining").textContent =
    `PLAYERS REMAINING: ${activePlayers.length}`;
let gameWinner = "";


// ============================================
// 3. QUESTION SHUFFLE SYSTEM
// ============================================

let shuffledQuestionIndexes = [];
let questionDeckPosition = 0;
let lastQuestionIndex = -1;


function shuffleQuestionDeck() {

    shuffledQuestionIndexes = questionPairs.map(
        (_, index) => index
    );

    // Fisher-Yates shuffle
    for (let i = shuffledQuestionIndexes.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [
            shuffledQuestionIndexes[i],
            shuffledQuestionIndexes[j]
        ] = [
            shuffledQuestionIndexes[j],
            shuffledQuestionIndexes[i]
        ];
    }

    // Avoid repeating the last question at a deck boundary
    if (
        shuffledQuestionIndexes.length > 1 &&
        shuffledQuestionIndexes[0] === lastQuestionIndex
    ) {
        [
            shuffledQuestionIndexes[0],
            shuffledQuestionIndexes[1]
        ] = [
            shuffledQuestionIndexes[1],
            shuffledQuestionIndexes[0]
        ];
    }

    questionDeckPosition = 0;
}


function getNextQuestionPair() {

    if (
        shuffledQuestionIndexes.length === 0 ||
        questionDeckPosition >= shuffledQuestionIndexes.length
    ) {
        shuffleQuestionDeck();
    }

    const index = shuffledQuestionIndexes[questionDeckPosition];

    questionDeckPosition++;

    lastQuestionIndex = index;

    return questionPairs[index];
}


function selectQuestionsForRound() {

    const pair = getNextQuestionPair();

    mainQuestion = pair.main;
    imposterQuestion = pair.imposter;
}


// ============================================
// 4. HOME AND SETUP
// ============================================

function showSetup() {

    document.getElementById("home-screen")
        .classList.add("hidden");

    document.getElementById("setup-screen")
        .classList.remove("hidden");

    displayPlayers();
}


function goHome() {

    document.getElementById("setup-screen")
        .classList.add("hidden");

    document.getElementById("home-screen")
        .classList.remove("hidden");
}


function addPlayer() {

    const input = document.getElementById("player-name");

    const name = input.value.trim();

    if (name === "") {

        alert("Please enter a player name!");

        return;
    }

    if (
        players.some(
            player => player.toLowerCase() === name.toLowerCase()
        )
    ) {

        alert("This player name already exists!");

        return;
    }

    players.push(name);

    input.value = "";

    displayPlayers();

    input.focus();
}


function removePlayer(index) {

    players.splice(index, 1);

    displayPlayers();
}


function displayPlayers() {

    const list = document.getElementById("player-list");

    list.innerHTML = "";

    players.forEach((player, index) => {

        const item = document.createElement("div");

        item.className = "player-item";

        const name = document.createElement("span");

        name.textContent = `${index + 1}. ${player}`;

        const removeButton = document.createElement("button");

        removeButton.textContent = "REMOVE";

        removeButton.className = "remove-button";

        removeButton.onclick = () => removePlayer(index);

        item.appendChild(name);

        item.appendChild(removeButton);

        list.appendChild(item);

    });

    document.getElementById("player-count").textContent =
        `Players: ${players.length}`;
}


// ============================================
// 5. START GAME AND RANDOM IMPOSTER SELECTION
// ============================================

function beginGame() {

    const imposters = Number(
        document.getElementById("imposter-count").value
    );

    const error = document.getElementById("error-message");

    if (players.length < 3) {

        error.textContent = "You need at least 3 players!";

        return;
    }

    if (imposters < 1 || imposters >= players.length) {

        error.textContent =
            "There must be at least one regular player!";

        return;
    }

    error.textContent = "";

    // Reset game information
    gameWinner = "";

    eliminatedPlayers = [];

    votes = [];

    currentRound = 1;

    currentPlayerIndex = 0;

    // Randomly shuffle players using Fisher-Yates
    let shuffledPlayers = [...players];

    for (let i = shuffledPlayers.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [
            shuffledPlayers[i],
            shuffledPlayers[j]
        ] = [
            shuffledPlayers[j],
            shuffledPlayers[i]
        ];
    }

    // Select the required number of imposters
    imposterPlayers = shuffledPlayers.slice(0, imposters);

    // All players start the game
    activePlayers = [...players];

    // Start a fresh question deck
    lastQuestionIndex = -1;

    shuffleQuestionDeck();

    // Select first question pair
    selectQuestionsForRound();

    document.getElementById("round-message").textContent =
        `Round ${currentRound}`;

    document.getElementById("setup-screen")
        .classList.add("hidden");

    document.getElementById("question-screen")
        .classList.remove("hidden");

    showCurrentPlayer();
}


// ============================================
// 6. PRIVATE QUESTION REVEAL
// ============================================

function showCurrentPlayer() {

    const currentPlayer = activePlayers[currentPlayerIndex];

    document.getElementById("turn-message").textContent =
        `Pass the phone to ${currentPlayer}`;

    document.getElementById("hidden-question")
        .classList.remove("hidden");

    document.getElementById("visible-question")
        .classList.add("hidden");
}



function revealQuestion() {

    const currentPlayer = activePlayers[currentPlayerIndex];

    const isImposter = imposterPlayers.includes(currentPlayer);

    const question = isImposter
        ? imposterQuestion
        : mainQuestion;

    document.getElementById("question-text").textContent =
        question;

    document.getElementById("hidden-question")
        .classList.add("hidden");

    document.getElementById("visible-question")
        .classList.remove("hidden");

    playSound("reveal");
}



function hideQuestion() {

    currentPlayerIndex++;

    if (currentPlayerIndex < activePlayers.length) {

        showCurrentPlayer();

    } else {

        document.getElementById("question-screen")
            .classList.add("hidden");

        document.getElementById("discussion-screen")
            .classList.remove("hidden");
    }
}


// ============================================
// 7. START VOTING
// ============================================


function startVoting() {

    document.getElementById("discussion-screen")
        .classList.add("hidden");

    document.getElementById("question-screen")
        .classList.add("hidden");

    document.getElementById("voting-screen")
        .classList.remove("hidden");

    votes = [];

    // Only players who are still in the game can vote
    votingOrder = players.filter(
        player => !eliminatedPlayers.includes(player)
    );

    currentVoterIndex = 0;

    playSound("vote");

    showVotingTurn();
}



// ============================================
// 8. PRIVATE VOTING
// ============================================

function showVotingTurn() {

    const voter = votingOrder[currentVoterIndex];

    document.getElementById("voter-message").textContent =
        `Pass the phone to ${voter}`;

    document.getElementById("voter-ready")
        .classList.remove("hidden");

    document.getElementById("private-voting")
        .classList.add("hidden");
}


function revealVotingOptions() {

    const voter = votingOrder[currentVoterIndex];

    const options = document.getElementById("voting-options");

    options.innerHTML = "";

    document.getElementById("vote-message").textContent =
        "Select your suspected imposter.";

    const eligiblePlayers = players.filter(
        player =>
            !eliminatedPlayers.includes(player) &&
            player !== voter
    );

    eligiblePlayers.forEach(player => {

        const button = document.createElement("button");

        button.textContent = player;

        button.className = "vote-button";

        button.onclick = () => submitVote(player);

        options.appendChild(button);

    });

    document.getElementById("voter-ready")
        .classList.add("hidden");

    document.getElementById("private-voting")
        .classList.remove("hidden");
}


function submitVote(selectedPlayer) {

    const voter = votingOrder[currentVoterIndex];

    votes.push({
        voter: voter,
        selected: selectedPlayer
    });

    currentVoterIndex++;

    if (currentVoterIndex < votingOrder.length) {

        showVotingTurn();

    } else {

        showVotingResults();
    }
}


// ============================================
// 9. DISPLAY VOTING RESULTS
// ============================================

function showVotingResults() {

    document.getElementById("voting-screen")
        .classList.add("hidden");

    document.getElementById("voting-results-screen")
        .classList.remove("hidden");

    const counts = {};

    votes.forEach(vote => {

        counts[vote.selected] =
            (counts[vote.selected] || 0) + 1;

    });

    const results = document.getElementById("vote-results");

    results.innerHTML = "";

    Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .forEach(([player, count]) => {

            const item = document.createElement("div");

            item.className = "result-item";

            const name = document.createElement("span");

            name.textContent = player;

            const total = document.createElement("strong");

            total.textContent = `${count} votes`;

            item.appendChild(name);

            item.appendChild(total);

            results.appendChild(item);

        });
}


// ============================================
// 10. ELIMINATION AND WINNER CHECK
// ============================================


function continueToElimination() {

    document.getElementById("voting-results-screen")
        .classList.add("hidden");

    document.getElementById("elimination-screen")
        .classList.remove("hidden");

    const counts = {};

    votes.forEach(vote => {
        counts[vote.selected] =
            (counts[vote.selected] || 0) + 1;
    });

    const message = document.getElementById("elimination-message");

    // Reset previous reveal styling
    message.classList.remove("imposter-reveal");

    if (Object.keys(counts).length === 0) {
        message.textContent = "No votes were recorded.";
        return;
    }

    const highestVotes = Math.max(
        ...Object.values(counts)
    );

    const topPlayers = Object.keys(counts).filter(
        player => counts[player] === highestVotes
    );

    // Tie: nobody gets eliminated
    if (topPlayers.length > 1) {
        message.textContent =
            "It's a tie! Nobody is eliminated this round.";
        return;
    }

    // Eliminate the player with the highest votes
    const eliminatedPlayer = topPlayers[0];

    eliminatedPlayers.push(eliminatedPlayer);

    const wasImposter =
        imposterPlayers.includes(eliminatedPlayer);

    if (wasImposter) {

        message.textContent =
            `${eliminatedPlayer} was an IMPOSTER! 🎭`;

        message.classList.add("imposter-reveal");
        playSound("imposter");
    } else {

        message.textContent =
            `${eliminatedPlayer} was a REGULAR PLAYER!`;

    }

    // Check remaining imposters
    const remainingImposters = imposterPlayers.filter(
        player => !eliminatedPlayers.includes(player)
    ).length;

    // Check remaining regular players
    const remainingRegularPlayers = players.filter(
        player =>
            !imposterPlayers.includes(player) &&
            !eliminatedPlayers.includes(player)
    ).length;

    // Decide winner
    if (remainingImposters === 0) {

        gameWinner = "REGULAR PLAYERS";

    } else if (remainingImposters >= remainingRegularPlayers) {

        gameWinner = "IMPOSTERS";

    } else {

        gameWinner = "";
    }
}



// ============================================
// 11. NEXT ROUND
// ============================================


function nextRound() {

    document.getElementById("elimination-screen")
        .classList.add("hidden");

    // Check whether the game has ended
    if (gameWinner !== "") {
        showGameOver();
        return;
    }

    // Start the next round
    currentRound++;

    // Remove eliminated players from the active game
    activePlayers = players.filter(
        player => !eliminatedPlayers.includes(player)
    );

    // Update round tracker
    document.getElementById("round-number").textContent =
        `ROUND ${currentRound}`;

    document.getElementById("players-remaining").textContent =
        `PLAYERS REMAINING: ${activePlayers.length}`;

    // Select a fresh question pair
    selectQuestionsForRound();

    currentPlayerIndex = 0;

    document.getElementById("round-message").textContent =
        `Round ${currentRound}`;

    document.getElementById("discussion-screen")
        .classList.add("hidden");

    document.getElementById("question-screen")
        .classList.remove("hidden");

    showCurrentPlayer();
}


// ============================================
// 12. FINAL GAME RESULTS
// ============================================

function showGameOver() {

    // Hide other screens
    document.getElementById("elimination-screen")
        .classList.add("hidden");

    document.getElementById("question-screen")
        .classList.add("hidden");

    document.getElementById("discussion-screen")
        .classList.add("hidden");

    document.getElementById("voting-screen")
        .classList.add("hidden");

    document.getElementById("voting-results-screen")
        .classList.add("hidden");

    document.getElementById("game-over-screen")
        .classList.remove("hidden");

    document.getElementById("winner-message").textContent =
        `${gameWinner} WIN THE GAME! 🎉`;

    const regularPlayers = players.filter(
        player => !imposterPlayers.includes(player)
    );

    const survivingPlayers = players.filter(
        player => !eliminatedPlayers.includes(player)
    );

    function displayNames(elementId, names) {

        const container = document.getElementById(elementId);

        container.innerHTML = "";

        if (names.length === 0) {

            const message = document.createElement("p");

            message.textContent = "None";

            container.appendChild(message);

            return;
        }

        names.forEach(name => {

            const item = document.createElement("p");

            item.textContent = "• " + name;

            container.appendChild(item);

        });
    }

    displayNames("imposter-reveal", imposterPlayers);

    displayNames("regular-reveal", regularPlayers);

    displayNames("eliminated-reveal", eliminatedPlayers);

    displayNames("survivor-reveal", survivingPlayers);
}
