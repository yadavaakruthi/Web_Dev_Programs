
// 1. Format Name
function formatName(name) {
    return name.trim().toUpperCase();
}

// 2. Create Slug
function createSlug(text) {
    return text.toLowerCase().replaceAll(" ", "-");
}

// 3. Truncate Text
function truncateText(text, n) {
    return text.substring(0, n) + "...";
}

// 4. Mask Email
function maskEmail(email) {
    let pos = email.indexOf("@");
    return email.substring(0, 2) + "****" + email.substring(pos);
}

// Display Output
function display() {
    let a = formatName("ankura");
    let b = createSlug("web development course");
    let c = truncateText("JavaScript is very interesting", 10);
    let d = maskEmail("student@gmail.com");

    document.getElementById("output").innerHTML =
        "Name: " + a + "<br>" +
        "Slug: " + b + "<br>" +
        "Text: " + c + "<br>" +
        "Email: " + d;
}
