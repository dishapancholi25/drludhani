const STORAGE_KEY = "drludhani-blog-demo-v1";

export const MAX_CHARS = 150;

// Retrieve saved blogs
export function readPosts() {
    const value = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(value)) {
        throw new Error("Invalid demo data.");
    }

    return value.filter(post =>
        typeof post.text === "string" &&
        typeof post.image === "string" &&
        /^data:image\/jpeg;base64,/.test(post.image) &&
        typeof post.createdAt === "string" &&
        !isNaN(Date.parse(post.createdAt))
    );
}

// Save a new blog
export function saveDemoPost(text, image) {
    text = text.trim();

    if (
        !text ||
        Array.from(text).length > MAX_CHARS ||
        !/^data:image\/jpeg;base64,/.test(image)
    ) {
        throw new Error(
            "Choose a valid picture and enter 1–150 characters."
        );
    }

    const posts = readPosts();

    posts.unshift({
        text,
        image,
        createdAt: new Date().toISOString()
    });

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(posts.slice(0, 12))
    );
}