import { readPosts } from "../blog-demo-store.js";

const container = document.getElementById("blog-list");
const empty = document.getElementById("empty-blogs");

// Display saved blogs

function renderPosts() {

    container.replaceChildren();

    let posts;

    try {
        posts = readPosts();
    } catch {
        empty.hidden = false;

        empty.textContent =
            "Could not read demo posts from this browser.";

        return;
    }

    empty.hidden = posts.length > 0;
    empty.textContent = "No blog posts yet.";

    for (const post of posts) {

        // Create blog card

        const card = document.createElement("article");

        card.className = "bf-post";

        // Blog image

        const image = document.createElement("img");

        image.src = post.image;
        image.alt = "Picture accompanying this blog update";
        image.loading = "lazy";

        // Blog content container

        const content = document.createElement("div");

        // Publication date

        const time = document.createElement("time");

        time.dateTime = post.createdAt;

        time.textContent = new Date(
            post.createdAt
        ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        // Blog message

        const message = document.createElement("p");

        message.textContent = post.text;

        // Assemble blog card

        content.append(time, message);

        card.append(image, content);

        container.append(card);
    }
}

// Load blogs when page opens

renderPosts();

// Update when browser storage changes

window.addEventListener("storage", renderPosts);