import readline from "node:readline";

type Question = {
    text: string;
    answer: string;
};

function ask(rl: readline.Interface, prompt: string): Promise<string> {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

function checkAnswer(question: Question, userAnswer: string): boolean {
    return question.answer.toLowerCase().trim() === userAnswer.toLowerCase().trim();
}

async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    console.log("🧩 Välkommen till mini-quizet!\n");

    const questions: Question[] = [
        { text: "Vad heter huvudstaden i Sverige?", answer: "Stockholm" },
        { text: "Vilken planet bor vi på?", answer: "Jorden" },
        { text: "Vilket år är det just nu?", answer: "2025" },
    ];

    let score = 0;


    for (const q of questions) {
        const userAnswer = await ask(rl, q.text);
        if (checkAnswer(q, userAnswer)) {
            console.log("✅ Rätt!\n");
            score++;
        } else {
            console.log(`❌ Fel! Rätt svar är ${q.answer}.\n`);
        }
    }

    console.log(`Du fick ${score} av ${questions.length} rätt! 🎉`);

    rl.close();
}

main();
