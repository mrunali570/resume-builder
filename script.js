function printpdf() {
    var content = document.getElementById("resume");

    html2pdf(content, {
        margin: 10,
        filename: "My_Resume.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4" }
    });
}

function createBlock(target, html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    document.getElementById(target).appendChild(div);
    saveresume();
}

function addedu() {
    createBlock("education", `
        <div>
            <input type="checkbox" class="input-checkbox">
            <span contenteditable="true">Your Degree</span> -
            <span contenteditable="true">Institute</span> -
            <span contenteditable="true">Year</span>
        </div>
    `);
}

function addskill() {
    createBlock("skills", `
        <div>
            <input type="checkbox" class="input-checkbox">
            <span contenteditable="true">Your Skill</span>
        </div>
    `);
}

function addLang() {
    createBlock("languages", `
        <div>
            <input type="checkbox" class="input-checkbox">
            <span contenteditable="true">Language</span> -
            <span contenteditable="true">Proficiency</span>
        </div>
    `);
}

function addAch() {
    createBlock("achievement", `
        <div>
            <input type="checkbox" class="input-checkbox">
            <span contenteditable="true">Achievement</span>
        </div>
    `);
}

function addInt() {
    createBlock("interest", `
        <div>
            <input type="checkbox" class="input-checkbox">
            <span contenteditable="true">Interest</span>
        </div>
    `);
}

function addsec() {
    createBlock("newsec", `
        <div>
            <input type="checkbox" class="input-checkbox">
            <span contenteditable="true">New Section Title</span>
            <div contenteditable="true">Description...</div>
        </div>
    `);
}

function deleteGlobal() {
    const checkboxes = document.querySelectorAll(".input-checkbox");
    let selected = false;

    checkboxes.forEach(ch => {
        if (ch.checked) {
            selected = true;
            ch.parentElement.remove();
        }
    });

    if (!selected) alert("Select items to delete");
    saveresume();
}

function saveresume() {
    document.getElementById("custinfo").value =
        document.getElementById("print").innerHTML;
}
