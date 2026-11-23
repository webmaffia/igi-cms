import type { Schema, Struct } from '@strapi/strapi';

export interface BeatPlatformSectionBeatPlatformSection
  extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_section_beat_platform_sections';
  info: {
    displayName: 'BEAT Platform Section';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.RichText;
    elementImage: Schema.Attribute.Media<'images'>;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
  };
}

export interface ContactContact extends Struct.ComponentSchema {
  collectionName: 'components_contact_contacts';
  info: {
    displayName: 'Contact';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface FooterInternalLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_internal_links';
  info: {
    displayName: 'Internal links';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/'>;
    text: Schema.Attribute.String;
  };
}

export interface FooterLegalLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_legal_links';
  info: {
    displayName: 'Legal Links';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/'>;
    text: Schema.Attribute.String;
  };
}

export interface FooterLinksColumn extends Struct.ComponentSchema {
  collectionName: 'components_footer_links_columns';
  info: {
    displayName: 'Links Column';
  };
  attributes: {
    columnHeading: Schema.Attribute.Enumeration<
      ['SCIENCE', 'PIPELINE', 'ABOUT US', 'RESOURCES']
    >;
    InernalLinks: Schema.Attribute.Component<'footer.internal-links', true>;
  };
}

export interface FooterSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    displayName: 'Social Links';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/'>;
  };
}

export interface GlobalBanner extends Struct.ComponentSchema {
  collectionName: 'components_global_banners';
  info: {
    displayName: 'Banner';
  };
  attributes: {
    description: Schema.Attribute.Text;
    DesktopBannerImage: Schema.Attribute.Media<'images'>;
    heading: Schema.Attribute.String;
    mobileBannerImage: Schema.Attribute.Media<'images'>;
    primaryCta: Schema.Attribute.Component<'global.button', false>;
    secondaryCta: Schema.Attribute.Component<'global.button', false>;
    videoBanner: Schema.Attribute.Media<'videos'>;
  };
}

export interface GlobalButton extends Struct.ComponentSchema {
  collectionName: 'components_global_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/'>;
    text: Schema.Attribute.String;
  };
}

export interface GlobalSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    noIndex: Schema.Attribute.Boolean;
  };
}

export interface HighlightsLists extends Struct.ComponentSchema {
  collectionName: 'components_highlights_lists';
  info: {
    displayName: 'Lists';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.String;
  };
}

export interface HomepageHighlights extends Struct.ComponentSchema {
  collectionName: 'components_homepage_highlights';
  info: {
    displayName: 'Highlights';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    lists: Schema.Attribute.Component<'highlights.lists', true>;
  };
}

export interface MultiMechanisticBiologyMultiMechanisticBiology
  extends Struct.ComponentSchema {
  collectionName: 'components_multi_mechanistic_biology_multi_mechanistic_biologies';
  info: {
    displayName: 'Multi Mechanistic Biology';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    taglineHighlight: Schema.Attribute.String;
    taglinePrefix: Schema.Attribute.String;
  };
}

export interface OncologyPipelineOncologyPipeline
  extends Struct.ComponentSchema {
  collectionName: 'components_oncology_pipeline_oncology_pipelines';
  info: {
    displayName: 'Oncology Pipeline';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    cards: Schema.Attribute.Component<'oncology-pipeline.program-card', true>;
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
  };
}

export interface OncologyPipelineProgramCard extends Struct.ComponentSchema {
  collectionName: 'components_oncology_pipeline_program_cards';
  info: {
    displayName: 'Program Card';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    indication: Schema.Attribute.String;
    programName: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    tagline: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'beat-platform-section.beat-platform-section': BeatPlatformSectionBeatPlatformSection;
      'contact.contact': ContactContact;
      'footer.internal-links': FooterInternalLinks;
      'footer.legal-links': FooterLegalLinks;
      'footer.links-column': FooterLinksColumn;
      'footer.social-links': FooterSocialLinks;
      'global.banner': GlobalBanner;
      'global.button': GlobalButton;
      'global.seo': GlobalSeo;
      'highlights.lists': HighlightsLists;
      'homepage.highlights': HomepageHighlights;
      'multi-mechanistic-biology.multi-mechanistic-biology': MultiMechanisticBiologyMultiMechanisticBiology;
      'oncology-pipeline.oncology-pipeline': OncologyPipelineOncologyPipeline;
      'oncology-pipeline.program-card': OncologyPipelineProgramCard;
    }
  }
}
