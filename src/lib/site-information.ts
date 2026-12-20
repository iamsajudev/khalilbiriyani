export interface FooterLinkItem {
    title: string;
    url: string;
}

export interface FooterSection {
    title: string;
    links: FooterLinkItem[];
}

export interface ContactEntry {
    title: string | null;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
}

export interface SocialLinkItem {
    icon_class: string;
    url: string;
}

export interface DayHours {
    start: string;
    end: string;
    closed: string;
}

export interface SiteInformationResponse {
    success: boolean;
    settings: {
        website_name: string | null;
        website_name_bn: string | null;
        site_title: string | null;
        site_motto: string | null;
        footer_description: string | null;
        branding: {
            site_logo_white: string | null;
            site_logo_black: string | null;
            site_favicon: string | null;
            theme_color: string | null;
            secondary_theme_color: string | null;
        };
        contact: {
            emails: ContactEntry[];
            phones: ContactEntry[];
            addresses: ContactEntry[];
            contact_person: unknown[];
        };
        seo: {
            site_url: string | null;
            meta_title?: string | null;
            meta_keyword?: string | null;
            meta_tags?: string | null;
            meta_description?: string | null;
            og_title?: string | null;
            og_description?: string | null;
            canonical_url?: string | null;
            google_site_verification?: string | null;
            bing_site_verification?: string | null;
            ga4_measurement_id?: string | null;
            google_tag_id?: string | null;
            meta_pixel_id?: string | null;
            og_image: string | null;
        };
        social_links: SocialLinkItem[];
        footer_links: FooterLinkItem[];
        footer_sections: FooterSection[];
        business_hours: Record<string, DayHours>;
        copyright_text: string | null;
        developer: {
            text: string | null;
            url: string | null;
        };
    };
}

const SITE_INFO_ENDPOINT =
    "https://admin.khalilbiryanijamaica.com/api/v1/site-information";

export async function getSiteInformation(): Promise<SiteInformationResponse | null> {
    try {
        const res = await fetch(SITE_INFO_ENDPOINT, {
            next: { revalidate: 300 },
        });

        if (!res.ok) {
            return null;
        }

        const data: SiteInformationResponse = await res.json();
        return data?.success ? data : null;
    } catch {
        return null;
    }
}