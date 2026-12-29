
import { MAX_CHARS, saveDemoPost } from "../blog-demo-store.js";

const $ = id => document.getElementById(id);

// Manage visible screens

const views = [
    "login-view",
    "forgot-view",
    "dashboard-view"
];

function showView(id) {
    for (const view of views) {
        $(view).hidden = view !== id;
    }
}

// Temporary demo credentials

const DEMO_EMAIL = "demo@example.com";
const DEMO_PASSWORD = "Demo123!";

// Fill demo credentials

$("fill-demo").addEventListener("click", () => {
    $("login-email").value = DEMO_EMAIL;
    $("login-password").value = DEMO_PASSWORD;
    $("login-status").textContent = "";
});

// Show or hide password

$("show-password").addEventListener("click", () => {

    const input = $("login-password");
    const visible = input.type === "password";

    input.type = visible ? "text" : "password";

    $("show-password").textContent = visible ? "Hide" : "Show";

    $("show-password").setAttribute(
        "aria-pressed",
        String(visible)
    );
});

// Demo login functionality

$("login-form").addEventListener("submit", event => {

    event.preventDefault();

    const email = $("login-email").value.trim().toLowerCase();
    const password = $("login-password").value;

    const matches =
        email === DEMO_EMAIL &&
        password === DEMO_PASSWORD;

    $("login-password").value = "";

    if (!matches) {
        $("login-status").textContent =
            "Use the displayed demo credentials. Real login is not connected.";

        return;
    }

    $("login-status").textContent = "";

    showView("dashboard-view");
});

// Open forgot password screen

$("forgot-button").addEventListener("click", () => {

    $("forgot-email").value = $("login-email").value;
    $("login-password").value = "";
    $("forgot-status").textContent = "";

    showView("forgot-view");
});

// Return to login

$("back-to-login").addEventListener("click", () => {

    $("forgot-form").reset();

    showView("login-view");
});

// Preview password recovery

$("forgot-form").addEventListener("submit", event => {

    event.preventDefault();

    $("forgot-form").reset();

    $("forgot-status").textContent =
        "Demo only. No reset email was sent.";
});

// Preview password change

$("change-form").addEventListener("submit", event => {

    event.preventDefault();

    const old = $("old-password").value;
    const next = $("new-password").value;
    const confirmation = $("confirm-password").value;

    if (old !== DEMO_PASSWORD) {

        $("change-status").textContent =
            "Use the current demo password.";

        return;
    }

    if (next !== confirmation) {

        $("change-status").textContent =
            "The sample passwords do not match.";

        return;
    }

    $("change-form").reset();

    $("change-status").textContent =
        "Demo validation complete. No password was changed.";
});

// Blog form elements

const fileInput = $("blog-image");
const textInput = $("blog-content");
const preview = $("image-preview");
const publish = $("publish-button");

let imageData = "";
let selection = 0;

// Live character counter

function updateCounter() {

    const chars = Array.from(textInput.value);

    if (chars.length > MAX_CHARS) {
        textInput.value = chars.slice(0, MAX_CHARS).join("");
    }

    $("character-count").textContent =
        Array.from(textInput.value).length +
        " / " +
        MAX_CHARS +
        " characters";
}

textInput.addEventListener("input", updateCounter);

// Clear blog composer

function clearComposer() {

    selection++;

    $("blog-form").reset();

    imageData = "";

    preview.hidden = true;
    preview.removeAttribute("src");

    publish.disabled = false;

    updateCounter();
}

// Logout functionality

$("logout").addEventListener("click", () => {

    clearComposer();

    $("publish-status").textContent = "";

    $("change-form").reset();
    $("change-status").textContent = "";

    $("login-form").reset();

    $("login-password").type = "password";
    $("show-password").textContent = "Show";

    $("show-password").setAttribute(
        "aria-pressed",
        "false"
    );

    showView("login-view");
});

// Validate and resize uploaded image

async function prepareImage(file) {

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (
        !allowedTypes.includes(file.type) ||
        file.size > 10 * 1024 * 1024
    ) {
        throw new Error(
            "Choose a JPG, PNG or WebP picture no larger than 10 MB."
        );
    }

    const url = URL.createObjectURL(file);

    try {

        const image = new Image();

        image.src = url;

        await image.decode();

        if (!image.naturalWidth || !image.naturalHeight) {
            throw new Error("Invalid picture.");
        }

        const scale = Math.min(
            1,
            1000 / Math.max(
                image.naturalWidth,
                image.naturalHeight
            )
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
            1,
            Math.round(image.naturalWidth * scale)
        );

        canvas.height = Math.max(
            1,
            Math.round(image.naturalHeight * scale)
        );

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#fffdfa";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        ctx.drawImage(
            image,
            0,
            0,
            canvas.width,
            canvas.height
        );

        return canvas.toDataURL("image/jpeg", 0.72);

    } finally {

        URL.revokeObjectURL(url);
    }
}

// Upload and preview selected picture

fileInput.addEventListener("change", async () => {

    const current = ++selection;

    imageData = "";

    preview.hidden = true;
    preview.removeAttribute("src");

    $("publish-status").textContent = "";

    const file = fileInput.files[0];

    if (!file) {
        publish.disabled = false;
        return;
    }

    publish.disabled = true;

    try {

        const data = await prepareImage(file);

        if (current !== selection) {
            return;
        }

        imageData = data;

        preview.src = data;
        preview.hidden = false;

    } catch (error) {

        if (current !== selection) {
            return;
        }

        fileInput.value = "";

        $("publish-status").textContent =
            "Could not prepare that image. Choose a valid JPG, PNG or WebP under 10 MB.";

    } finally {

        if (current === selection) {
            publish.disabled = false;
        }
    }
});

// Publish demo blog

$("blog-form").addEventListener("submit", event => {

    event.preventDefault();

    if (!imageData || !textInput.value.trim()) {

        $("publish-status").textContent =
            "Choose one picture and write a blog first.";

        return;
    }

    try {

        saveDemoPost(textInput.value, imageData);

        clearComposer();

        $("publish-status").textContent =
            "Demo post saved in this browser. Open the blog preview to see it.";

    } catch (error) {

        $("publish-status").textContent =
            "Could not save the demo post. Browser storage may be full or unavailable.";
    }
});
