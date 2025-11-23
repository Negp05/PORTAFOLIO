// ==============================
// ANIMACIÓN DEL TAGLINE
// ==============================
(function () {
    const el = document.getElementById("tagline");
    if (!el) return;

    const text = [
        "Estudiante de Licenciatura en Desarrollo y Gestión de Software.",
        "",
        "En la Universidad Tecnológica de Panamá.",
        "",
        "Actualmente estoy en segundo año de mi carrera;",
        "espero seguir aprendiendo y mejorando mis habilidades",
        "para ser un buen desarrollador (DEV).",
        "",
        "Hobbies: jugar en mi computadora, ver anime y dibujar.",
        "",
        "Gracias por visitar mi portafolio."
    ].join("\n");

    let i = 0;
    let out = "";

    function step() {
        if (i >= text.length) return;

        const ch = text.charAt(i++);
        out += ch === "\n" ? "<br>" : ch;

        el.innerHTML = out;
        setTimeout(step, 30);
    }

    step();
})();


// ==============================
// COLOREADO AUTOMÁTICO PYTHON
// (IGNORA EL TAGLINE)
// ==============================
document.querySelectorAll(".code-like:not(#tagline)").forEach(block => {

    let html = block.innerText;

    // Palabras clave
    html = html.replace(
        /\b(def|return|if|else|elif|class|for|while|import|from|as|print|in|True|False|None)\b/g,
        '<span class="keyword">$1</span>'
    );

    // Strings entre comillas simples o dobles
    html = html.replace(
        /(\".*?\"|\'.*?\')/g,
        '<span class="string">$1</span>'
    );

    // Comentarios
    html = html.replace(
        /(#.*?$)/gm,
        '<span class="comment">$1</span>'
    );

    // Números
    html = html.replace(
        /\b(\d+)\b/g,
        '<span class="number">$1</span>'
    );

    block.innerHTML = html;
});
