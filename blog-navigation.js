const nav = document.querySelector("#nav");
const header = document.querySelector(".header");
const footerLinks = document.querySelector("footer .footlinks");

const stylesheet = new URL(
    "./blog-features.css",
    import.meta.url
).href;

const alreadyLoaded = [
    ...document.querySelectorAll('link[rel="stylesheet"]')
].some(link => link.href === stylesheet);

if (!alreadyLoaded) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = stylesheet;
    document.head.appendChild(link);
}

const blogsURL = new URL("./blogs/", import.meta.url);
const adminURL = new URL("./admin/", import.meta.url);

// Keep Blogs in the top navigation

if (nav && header) {

    header.classList.add("blog-nav-enabled");

    nav.querySelector('[data-blog-nav="admin"]')?.remove();

    if (!nav.querySelector('[data-blog-nav="blogs"]')) {

        const blogLink = document.createElement("a");

        blogLink.href = blogsURL.href;
        blogLink.textContent = "Blogs";
        blogLink.dataset.blogNav = "blogs";

        nav.insertBefore(
            blogLink,
            nav.querySelector(".navcta")
        );
    }
}

// Add Admin Center to the footer

if (footerLinks) {

    if (!footerLinks.querySelector('[data-blog-nav="admin"]')) {

        const adminLink = document.createElement("a");

        adminLink.href = adminURL.href;
        adminLink.textContent = "Admin Center";
        adminLink.dataset.blogNav = "admin";

        footerLinks.insertBefore(
            adminLink,
            footerLinks.querySelector("p")
        );
    }
}

// Highlight current page

const path = location.pathname
    .replace(/index\.html$/, "")
    .replace(/\/?$/, "/");

if (path === blogsURL.pathname) {
    nav?.querySelector('[data-blog-nav="blogs"]')
        ?.setAttribute("aria-current", "page");
}

if (path === adminURL.pathname) {
    footerLinks?.querySelector('[data-blog-nav="admin"]')
        ?.setAttribute("aria-current", "page");
}