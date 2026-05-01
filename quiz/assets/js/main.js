const lesboutons = document.querySelector(".lesboutons");
const buttons = [
    document.getElementById("bouton1"),
    document.getElementById("bouton2"),
    document.getElementById("bouton3"),
    document.getElementById("bouton4"),
];
const introPopup = document.getElementById("intro-popup");
const startQuiz = document.getElementById("start-quiz");

const questions = [
    {
        question: "Quelle est la capitale de la France ?",
        answers: ["a) Madrid", "b) Londres", "c) Paris", "d) Marseille"],
        good: "c) Paris",
    },
    {
        question: "Combien de coeurs possede un poulpe ?",
        answers: ["a) 1", "b) 2", "c) 3", "d) 8"],
        good: "c) 3",
    },
    {
        question: "Quelle planete du systeme solaire est la plus chaude ?",
        answers: ["a) Mercure", "b) Venus", "c) Mars", "d) Jupiter"],
        good: "b) Venus",
    },
    {
        question: "Quel est l'aliment le plus vole dans les supermarches du monde ?",
        answers: ["a) chocolat", "b) fromage", "c) viande", "d) avocat"],
        good: "b) fromage",
    },
];

let score = 0;
let questionActuelle = 0;
let locked = false;

function afficherQuestion() {
    const question = document.querySelector("#question");
    question.textContent = questions[questionActuelle].question;

    buttons.forEach((button, index) => {
        button.textContent = questions[questionActuelle].answers[index];
        button.classList.remove("correct", "wrong");
        button.disabled = false;
    });

    locked = false;
}

function afficherScore() {
    const question = document.querySelector("#question");
    question.textContent = "Score : " + score + " / " + questions.length;
    lesboutons.innerHTML = "";
}

function reponse(reponseActuelle) {
    if (locked) return;
    locked = true;

    const question = questions[questionActuelle];
    const selectedButton = buttons[reponseActuelle];
    const selectedAnswer = question.answers[reponseActuelle];
    const goodIndex = question.answers.indexOf(question.good);

    buttons.forEach((button) => {
        button.disabled = true;
    });

    if (selectedAnswer === question.good) {
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
        buttons[goodIndex].classList.add("correct");
    }

    setTimeout(() => {
        questionActuelle++;

        if (questionActuelle >= questions.length) {
            afficherScore();
        } else {
            afficherQuestion();
        }
    }, 900);
}

startQuiz.addEventListener("click", () => {
    introPopup.classList.add("hidden");
});

afficherQuestion();
