document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("quizForm");
    if (!form) return;

    const bonnesReponses = {
        q1: { value: "c", text: "Python" },
        q2: { value: "a", text: "Stocker et récupérer des données" },
        q3: { value: "b", text: "React" },
        q4: { value: "a", text: "Contrôle de version" },
        q5: { value: "b", text: "Ajouter des styles visuels" },
        q6: { value: "b", text: "Interroger et manipuler les données" },
        q7: { value: "b", text: "Faiblement typé" },
        q8: { value: "a", text: "GET, POST, PUT, DELETE" },
        q9: { value: "a", text: "Réutiliser le code de classes parentes" },
        q10:{ value: "b", text: "S'adapter à différentes tailles d'écran" }
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let score = 0;
        let resultatHTML = "<h3>Résultats détaillés</h3>";

        for (let i = 1; i <= 10; i++) {
            const q = `q${i}`;
            const reponse = document.querySelector(`input[name="${q}"]:checked`);

            if (!reponse) {
                alert(`Veuillez répondre à la question ${i}`);
                return;
            }

            const estCorrect = reponse.value === bonnesReponses[q].value;
            if (estCorrect) score++;

            resultatHTML += `
                <div class="answer-item ${estCorrect ? "correct" : "incorrect"}">
                    <strong>Question ${i} : ${estCorrect ? "✓ Correct" : "✗ Incorrect"}</strong>
                    <p><strong>Réponse correcte :</strong> ${bonnesReponses[q].text}</p>
                </div>
            `;
        }

        afficherResultats(score, resultatHTML);
    });

    function afficherResultats(score, html) {
        document.getElementById("scoreText").textContent = `${score}/10`;
        document.getElementById("scorePercentage").textContent = `${score * 10}%`;
        document.getElementById("answersReview").innerHTML = html;

        form.style.display = "none";
        document.getElementById("resultsContainer").style.display = "block";
    }

});

