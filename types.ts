export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Company extends CosmicObject {
  type: 'companies';
  metadata: {
    company_name?: string;
    one_liner?: string;
    logo?: CosmicImage;
    hero_image?: CosmicImage;
    website?: string;
    industry?: string;
    stage?: string;
    year_invested?: number | string;
    active_investment?: boolean | string;
  };
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    name?: string;
    short_description?: string;
    details?: string;
    icon_emoji?: string;
    accent_color?: string;
    service_image?: CosmicImage;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    bio?: string;
    headshot?: CosmicImage;
    location?: string;
    linkedin_url?: string;
    email?: string;
  };
}

export interface KeyResultStat {
  label: string;
  value: string;
}

export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    headline?: string;
    summary?: string;
    story?: string;
    featured_image?: CosmicImage;
    related_company?: Company;
    service_provided?: Service | string;
    key_results?: unknown;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    quote?: string;
    person_name?: string;
    person_title?: string;
    photo?: CosmicImage;
    related_company?: Company;
    rating?: number | string;
  };
}