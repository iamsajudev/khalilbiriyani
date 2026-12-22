"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
    formatMoney,
    normalizeCateringMenuJson,
    type CateringMenuData,
    type TraySizeKey,
} from "@/lib/catering-menu";

type CateringMenuClientProps = {
    initialData: CateringMenuData;
    detailSlugsByName: Record<string, string>;
    jsonEndpoint?: string;
};

type SelectedTrayDraft = {
    itemId: string;
    name: string;
    sectionTitle: string;
    size: TraySizeKey | "unit";
    price: number;
    qty: number;
};

const TRAY_META: Array<{
    key: TraySizeKey;
    label: string;
    fallbackIcon: string;
}> = [
        { key: "full", label: "Full Tray", fallbackIcon: "fa-layer-group" },
        { key: "medium", label: "Medium Tray", fallbackIcon: "fa-border-all" },
        { key: "half", label: "Small Tray", fallbackIcon: "fa-table-cells-large" },
    ];

function triggerPdfDownload(url: string, fileName: string) {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
function TrayPanSvg({ size }: { size: TraySizeKey }) {
    const dims =
        size === "full"
            ? { width: 54, height: 22 }
            : size === "medium"
                ? { width: 44, height: 19 }
                : { width: 34, height: 16 };

    return (
        <svg
            width={dims.width}
            height={dims.height}
            viewBox="0 0 64 28"
            fill="none"
            aria-hidden="true"
        >
            {/* Flanged catering foil tray rim */}
            <path
                d="M4 6.5C4 4.8 5.6 3.5 7.6 3.5H56.4C58.4 3.5 60 4.8 60 6.5L56.5 22.5C56.1 24.1 54.6 25.2 52.8 25.2H11.2C9.4 25.2 7.9 24.1 7.5 22.5L4 6.5Z"
                fill="#CBD5E1"
                stroke="#475569"
                strokeWidth="2.2"
                strokeLinejoin="round"
            />
            {/* Inner recessed pan */}
            <path
                d="M10 8.5H54L51.4 20.4C51.1 21.4 50.2 22.1 49.1 22.1H14.9C13.8 22.1 12.9 21.4 12.6 20.4L10 8.5Z"
                fill="#F8FAFC"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            {/* Subtle foil rib lines */}
            <line x1="22" y1="11" x2="23.2" y2="20" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="32" y1="11" x2="32" y2="20" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="42" y1="11" x2="40.8" y2="20" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    );
}

export default function CateringMenuClient({
    initialData,
    detailSlugsByName,
    jsonEndpoint,
}: CateringMenuClientProps) {
    const [menuData, setMenuData] = useState<CateringMenuData>(initialData);
    const [activeSectionId, setActiveSectionId] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [highlightedSize, setHighlightedSize] = useState<TraySizeKey | "all">("all");
    const [refreshing, setRefreshing] = useState(false);
    const [draftItems, setDraftItems] = useState<Record<string, SelectedTrayDraft>>({});

    const getItemDetailHref = (name: string) => {
        const slug = detailSlugsByName[name.trim().toLowerCase()];
        return slug ? `/catering/${slug}` : undefined;
    };

    useEffect(() => {
        if (!jsonEndpoint) return;
        let cancelled = false;

        setRefreshing(true);
        fetch(jsonEndpoint, { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : null))
            .then((json) => {
                if (cancelled || !json) return;
                const normalized = normalizeCateringMenuJson(json);
                if (normalized.sections.length > 0) {
                    setMenuData(normalized);
                }
            })
            .catch(() => { })
            .finally(() => {
                if (!cancelled) setRefreshing(false);
            });

        return () => {
            cancelled = true;
        };
    }, [jsonEndpoint]);

    const filteredSections = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return menuData.sections
            .filter((sec) => activeSectionId === "all" || sec.id === activeSectionId)
            .map((sec) => {
                if (!q) return sec;
                return {
                    ...sec,
                    trayItems: sec.trayItems.filter(
                        (it) =>
                            it.name.toLowerCase().includes(q) ||
                            (it.description ?? "").toLowerCase().includes(q),
                    ),
                    singleItems: sec.singleItems.filter(
                        (it) =>
                            it.name.toLowerCase().includes(q) ||
                            (it.description ?? "").toLowerCase().includes(q),
                    ),
                };
            })
            .filter((sec) => sec.trayItems.length > 0 || sec.singleItems.length > 0);
    }, [menuData.sections, activeSectionId, searchQuery]);

    const addDraftItem = (
        key: string,
        itemId: string,
        name: string,
        sectionTitle: string,
        size: TraySizeKey | "unit",
        price: number,
    ) => {
        setDraftItems((prev) => {
            const existing = prev[key];
            return {
                ...prev,
                [key]: {
                    itemId,
                    name,
                    sectionTitle,
                    size,
                    price,
                    qty: (existing?.qty ?? 0) + 1,
                },
            };
        });
    };

    const draftList = Object.values(draftItems);
    const draftTotal = draftList.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

    return (
        <div className="cme-page">
            <style jsx>{`
        .cme-page {
          background: #f8f2ea;
          min-height: 100vh;
          padding-bottom: 104px;
        }

        .cme-hero {
          background:
            radial-gradient(circle at 85% 20%, rgba(230, 81, 0, 0.25), transparent 45%),
            linear-gradient(135deg, #3b070d 0%, #5b0f17 60%, #270408 100%);
          color: #ffffff;
          padding: 56px 0 48px;
        }

        .cme-eyebrow {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #fbbf24;
          margin-bottom: 10px;
        }

        .cme-title {
          font-size: clamp(32px, 5vw, 50px);
          font-weight: 800;
          margin: 0 0 10px;
          color: #ffffff;
        }

        .cme-subtitle {
          max-width: 660px;
          font-size: 15.5px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.86);
          margin: 0 0 22px;
        }

        .cme-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cme-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 20px;
          border-radius: 999px;
          border: none;
          background: #e65100;
          color: #ffffff;
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          cursor: pointer;
        }

        .cme-btn-primary:hover {
          background: #cc4700;
          color: #ffffff;
        }

        .cme-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 20px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          cursor: pointer;
        }

        .cme-toolbar {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(248, 242, 234, 0.94);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #e4d8c8;
          padding: 12px 0;
        }

        .cme-toolbar-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .cme-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .cme-pill {
          padding: 7px 15px;
          border-radius: 999px;
          border: 1px solid #d9cbb9;
          background: #ffffff;
          color: #4a0b12;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .cme-pill.active {
          background: #4a0b12;
          border-color: #4a0b12;
          color: #ffffff;
        }

        .cme-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .cme-input,
        .cme-select {
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid #d9cbb9;
          background: #ffffff;
          font-size: 13px;
          color: #1f2937;
        }

        .cme-poster {
          margin-top: 32px;
          background: #fbf4ea;
          border: 1px solid #eadbc8;
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 16px 38px rgba(48, 12, 16, 0.07);
        }

        .cme-poster-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 360px;
          align-items: stretch;
        }

        .cme-poster-grid.media-left {
          grid-template-columns: 360px minmax(0, 1fr);
        }

        @media (max-width: 991.98px) {
          .cme-poster-grid,
          .cme-poster-grid.media-left {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        .cme-photo-pane {
          padding: 20px;
          background: #f5eadb;
          display: flex;
          align-items: stretch;
        }

        .cme-poster-grid.media-left .cme-photo-pane {
          order: 1;
          border-right: 1px solid #e6d6c3;
        }

        .cme-poster-grid:not(.media-left) .cme-photo-pane {
          order: 2;
          border-left: 1px solid #e6d6c3;
        }

        @media (max-width: 991.98px) {
          .cme-poster-grid.media-left .cme-photo-pane,
          .cme-poster-grid:not(.media-left) .cme-photo-pane {
            order: -1;
            border: none;
            border-bottom: 1px solid #e6d6c3;
          }
        }

        .cme-side-photo {
          width: 100%;
          height: 100%;
          min-height: 360px;
          max-height: 620px;
          object-fit: cover;
          border-radius: 20px;
          display: block;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
          background: #ead9c5;
        }

        .cme-main-column {
          padding: 32px 34px;
          background: #fbf4ea;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .cme-poster-grid.media-left .cme-main-column {
          order: 2;
        }

        .cme-poster-grid:not(.media-left) .cme-main-column {
          order: 1;
        }

        @media (max-width: 991.98px) {
          .cme-main-column {
            padding: 24px 20px;
          }
        }

        .cme-script-heading {
          font-family: Georgia, "Times New Roman", serif;
          font-style: italic;
          font-size: clamp(32px, 3.8vw, 44px);
          font-weight: 700;
          color: #6b151a;
          margin: 0 0 6px;
          line-height: 1.1;
        }

        .cme-tray-headers {
          display: grid;
          grid-template-columns: minmax(0, 1fr) repeat(3, 112px);
          gap: 10px;
          align-items: end;
          padding: 0 8px 14px;
          border-bottom: 2px solid #e4d4c1;
          margin-bottom: 8px;
        }

        @media (max-width: 640px) {
          .cme-tray-headers,
          .cme-tray-row {
            grid-template-columns: minmax(0, 1fr) repeat(3, 76px) !important;
            gap: 6px !important;
          }
        }

        .cme-tray-col-head {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .cme-tray-col-label {
          font-size: 12px;
          font-weight: 800;
          color: #3b1c1e;
          letter-spacing: 0.03em;
        }

        .cme-tray-icon-fallback {
          width: 76px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid #d5c3ad;
          background: linear-gradient(180deg, #f3f4f6 0%, #d1d5db 100%);
          color: #374151;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }

        .cme-tray-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) repeat(3, 112px);
          gap: 10px;
          align-items: center;
          padding: 9px 8px;
          border-bottom: 1px dashed #e3d3c0;
        }

        .cme-tray-row:last-child {
          border-bottom: none;
        }

        :global(.cme-menu-item-link) {
          color: inherit;
          text-decoration: none;
          transition: color 0.16s ease;
        }

        :global(.cme-menu-item-link:hover) {
          color: #e65100;
          text-decoration: underline;
        }

        :global(.cme-menu-item-link:focus-visible) {
          outline: 2px solid #e65100;
          outline-offset: 3px;
          border-radius: 2px;
        }

        .cme-price-chip {
          width: 100%;
          padding: 7px 8px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          color: #261616;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          transition: all 0.16s ease;
        }

        .cme-price-chip:hover:not(:disabled) {
          background: #e65100;
          color: #ffffff;
        }

        .cme-price-chip.is-highlighted {
          background: #fff0e3;
          border-color: #f3c8a5;
        }

        .cme-price-chip:disabled {
          opacity: 0.35;
          cursor: default;
        }

        .cme-single-table-wrap {
          overflow-x: auto;
        }

        .cme-single-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 440px;
        }

        .cme-single-table th {
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #3b1c1e;
          padding: 10px 10px 12px;
          border-bottom: 2px solid #e4d4c1;
          text-align: left;
        }

        .cme-single-table th.num,
        .cme-single-table td.num {
          text-align: right;
          width: 160px;
        }

        .cme-single-table td {
          padding: 10px;
          border-bottom: 1px dashed #e3d3c0;
          vertical-align: middle;
        }

        .cme-single-table tr:last-child td {
          border-bottom: none;
        }

        .cme-single-table tr:hover td {
          background: rgba(255, 255, 255, 0.55);
        }

        .cme-unit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-width: 104px;
          padding: 7px 12px;
          border-radius: 10px;
          border: 1px solid #dfd2c2;
          background: #ffffff;
          color: #261616;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.16s ease;
        }

        .cme-unit-btn:hover {
          border-color: #e65100;
          background: #e65100;
          color: #ffffff;
        }

        .cme-draft-bar {
          position: fixed;
          left: 50%;
          bottom: 18px;
          transform: translateX(-50%);
          z-index: 50;
          width: min(920px, calc(100% - 32px));
          background: #2b070c;
          color: #ffffff;
          border-radius: 18px;
          padding: 14px 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.28);
        }
      `}</style>

            <header className="cme-hero">
                <div className="container">
                    <div className="cme-eyebrow">
                        <i className="fa-solid fa-utensils" /> {menuData.brandName}
                        {refreshing ? " · Syncing..." : ""}
                    </div>
                    <h1 className="cme-title">{menuData.heading}</h1>
                    <p className="cme-subtitle">{menuData.subheading}</p>
                    <div className="cme-actions">
                        <a
                            href={`${menuData.pdfUrl}#navpanes=0&view=FitH`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cme-btn-primary"
                        >
                            <i className="fa-regular fa-file-pdf" /> Preview PDF Menu
                        </a>
                        <button
                            type="button"
                            className="cme-btn-ghost"
                            onClick={() => triggerPdfDownload(menuData.pdfUrl, menuData.pdfName)}
                        >
                            <i className="fa-regular fa-download" /> Download PDF
                        </button>
                    </div>
                </div>
            </header>

            <div className="cme-toolbar">
                <div className="container cme-toolbar-inner">
                    <div className="cme-pills">
                        <button
                            type="button"
                            className={`cme-pill${activeSectionId === "all" ? " active" : ""}`}
                            onClick={() => setActiveSectionId("all")}
                        >
                            All Packages
                        </button>
                        {menuData.sections.map((sec) => (
                            <button
                                key={sec.id}
                                type="button"
                                className={`cme-pill${activeSectionId === sec.id ? " active" : ""}`}
                                onClick={() => setActiveSectionId(sec.id)}
                            >
                                {sec.title}
                            </button>
                        ))}
                    </div>

                    <div className="cme-controls">
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search dishes..."
                            aria-label="Search catering dishes"
                            className="cme-input"
                        />
                        <select
                            value={highlightedSize}
                            onChange={(e) =>
                                setHighlightedSize(e.target.value as TraySizeKey | "all")
                            }
                            aria-label="Highlight tray size"
                            className="cme-select"
                        >
                            <option value="all">All Tray Sizes</option>
                            <option value="full">Highlight Full Tray</option>
                            <option value="medium">Highlight Medium Tray</option>
                            <option value="half">Highlight Small Tray</option>
                        </select>
                    </div>
                </div>
            </div>

            <main className="container pb-4">
                {filteredSections.map((section, idx) => {
                    const isMediaLeft =
                        section.imagePosition === "left" ||
                        (!section.imagePosition && idx % 2 === 1);
                    const hasTrayItems = section.trayItems.length > 0;

                    return (
                        <section key={section.id} className="cme-poster">
                            <div
                                className={`cme-poster-grid${isMediaLeft ? " media-left" : ""}`}
                            >
                                <div className="cme-main-column">
                                    <div className="mb-3">
                                        <h2 className="cme-script-heading">{section.title}</h2>
                                        {section.subtitle && (
                                            <p className="text-muted small mb-0">{section.subtitle}</p>
                                        )}
                                    </div>

                                    {hasTrayItems ? (
                                        <>
                                            <div className="cme-tray-headers">
                                                <div className="small fw-bold text-uppercase text-muted">
                                                    Click price to add
                                                </div>
                                                {TRAY_META.map((tray) => {
                                                    const iconSrc = menuData.trayIcons?.[tray.key];
                                                    return (
                                                        <div key={tray.key} className="cme-tray-col-head">
                                                            <span className="cme-tray-col-label">{tray.label}</span>
                                                            {iconSrc ? (
                                                                <img
                                                                    src={iconSrc}
                                                                    alt={tray.label}
                                                                    style={{
                                                                        width: "76px",
                                                                        height: "36px",
                                                                        objectFit: "cover",
                                                                        borderRadius: "8px",
                                                                    }}
                                                                />
                                                            ) : (
                                                                <span className="cme-tray-icon-fallback">
                                                                    <TrayPanSvg size={tray.key} />
                                                                </span>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {section.trayItems.map((item) => {
                                                const detailHref = getItemDetailHref(item.name);

                                                return (
                                                    <div key={item.id} className="cme-tray-row">
                                                        <div className="pe-2">
                                                            {detailHref ? (
                                                                <Link
                                                                    href={detailHref}
                                                                    className="cme-menu-item-link fw-bold text-dark"
                                                                >
                                                                    {item.name}
                                                                </Link>
                                                            ) : (
                                                                <span className="fw-bold text-dark">{item.name}</span>
                                                            )}
                                                            {item.badge && (
                                                                <span
                                                                    className="ms-2 badge rounded-pill"
                                                                    style={{ background: "#ffe6d1", color: "#b44300" }}
                                                                >
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {TRAY_META.map((tray) => {
                                                            const price = item.prices[tray.key];
                                                            const draftKey = `${item.id}:${tray.key}`;
                                                            const qty = draftItems[draftKey]?.qty ?? 0;
                                                            const isHighlighted = highlightedSize === tray.key;

                                                            return (
                                                                <button
                                                                    key={tray.key}
                                                                    type="button"
                                                                    disabled={price === null || price === undefined}
                                                                    className={`cme-price-chip${isHighlighted ? " is-highlighted" : ""
                                                                        }`}
                                                                    onClick={() =>
                                                                        price !== null &&
                                                                        price !== undefined &&
                                                                        addDraftItem(
                                                                            draftKey,
                                                                            item.id,
                                                                            item.name,
                                                                            section.title,
                                                                            tray.key,
                                                                            price,
                                                                        )
                                                                    }
                                                                >
                                                                    <span>{formatMoney(price)}</span>
                                                                    {qty > 0 && (
                                                                        <span className="badge bg-dark">×{qty}</span>
                                                                    )}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                );
                                            })}
                                        </>
                                    ) : (
                                        <div className="cme-single-table-wrap">
                                            <table className="cme-single-table">
                                                <thead>
                                                    <tr>
                                                        <th>Menu Item</th>
                                                        <th>Unit</th>
                                                        <th className="num">Price (Click to Add)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {section.singleItems.map((item) => {
                                                        const draftKey = `${item.id}:unit`;
                                                        const qty = draftItems[draftKey]?.qty ?? 0;
                                                        const detailHref = getItemDetailHref(item.name);

                                                        return (
                                                            <tr key={item.id}>
                                                                <td className="fw-bold text-dark">
                                                                    {detailHref ? (
                                                                        <Link
                                                                            href={detailHref}
                                                                            className="cme-menu-item-link"
                                                                        >
                                                                            {item.name}
                                                                        </Link>
                                                                    ) : (
                                                                        item.name
                                                                    )}
                                                                </td>
                                                                <td className="text-muted small">
                                                                    {item.unitLabel ?? "each"}
                                                                </td>
                                                                <td className="num">
                                                                    <button
                                                                        type="button"
                                                                        className="cme-unit-btn"
                                                                        onClick={() =>
                                                                            addDraftItem(
                                                                                draftKey,
                                                                                item.id,
                                                                                item.name,
                                                                                section.title,
                                                                                "unit",
                                                                                item.price,
                                                                            )
                                                                        }
                                                                    >
                                                                        <span>{formatMoney(item.price)}</span>
                                                                        {qty > 0 && (
                                                                            <span className="badge bg-dark">×{qty}</span>
                                                                        )}
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>

                                {section.image && (
                                    <aside className="cme-photo-pane">
                                        <img
                                            src={section.image}
                                            alt={section.title}
                                            className="cme-side-photo"
                                        />
                                    </aside>
                                )}
                            </div>
                        </section>
                    );
                })}
            </main>

            {draftList.length > 0 && (
                <div className="cme-draft-bar">
                    <div>
                        <strong>Estimated Catering Quote: {formatMoney(draftTotal)}</strong>
                        <div className="small opacity-75">
                            {draftList.reduce((acc, i) => acc + i.qty, 0)} tray/item selection(s)
                        </div>
                    </div>
                    <div className="d-flex gap-2">
                        <button
                            type="button"
                            className="cme-btn-ghost"
                            onClick={() => setDraftItems({})}
                        >
                            Clear
                        </button>
                        <Link href="/catering" className="cme-btn-primary">
                            Request Catering Booking
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}