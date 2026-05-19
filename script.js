// Așteptăm încărcarea DOM-ului
document.addEventListener('DOMContentLoaded', () => {
    
    const titleElement = document.getElementById('typewriter-title');
    if (titleElement) {
        const text = titleElement.innerText;
        titleElement.innerText = '';
        let i = 0;
        function type() {
            if (i < text.length) {
                titleElement.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 100);
            }
        }
        type();
    }

    document.querySelectorAll(".modern-table tr").forEach(row => {
        row.addEventListener("mouseover", () => row.style.backgroundColor = "#f1f8e9");
        row.addEventListener("mouseout", () => row.style.backgroundColor = "transparent");
    });
});

function verifica() {
    const raspunsuriCorecte = {
        q1: "A", q2: "C", q3: "D", q4: "E", q5: "B",
        q6: "A", q7: "D", q8: "D", q9: "E", q10: "B"
    };

    let scor = 0;
    const form = document.getElementById('testForm');
    const rezDiv = document.getElementById('rezultat');

    for (let i = 1; i <= 10; i++) {
        const selectat = document.querySelector(`input[name="q${i}"]:checked`);
        if (!selectat) {
            alert("Te rugăm să răspunzi la toate întrebările!");
            return;
        }
        if (selectat.value === raspunsuriCorecte['q' + i]) {
            scor++;
        }
    }

    rezDiv.innerHTML = `Scor final: ${scor} din 10. ` + (scor >= 7 ? "Bravo! 🎉" : "Mai încearcă!");
    rezDiv.style.color = scor >= 7 ? "#2e7d32" : "#d32f2f";
}

function sterge() {
    document.getElementById("testForm").reset();
    document.getElementById("rezultat").innerHTML = "";
}

function rezerva(hotel) {
    alert(`Verificăm disponibilitatea pentru ${hotel}...`);
}