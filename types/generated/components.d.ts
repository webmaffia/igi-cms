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

export interface BeatPlatformAssembly extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_assemblies';
  info: {
    description: 'Reliable assembly section: heading, body, flow image, feature cards and citation';
    displayName: 'Assembly';
  };
  attributes: {
    body: Schema.Attribute.Text;
    cards: Schema.Attribute.Component<'beat-platform.feature-card', true>;
    citation: Schema.Attribute.Text;
    flowImage: Schema.Attribute.Media<'images'>;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    mobileFlowImage: Schema.Attribute.Media<'images'>;
  };
}

export interface BeatPlatformChoice extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_choices';
  info: {
    description: 'A labelled callout around the antibody diagram';
    displayName: 'Choice';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface BeatPlatformChoices extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_choices_sections';
  info: {
    description: 'Molecular choices section. Items are placed around the antibody in the order listed (top-left, top-right, bottom-left, bottom-right).';
    displayName: 'Choices';
  };
  attributes: {
    antibodyImage: Schema.Attribute.Media<'images'>;
    body: Schema.Attribute.Text;
    closingText: Schema.Attribute.Text;
    headingHighlight: Schema.Attribute.String;
    headingLine1: Schema.Attribute.String;
    headingLine2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'beat-platform.choice', true>;
    mobileAntibodyImage: Schema.Attribute.Media<'images'>;
  };
}

export interface BeatPlatformDevelopability extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_developabilities';
  info: {
    description: 'Developability section: heading, lead, icon list, button and vesicle image';
    displayName: 'Developability';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    items: Schema.Attribute.Component<'beat-platform.icon-item', true>;
    lead: Schema.Attribute.Text;
    mobileVesicleImage: Schema.Attribute.Media<'images'>;
    vesicleImage: Schema.Attribute.Media<'images'>;
  };
}

export interface BeatPlatformFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_feature_cards';
  info: {
    description: 'Icon, title and text card';
    displayName: 'Feature Card';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface BeatPlatformHero extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_heroes';
  info: {
    description: 'Top banner: eyebrow, heading (new line = line break), lead, two buttons and background image';
    displayName: 'Hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.Text;
    lead: Schema.Attribute.Text;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
    primaryCta: Schema.Attribute.Component<'global.button', false>;
    secondaryCta: Schema.Attribute.Component<'global.button', false>;
  };
}

export interface BeatPlatformIconItem extends Struct.ComponentSchema {
  collectionName: 'components_beat_platform_icon_items';
  info: {
    description: 'Icon with one line of text';
    displayName: 'Icon Item';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.String;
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
    mobileImage: Schema.Attribute.Media<'images'>;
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

export interface HeaderMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_header_menu_items';
  info: {
    description: 'A top-level menu link. Add sub-links to make it a dropdown group on mobile.';
    displayName: 'Menu Item';
  };
  attributes: {
    children: Schema.Attribute.Component<'header.sub-link', true>;
    href: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HeaderSubLink extends Struct.ComponentSchema {
  collectionName: 'components_header_sub_links';
  info: {
    description: 'A link under a menu item';
    displayName: 'Sub Link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HighlightsLists extends Struct.ComponentSchema {
  collectionName: 'components_highlights_lists';
  info: {
    displayName: 'Lists';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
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
    heading: Schema.Attribute.Text;
    headingHighlight: Schema.Attribute.Text;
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

export interface OurApproachCtaSection extends Struct.ComponentSchema {
  collectionName: 'components_our_approach_cta_sections';
  info: {
    description: 'Heading (plain first line + highlighted second line), description, button and image';
    displayName: 'CTA Section';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
  };
}

export interface OurApproachHero extends Struct.ComponentSchema {
  collectionName: 'components_our_approach_heroes';
  info: {
    description: 'Top banner: eyebrow, heading (use a new line for a line break), lead text and background image';
    displayName: 'Hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.Text;
    lead: Schema.Attribute.Text;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
  };
}

export interface OurApproachMultispecificity extends Struct.ComponentSchema {
  collectionName: 'components_our_approach_multispecificities';
  info: {
    description: 'Multispecificity matters in cancer section';
    displayName: 'Multispecificity';
  };
  attributes: {
    body: Schema.Attribute.Text;
    emphasisBody: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    mobileImage: Schema.Attribute.Media<'images'>;
  };
}

export interface OurApproachProgram extends Struct.ComponentSchema {
  collectionName: 'components_our_approach_programs';
  info: {
    description: 'A program card (molecule artwork is chosen by the molecule field)';
    displayName: 'Program';
  };
  attributes: {
    alt: Schema.Attribute.String;
    kind: Schema.Attribute.String;
    molecule: Schema.Attribute.Enumeration<['a', 'b']> &
      Schema.Attribute.DefaultTo<'a'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    note: Schema.Attribute.Text;
  };
}

export interface OurApproachStrategies extends Struct.ComponentSchema {
  collectionName: 'components_our_approach_strategies';
  info: {
    description: 'Tailored strategies heading and program cards';
    displayName: 'Strategies';
  };
  attributes: {
    heading: Schema.Attribute.String;
    headingAccent: Schema.Attribute.String;
    programs: Schema.Attribute.Component<'our-approach.program', true>;
  };
}

export interface PipelinePageClinical extends Struct.ComponentSchema {
  collectionName: 'components_pipeline_page_clinicals';
  info: {
    description: 'Clinical development section: heading, lead, button, image and trial cards';
    displayName: 'Clinical';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    lead: Schema.Attribute.Text;
    mobileImage: Schema.Attribute.Media<'images'>;
    trials: Schema.Attribute.Component<'pipeline-page.trial', true>;
  };
}

export interface PipelinePageHero extends Struct.ComponentSchema {
  collectionName: 'components_pipeline_page_heroes';
  info: {
    description: 'Top banner: eyebrow, heading, one button and background image';
    displayName: 'Hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cta: Schema.Attribute.Component<'global.button', false>;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.Text;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
  };
}

export interface PipelinePageProgram extends Struct.ComponentSchema {
  collectionName: 'components_pipeline_page_programs';
  info: {
    description: 'One pipeline row. Stage bars: full = reached, half = in progress, empty = not yet';
    displayName: 'Program';
  };
  attributes: {
    barOne: Schema.Attribute.Enumeration<['full', 'half', 'empty']> &
      Schema.Attribute.DefaultTo<'empty'>;
    barThree: Schema.Attribute.Enumeration<['full', 'half', 'empty']> &
      Schema.Attribute.DefaultTo<'empty'>;
    barTwo: Schema.Attribute.Enumeration<['full', 'half', 'empty']> &
      Schema.Attribute.DefaultTo<'empty'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    partner: Schema.Attribute.String;
    setting: Schema.Attribute.String;
    showArrow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    stage: Schema.Attribute.String;
  };
}

export interface PipelinePageTable extends Struct.ComponentSchema {
  collectionName: 'components_pipeline_page_tables';
  info: {
    description: 'Pipeline table: heading, description, column labels and program rows';
    displayName: 'Table';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    headingHighlight: Schema.Attribute.String;
    partnerLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Partner / Rights'>;
    programs: Schema.Attribute.Component<'pipeline-page.program', true>;
    settingLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Cancer setting'>;
    stageLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Development stage'>;
  };
}

export interface PipelinePageTrial extends Struct.ComponentSchema {
  collectionName: 'components_pipeline_page_trials';
  info: {
    description: 'A clinical trial card';
    displayName: 'Trial';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    linkText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'View on ClinicalTrials.gov'>;
    linkUrl: Schema.Attribute.String;
    meta: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'beat-platform-section.beat-platform-section': BeatPlatformSectionBeatPlatformSection;
      'beat-platform.assembly': BeatPlatformAssembly;
      'beat-platform.choice': BeatPlatformChoice;
      'beat-platform.choices': BeatPlatformChoices;
      'beat-platform.developability': BeatPlatformDevelopability;
      'beat-platform.feature-card': BeatPlatformFeatureCard;
      'beat-platform.hero': BeatPlatformHero;
      'beat-platform.icon-item': BeatPlatformIconItem;
      'contact.contact': ContactContact;
      'footer.internal-links': FooterInternalLinks;
      'footer.legal-links': FooterLegalLinks;
      'footer.links-column': FooterLinksColumn;
      'footer.social-links': FooterSocialLinks;
      'global.banner': GlobalBanner;
      'global.button': GlobalButton;
      'global.seo': GlobalSeo;
      'header.menu-item': HeaderMenuItem;
      'header.sub-link': HeaderSubLink;
      'highlights.lists': HighlightsLists;
      'homepage.highlights': HomepageHighlights;
      'multi-mechanistic-biology.multi-mechanistic-biology': MultiMechanisticBiologyMultiMechanisticBiology;
      'oncology-pipeline.oncology-pipeline': OncologyPipelineOncologyPipeline;
      'oncology-pipeline.program-card': OncologyPipelineProgramCard;
      'our-approach.cta-section': OurApproachCtaSection;
      'our-approach.hero': OurApproachHero;
      'our-approach.multispecificity': OurApproachMultispecificity;
      'our-approach.program': OurApproachProgram;
      'our-approach.strategies': OurApproachStrategies;
      'pipeline-page.clinical': PipelinePageClinical;
      'pipeline-page.hero': PipelinePageHero;
      'pipeline-page.program': PipelinePageProgram;
      'pipeline-page.table': PipelinePageTable;
      'pipeline-page.trial': PipelinePageTrial;
    }
  }
}
