const button = document.getElementById("generateBtn");

button.addEventListener("click", async function () {

    const input = document.getElementById("projectInput").value.trim();
    const status = document.getElementById("status");
    const results = document.getElementById("results");
    const briefContent = document.getElementById("briefContent");
    
    if (!input) {
        status.textContent = "Please enter a project request.";
        return;
    }

   const loadingBox = document.getElementById("loadingBox");
const timer = document.getElementById("timer");

let seconds = 0;

button.disabled = true;
button.textContent = "Generating...";
loadingBox.style.display = "block";
status.textContent = "";
results.style.display = "none";

const timerInterval = setInterval(() => {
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
                request: input
            })

        });

        const data = await response.json();
        
        if (response.status === 503) {

    results.style.display = "block";

    briefContent.innerHTML = `
        <div class="error-message">
            <h3>⚠️ AI Service Temporarily Unavailable</h3>
            <p>BriefReady is temporarily unable to connect to its AI provider (Gemini).</p>
            <p>Your request has not been processed. Please try again in a few moments.</p>
            <p><strong>Error code: 503 – Service Unavailable</strong></p>
        </div>
    `;

    status.textContent = "AI provider is temporarily unavailable.";

    return;
}

if (!response.ok) {
    throw new Error(data.message || data.error || "Something went wrong.");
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
            addSection(title, data[key]);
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



    }
    // COPY ENTIRE BRIEF

document.getElementById("copyBtn").addEventListener("click", async function () {

    const brief = document.getElementById("briefContent").innerText;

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

document.getElementById("downloadBtn").addEventListener("click", function () {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    const content = document.getElementById("briefContent").innerText;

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

});