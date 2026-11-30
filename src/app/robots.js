export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: "https://nostra.netlify.app/sitemap.xml",
    };
}