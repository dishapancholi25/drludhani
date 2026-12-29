
import { readPosts } from "../blog-demo-store.js";

const container = document.getElementById("blog-list");
const empty = document.getElementById("empty-blogs");
const recentSection = document.getElementById("recent-blogs");

function renderPosts() {

    if (!container) {
        return;
    }

    container.replaceChildren();

    let posts;

    try {
        posts = readPosts();
    } catch {

        if (empty) {
            empty.hidden = false;
            empty.textContent = "Could not load blog posts.";
        }

        if (recentSection) {
            recentSection.hidden = true;
        }

        return;
    }

    // Limit homepage to two recent blogs

    const limit = Number(container.dataset.limit) || posts.length;

    const visiblePosts = posts.slice(0, limit);

    if (empty) {
        empty.hidden = posts.length > 0;
        empty.textContent = "No blog posts yet.";
    }

    // Hide homepage section when there are no blogs

    if (recentSection) {
        recentSection.hidden = visiblePosts.length === 0;
    }

    // Generate blog cards

    for (const post of visiblePosts) {

        const card = document.createElement("article");
        card.className = "bf-post";

        const image = document.createElement("img");
        image.src = post.image;
        image.alt = "Picture accompanying this blog update";
        image.loading = "lazy";

        const content = document.createElement("div");

        const time = document.createElement("time");

        time.dateTime = post.createdAt;

        time.textContent = new Date(
            post.createdAt
        ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const message = document.createElement("p");
        message.textContent = post.text;

        content.append(time, message);
        card.append(image, content);
        container.append(card);
    }
}

renderPosts();

window.addEventListener("storage", renderPosts);
