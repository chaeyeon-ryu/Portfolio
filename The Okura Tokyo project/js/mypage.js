const pw = document.getElementById("pw");
const pwIcon = document.getElementById("pwIcon");

pwIcon.addEventListener("click", () => {
    const isPassword = pw.type === "password";
    pw.type = isPassword ? "text" : "password";
    pwIcon.src = `./img/eye_${isPassword ? "on" : "off"}.svg`;
});