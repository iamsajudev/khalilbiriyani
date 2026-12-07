import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import SiteFooter from "@/components/layout/SiteFooter";
import OriginalHomeScripts from "@/components/home-variants/OriginalHomeScripts";

type OriginalHomePageProps = {
  variant: number;
};

type OriginalScript = {
  src?: string;
  type?: string;
  content?: string;
};

const templateRoutes: Record<string, string> = {
  "index.html": "/index-1",
  "index-2.html": "/index-2",
  "index-3.html": "/index-3",
  "index-4.html": "/index-4",
  "index-5.html": "/index-5",
  "index-6.html": "/index-6",
  "index-7.html": "/index-7",
  "index-8.html": "/index-8",
  "index-9.html": "/index-9",
  "index-10.html": "/index-10",
  "index-11.html": "/index-11",
  "about.html": "/about",
  "blog-details.html": "/news-details",
  "checkout.html": "/checkout",
  "coming-soon.html": "/coming-soon",
  "contact.html": "/contact",
  "faq.html": "/faq",
  "forget-password.html": "/forget-password",
  "gallery.html": "/gallery",
  "history.html": "/history",
  "menu.html": "/menu",
  "new-password.html": "/new-password",
  "news-details.html": "/news-details",
  "news-grid.html": "/news-grid",
  "news.html": "/news",
  "order-tracking.html": "/order-tracking",
  "privacy-policy.html": "/privacy-policy",
  "reservation.html": "/reservation",
  "shop-cart.html": "/shop-cart",
  "shop-details.html": "/shop-details",
  "shop-grid-sidebar.html": "/shop-grid-sidebar",
  "shop-list-sidebar.html": "/shop-list-sidebar",
  "shop-list.html": "/shop-list",
  "shop.html": "/shop",
  "sign-in.html": "/sign-in",
  "sign-up.html": "/sign-up",
  "team-details.html": "/team-details",
  "team.html": "/team",
  "testimonial.html": "/testimonial",
  "verify.html": "/verify",
  "view-order-tracking.html": "/view-order-tracking",
  "wishlist.html": "/wishlist",
};

async function getOriginalHomeHtml(variant: number) {
  "use cache";
  cacheLife("max");

  const filename = `index-${variant}.html`;
  const sourcePath = path.join(process.cwd(), "public", "foodies", filename);
  return readFile(sourcePath, "utf8");
}

function findElementEnd(markup: string, start: number, tagName: string) {
  const tags = /<\/?([a-z][\w:-]*)\b[^>]*>/gi;
  tags.lastIndex = start;
  let depth = 0;
  let match: RegExpExecArray | null;

  while ((match = tags.exec(markup))) {
    if (match[1].toLowerCase() !== tagName) continue;

    if (match[0].startsWith("</")) {
      depth -= 1;
    } else if (!match[0].endsWith("/>")) {
      depth += 1;
    }

    if (depth === 0) return tags.lastIndex;
  }

  throw new Error(`Unclosed ${tagName} element in original home template`);
}

function unwrapElementById(markup: string, elementId: string) {
  const openingTags = /<div\b[^>]*>/gi;
  let match: RegExpExecArray | null;

  while ((match = openingTags.exec(markup))) {
    const id = match[0].match(/\bid\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (id !== elementId) continue;

    const end = findElementEnd(markup, match.index, "div");
    const innerStart = match.index + match[0].length;
    const innerMarkup = markup.slice(innerStart, end);
    const closingTag = /<\/div\s*>\s*$/i.exec(innerMarkup);

    if (!closingTag) {
      throw new Error(`Missing closing div for ${elementId} in original home template`);
    }

    const closingStart = innerStart + closingTag.index;
    return markup.slice(0, match.index) + markup.slice(innerStart, closingStart) + markup.slice(end);
  }

  throw new Error(`Missing ${elementId} element in original home template`);
}

function removeElements(
  markup: string,
  tagName: string,
  shouldRemove: (openingTag: string) => boolean = () => true,
) {
  const openingTags = new RegExp(`<${tagName}\\b[^>]*>`, "gi");
  let result = "";
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = openingTags.exec(markup))) {
    if (!shouldRemove(match[0])) continue;

    const end = findElementEnd(markup, match.index, tagName.toLowerCase());
    result += markup.slice(cursor, match.index);
    cursor = end;
    openingTags.lastIndex = end;
  }

  return result + markup.slice(cursor);
}

function hasClass(className: string) {
  return (openingTag: string) => {
    const classes = openingTag.match(/\bclass\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
    return classes.split(/\s+/).includes(className);
  };
}

function rewriteTemplateLinks(markup: string) {
  return markup
    .replace(/\bhref=(["'])([^"']+)\1/gi, (fullMatch, quote: string, href: string) => {
      const pathPart = href.split(/[?#]/, 1)[0];
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(pathPart)) return fullMatch;

      const filename = pathPart.split("/").pop()?.toLowerCase();
      const route = filename ? templateRoutes[filename] : undefined;
      if (!route) return fullMatch;

      const suffix = href.slice(pathPart.length);
      return `href=${quote}${route}${suffix}${quote}`;
    })
    .replace(/(["'(])assets\//g, '$1/foodies/assets/');
}

function readOriginalScripts(html: string): OriginalScript[] {
  const scripts: OriginalScript[] = [];

  for (const [, attributes, content] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,
  )) {
    const src = attributes.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2];
    const type = attributes.match(/\btype\s*=\s*(["'])(.*?)\1/i)?.[2];

    if (src) {
      if (src.endsWith("/distortion-img.js")) continue;

      scripts.push({
        src: src.startsWith("/") || /^https?:\/\//i.test(src)
          ? src
          : `/foodies/${src}`,
        ...(type ? { type } : {}),
      });
      continue;
    }

    if (type && !/^(?:text|application)\/javascript$|^module$/i.test(type)) {
      continue;
    }

    if (content.trim()) {
      scripts.push({
        ...(type ? { type } : {}),
        content,
      });
    }
  }

  return scripts;
}

export default async function OriginalHomePage({
  variant,
}: OriginalHomePageProps) {
  if (!Number.isInteger(variant) || variant < 5 || variant > 11) {
    throw new Error(`Unsupported original homepage variant: ${variant}`);
  }

  const filename = `index-${variant}.html`;
  const html = await getOriginalHomeHtml(variant);
  const bodyMatch = html.match(/<body\b([^>]*)>([\s\S]*?)<\/body\s*>/i);

  if (!bodyMatch) {
    throw new Error(`Missing body element in original home template: ${filename}`);
  }

  const bodyClasses =
    bodyMatch[1].match(/\bclass\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
  const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)]
    .map(([, css]) => css)
    .join("\n");
  let content = bodyMatch[2].replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "");

  content = removeElements(content, "header");
  content = removeElements(content, "footer");
  content = removeElements(content, "div", hasClass("fix-area"));
  content = removeElements(content, "div", hasClass("offcanvas__overlay"));
  content = removeElements(content, "div", hasClass("preloader"));
  content = removeElements(content, "div", hasClass("mouseCursor"));
  content = removeElements(content, "button", (tag) => /\bid\s*=\s*(["'])back-top\1/i.test(tag));
  if (variant === 9) {
    content = unwrapElementById(content, "smooth-content");
    content = unwrapElementById(content, "smooth-wrapper");
  }
  content = rewriteTemplateLinks(content);

  return (
    <div className={`legacy-home-page ${bodyClasses}`}>
      {styles && <style dangerouslySetInnerHTML={{ __html: styles }} />}
      <OriginalHomeScripts scripts={readOriginalScripts(html)} />
      {variant === 9 ? (
        <>
          <div id="smooth-wrapper">
            <div id="smooth-content">
              <main dangerouslySetInnerHTML={{ __html: content }} />
              <SiteFooter />
            </div>
          </div>
          <div className="mouseCursor cursor-outer" />
          <div className="mouseCursor cursor-inner" />
        </>
      ) : (
        <>
          <main dangerouslySetInnerHTML={{ __html: content }} />
          <SiteFooter />
        </>
      )}
    </div>
  );
}
