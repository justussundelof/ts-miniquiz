"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
// Hjälpfunktion för att ställa frågor med async/await
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
// Funktion för att kolla om svaret är rätt
function checkAnswer(question, userAnswer) {
    return question.answer.toLowerCase().trim() === userAnswer.toLowerCase().trim();
}
// Huvudprogrammet
async function main() {
    // Skapa ett readline-gränssnitt
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    console.log("🧩 Välkommen till mini-quizet!\n");
    // Lista med frågor
    const questions = [
        { text: "Vad heter huvudstaden i Sverige?", answer: "Stockholm" },
        { text: "Vilken galax ligger jorden i?", answer: "Vintergatan" },
        { text: "Vilket år är det just nu?", answer: "2025" }, ,
    ];
    let score = 0;
    // Loopa igenom frågorna
    for (const q of questions) {
        const userAnswer = await ask(rl, q.text);
        if (checkAnswer(q, userAnswer)) {
            console.log("✅ Rätt!\n");
            score++;
        }
        else {
            console.log(`❌ Fel! Rätt svar är ${q.answer}.\n`);
        }
    }
    console.log(`Du fick ${score} av ${questions.length} rätt! 🎉`);
    rl.close();
}
// Starta programmet
main();
