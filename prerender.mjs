import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ROUTES = [
  "/",
  "/case-studies",
  "/roi-calculator/",
  "/case-study/vention/",
  "/case-study/fabulingua/",
  "/case-study/hippocratic-ai/",
  "/case-study/helpcare-ai/",
  "/case-study/elate-staffing/",
  "/case-study/forplayers/",
  "/case-study/crawford-thomas/",
  "/case-study/connect-group/",
];

const PAGE_META = {
  "/": {
    title: "Develop and Transform | Market Access for Staffing Firms",
    description:
      "We connect staffing firms with decision-makers under active hiring pressure. Exclusive access model. 90-Day Proof Period included.",
  },
  "/case-studies": {
    title: "Staffing Agency Case Studies | Develop and Transform",
    description:
      "Real results from staffing firms and B2B businesses that used signal-timed market access to reach hiring decision-makers. 8 markets. $360K+ revenue generated.",
  },
  "/roi-calculator/": {
    title: "ROI Calculator | Develop and Transform",
    description:
      "Project investment, expected revenue, ROI multiple, and break-even instantly. Built for live sales conversations with staffing and B2B firms.",
  },
  "/case-study/vention/": {
    title: "Vention: $85K Revenue in One Quarter | Develop and Transform",
    description:
      "How Develop and Transform helped Vention access manufacturing automation decision-makers at peak readiness, generating $85K attributed revenue in one quarter.",
  },
  "/case-study/fabulingua/": {
    title: "FabuLingua: 5 EdTech Clients in 48 Days | Develop and Transform",
    description:
      "How FabuLingua secured 5 new education technology clients in 48 days by reaching curriculum decision-makers during active planning windows.",
  },
  "/case-study/hippocratic-ai/": {
    title: "Hippocratic AI: 2 Deals, $35K in 60 Days | Develop and Transform",
    description:
      "How Hippocratic AI reached hospital technology decision-makers at the exact moment of readiness, securing 2 new partnerships and $35K attributed in 60 days.",
  },
  "/case-study/helpcare-ai/": {
    title: "HelpCare AI: Key Healthcare Clients Secured | Develop and Transform",
    description:
      "How HelpCare AI broke through healthcare procurement trust barriers to secure key clients using trust-anchored, signal-timed introductions.",
  },
  "/case-study/elate-staffing/": {
    title: "Elate Staffing: 22 Placements in 55 Days | Develop and Transform",
    description:
      "How Elate Staffing secured 22 placements in 55 days and improved lead conversion 50% by reaching UK hiring managers before competitors.",
  },
  "/case-study/forplayers/": {
    title: "ForPlayers: 70,000 EUR in 3 Months | Develop and Transform",
    description:
      "How ForPlayers secured 70,000 EUR in esports sponsorship revenue by entering brand conversations during active campaign planning windows.",
  },
  "/case-study/crawford-thomas/": {
    title: "Crawford Thomas: 39 Placements, $100K | Develop and Transform",
    description:
      "How Crawford Thomas Recruiting achieved 39 manufacturing placements and $100K attributed revenue in one quarter using labor shortage signal monitoring.",
  },
  "/case-study/connect-group/": {
    title: "Connect Group: $105K in AI Recruitment | Develop and Transform",
    description:
      "How Connect Group generated $105K in one quarter by entering post-funding AI hiring windows before competitors reached technical decision-makers.",
  },
};

function buildBreadcrumbSchema(url, title) {
  if (url === "/") return null;

  if (url === "/case-studies") {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://developandtransform.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: "https://developandtransform.com/case-studies",
        },
      ],
    });
  }

  const companyName = title.split(" Case Study")[0].split(": ")[0];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://developandtransform.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: "https://developandtransform.com/case-studies",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: companyName,
        item: `https://developandtransform.com${url}`,
      },
    ],
  });
}

async function prerender() {
  const templatePath = path.resolve(__dirname, "dist", "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const serverEntryPath = path.resolve(__dirname, "dist", "server", "entry-server.js");
  const serverEntryUrl = pathToFileURL(serverEntryPath).href;
  const { render } = await import(serverEntryUrl);

  const today = new Date().toISOString().split("T")[0];

  console.log("\n[prerender] Generating static HTML files...\n");

  for (const url of ROUTES) {
    const appHtml = render(url);
    const meta = PAGE_META[url] || PAGE_META["/"];
    const canonicalUrl = `https://developandtransform.com${url === "/" ? "/" : url.endsWith("/") ? url : url + "/"}`;

    let html = template.replace("<!--app-html-->", appHtml);

    html = html.replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`);
    html = html.replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${meta.description}" />`
    );
    html = html.replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${meta.title}" />`
    );
    html = html.replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${meta.description}" />`
    );
    html = html.replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${meta.title}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content=".*?" \/>/,
      `<meta name="twitter:description" content="${meta.description}" />`
    );

    const breadcrumb = buildBreadcrumbSchema(url, meta.title);
    if (breadcrumb) {
      html = html.replace(
        "</head>",
        `<script type="application/ld+json">${breadcrumb}</script>\n</head>`
      );
    }

    const outPath =
      url === "/"
        ? path.resolve(__dirname, "dist", "index.html")
        : path.resolve(__dirname, "dist", ...url.split("/").filter(Boolean), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf-8");
    console.log(`  OK  ${url}  ->  ${path.relative(__dirname, outPath)}`);
  }

  const sitemapPath = path.resolve(__dirname, "public", "sitemap.xml");
  let sitemap = fs.readFileSync(sitemapPath, "utf-8");
  sitemap = sitemap.replace(/<lastmod>.*?<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
  fs.writeFileSync(sitemapPath, sitemap, "utf-8");
  console.log(`\n[prerender] sitemap.xml lastmod updated to ${today}`);

  console.log("\n[prerender] Done. Deploy the dist/ folder.\n");
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
