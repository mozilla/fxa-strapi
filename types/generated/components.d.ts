import type { Schema, Struct } from '@strapi/strapi';

export interface AccountsEmailConfig extends Struct.ComponentSchema {
  collectionName: 'components_accounts_email_configs';
  info: {
    displayName: 'EmailConfig';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    headline: Schema.Attribute.Text & Schema.Attribute.Required;
    subject: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AccountsFeatureFlags extends Struct.ComponentSchema {
  collectionName: 'components_accounts_feature_flags';
  info: {
    displayName: 'FeatureFlags';
  };
  attributes: {
    syncConfirmedPageHideCTA: Schema.Attribute.Boolean;
    syncHidePromoAfterLogin: Schema.Attribute.Boolean;
  };
}

export interface AccountsIllustrationsTheme extends Struct.ComponentSchema {
  collectionName: 'components_accounts_illustrations_themes';
  info: {
    displayName: 'Illustrations Theme';
  };
  attributes: {
    accentBg: Schema.Attribute.String;
    accentFg: Schema.Attribute.String;
    cloudPrimary: Schema.Attribute.String;
    cloudShadow: Schema.Attribute.String;
    hideClouds: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    primary: Schema.Attribute.String;
    primaryAlt: Schema.Attribute.String;
    secondary: Schema.Attribute.String;
  };
}

export interface AccountsImage extends Struct.ComponentSchema {
  collectionName: 'components_accounts_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    altText: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AccountsPageConfig extends Struct.ComponentSchema {
  collectionName: 'components_accounts_page_configs';
  info: {
    displayName: 'PageConfig';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headline: Schema.Attribute.String;
    logoAltText: Schema.Attribute.String;
    logoUrl: Schema.Attribute.String;
    pageTitle: Schema.Attribute.String;
    primaryButtonText: Schema.Attribute.String;
    primaryImage: Schema.Attribute.Component<'accounts.image', false>;
    splitLayout: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface AccountsShared extends Struct.ComponentSchema {
  collectionName: 'components_accounts_shareds';
  info: {
    description: '';
    displayName: 'Shared';
  };
  attributes: {
    additionalAccessibilityInfo: Schema.Attribute.String;
    backgrounds: Schema.Attribute.Component<
      'accounts.shared-backgrounds',
      false
    >;
    buttonColor: Schema.Attribute.String;
    emailFromName: Schema.Attribute.String;
    emailLogoAltText: Schema.Attribute.String;
    emailLogoUrl: Schema.Attribute.String;
    emailLogoWidth: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'280px'>;
    favicon: Schema.Attribute.String;
    featureFlags: Schema.Attribute.Component<'accounts.feature-flags', false>;
    headerLogoAltText: Schema.Attribute.String;
    headerLogoUrl: Schema.Attribute.String;
    headlineFontSize: Schema.Attribute.Enumeration<
      ['default', 'medium', 'large']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    headlineTextColor: Schema.Attribute.String;
    illustrationsTheme: Schema.Attribute.Component<
      'accounts.illustrations-theme',
      false
    >;
    logoAltText: Schema.Attribute.String;
    logoUrl: Schema.Attribute.String;
    pageTitle: Schema.Attribute.String;
  };
}

export interface AccountsSharedBackgrounds extends Struct.ComponentSchema {
  collectionName: 'components_accounts_shared_backgrounds';
  info: {
    displayName: 'All Background-Related Settings';
  };
  attributes: {
    defaultLayout: Schema.Attribute.String;
    header: Schema.Attribute.String;
    splitLayout: Schema.Attribute.String;
    splitLayoutAltText: Schema.Attribute.String;
  };
}

export interface AccountsTosAndPrivacyNoticeDetails
  extends Struct.ComponentSchema {
  collectionName: 'components_accounts_tos_and_privacy_notice_details';
  info: {
    displayName: 'Tos and Privacy Notice Details';
    icon: 'link';
  };
  attributes: {
    fontSize: Schema.Attribute.Enumeration<['default', 'medium', 'large']> &
      Schema.Attribute.DefaultTo<'default'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    privacyNoticeLink: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'https://accounts.firefox.com/legal/privacy'>;
    termsOfServiceLink: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'https://accounts.firefox.com/legal/terms'>;
  };
}

export interface EntitlementsAuthorizedClients extends Struct.ComponentSchema {
  collectionName: 'components_entitlements_authorized_clients';
  info: {
    displayName: 'Authorized Clients';
  };
  attributes: {
    clientId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface EntitlementsWebhooks extends Struct.ComponentSchema {
  collectionName: 'components_entitlements_webhooks';
  info: {
    displayName: 'Webhooks';
  };
  attributes: {
    signingClientId: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface IapAppleProductIDs extends Struct.ComponentSchema {
  collectionName: 'components_iap_apple_product_i_ds';
  info: {
    description: '';
    displayName: 'Apple Product IDs';
  };
  attributes: {
    appleProductID: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 2;
      }>;
  };
}

export interface IapGoogleSkUs extends Struct.ComponentSchema {
  collectionName: 'components_iap_google_s_kuses';
  info: {
    description: '';
    displayName: 'Google SKUs';
  };
  attributes: {
    googleSKU: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 2;
      }>;
  };
}

export interface IapStripeLegacyIapPrices extends Struct.ComponentSchema {
  collectionName: 'components_iap_stripe_legacy_iap_prices';
  info: {
    description: '';
    displayName: 'Stripe Legacy IAP Prices';
  };
  attributes: {
    stripeLegacyIapPrices: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
  };
}

export interface IapStripePlanChoices extends Struct.ComponentSchema {
  collectionName: 'components_iap_stripe_plan_choices';
  info: {
    description: '';
    displayName: 'Stripe Plan Choices';
  };
  attributes: {
    stripePlanChoices: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
  };
}

export interface MatchersEmailList extends Struct.ComponentSchema {
  collectionName: 'components_matchers_email_lists';
  info: {
    displayName: 'Email List';
    icon: 'envelopesBulk';
  };
  attributes: {
    emails: Schema.Attribute.JSON & Schema.Attribute.Required;
  };
}

export interface OfferingsRankedOfferings extends Struct.ComponentSchema {
  collectionName: 'components_offerings_ranked_offerings';
  info: {
    displayName: 'ranked offerings';
  };
  attributes: {
    generatedLabel: Schema.Attribute.String;
    offering: Schema.Attribute.Relation<'oneToOne', 'api::offering.offering'> &
      Schema.Attribute.Required;
    position: Schema.Attribute.Integer & Schema.Attribute.Required;
  };
}

export interface StripeStripeLegacyPlans extends Struct.ComponentSchema {
  collectionName: 'components_stripe_stripe_legacy_plans';
  info: {
    description: '';
    displayName: 'Stripe Legacy Plans';
  };
  attributes: {
    stripeLegacyPlan: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
  };
}

export interface StripeStripePlanChoices extends Struct.ComponentSchema {
  collectionName: 'components_stripe_stripe_plan_choices';
  info: {
    description: '';
    displayName: 'Stripe Plan Choices';
  };
  attributes: {
    stripePlanChoice: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
  };
}

export interface StripeStripePromoCodes extends Struct.ComponentSchema {
  collectionName: 'components_codes_stripe_promo_codes';
  info: {
    description: '';
    displayName: 'Stripe Promo Codes';
  };
  attributes: {
    PromoCode: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 2;
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'accounts.email-config': AccountsEmailConfig;
      'accounts.feature-flags': AccountsFeatureFlags;
      'accounts.illustrations-theme': AccountsIllustrationsTheme;
      'accounts.image': AccountsImage;
      'accounts.page-config': AccountsPageConfig;
      'accounts.shared': AccountsShared;
      'accounts.shared-backgrounds': AccountsSharedBackgrounds;
      'accounts.tos-and-privacy-notice-details': AccountsTosAndPrivacyNoticeDetails;
      'entitlements.authorized-clients': EntitlementsAuthorizedClients;
      'entitlements.webhooks': EntitlementsWebhooks;
      'iap.apple-product-i-ds': IapAppleProductIDs;
      'iap.google-sk-us': IapGoogleSkUs;
      'iap.stripe-legacy-iap-prices': IapStripeLegacyIapPrices;
      'iap.stripe-plan-choices': IapStripePlanChoices;
      'matchers.email-list': MatchersEmailList;
      'offerings.ranked-offerings': OfferingsRankedOfferings;
      'stripe.stripe-legacy-plans': StripeStripeLegacyPlans;
      'stripe.stripe-plan-choices': StripeStripePlanChoices;
      'stripe.stripe-promo-codes': StripeStripePromoCodes;
    }
  }
}
