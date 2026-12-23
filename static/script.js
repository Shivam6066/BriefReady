const button = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const regenerateBtn = document.getElementById("regenerateBtn");

const input = document.getElementById("projectInput");
const status = document.getElementById("status");
const results = document.getElementById("results");
const briefContent = document.getElementById("briefContent");
const loadingBox = document.getElementById("loadingBox");
const timer = document.getElementById("timer");

let seconds = 0;
let timerInterval = null;


// GENERATE PROJECT BRIEF

async function generateBrief() {

    const userInput = input.value.trim();

    if (!userInput) {
        status.textContent = "Please enter a project request.";
        return;
    }

    button.disabled = true;
    button.textContent = "Generating...";

    if (regenerateBtn) {
        regenerateBtn.disabled = true;
    }

    loadingBox.style.display = "block";
    status.textContent = "";
    results.style.display = "none";

    seconds = 0;
    timer.textContent = "Elapsed time: 0 seconds";

    timerInterval = setInterval(() => {
        seconds++;
        timer.textContent = `Elapsed time: ${seconds} seconds`;
    }, 1000);

    try {

        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                request: userInput
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || data.error || "Something went wrong."
            );
        }

        briefContent.innerHTML = "";

        const sections = [
            ["confirmed_requirements", "Confirmed Requirements"],
            ["unclear_requirements", "Unclear Requirements"],
            ["missing_decisions", "Missing Decisions"],
            ["deliverables_checklist", "Deliverables Checklist"],
            ["client_questions", "Questions for the Client"]
        ];

        function addSection(title, content) {

            const section = document.createElement("div");
            section.className = "brief-section";

            const heading = document.createElement("h3");
            heading.textContent = title;

            const list = document.createElement("ul");

            content.forEach(item => {

                const li = document.createElement("li");
                li.textContent = item;
                li.contentEditable = "true";

                list.appendChild(li);

            });

            section.appendChild(heading);
            section.appendChild(list);

            briefContent.appendChild(section);
        }

        addSection("Original Client Request", [data.original_request]);

        sections.forEach(([key, title]) => {
            addSection(title, data[key] || []);
        });

        results.style.display = "block";
        status.textContent = "Your project brief is ready!";

    } catch (error) {

        status.textContent = error.message;

    } finally {

        clearInterval(timerInterval);

        loadingBox.style.display = "none";

        button.disabled = false;
        button.textContent = "Generate Project Brief";

        if (regenerateBtn) {
            regenerateBtn.disabled = false;
        }
    }
}


// GENERATE BUTTON

button.addEventListener("click", generateBrief);


// REGENERATE BUTTON

if (regenerateBtn) {
    regenerateBtn.addEventListener("click", generateBrief);
}


// COPY ENTIRE BRIEF

copyBtn.addEventListener("click", async function () {

    const brief = briefContent.innerText;

    try {

        await navigator.clipboard.writeText(brief);

        this.textContent = "Copied Successfully! ✓";

        setTimeout(() => {
            this.textContent = "Copy Entire Brief";
        }, 2000);

    } catch (error) {

        alert("Unable to copy. Please try again.");

    }
});


// DOWNLOAD BRIEF AS PDF

downloadBtn.addEventListener("click", function () {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const content = briefContent.innerText;

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const margin = 20;
    const maxWidth = pageWidth - margin * 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("BriefReady", margin, 20);

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("AI Generated Project Brief", margin, 29);

    doc.setDrawColor(81, 70, 229);
    doc.line(margin, 34, pageWidth - margin, 34);

    const lines = doc.splitTextToSize(content, maxWidth);

    let y = 45;

    lines.forEach(line => {

        if (y > pageHeight - 20) {
            doc.addPage();
            y = 20;
        }

        doc.text(line, margin, y);
        y += 7;

    });

    doc.save("BriefReady_Project_Brief.pdf");

});
