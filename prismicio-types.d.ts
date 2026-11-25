import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type HomepageDocumentDataSlicesSlice = HeroSlice | IntroSplitSlice | FeatureCardsSlice | FundingMatrixSlice | TrustPortfolioSlice | ProcessStepsSlice | ExpertiseEvidenceSlice | CtaBandSlice

/**
 * Content for Homepage documents
 */
interface HomepageDocumentData {
	/**
	 * Slice Zone field in *Homepage*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomepageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: homepage.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: homepage.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Homepage*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Homepage document from Prismic
 *
 * - **API ID**: `homepage`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomepageDocumentData>, "homepage", Lang>;

type PartnerHomepageDocumentDataSlicesSlice = HeroSlice | IntroSplitSlice | FeatureCardsSlice | FundingMatrixSlice | TrustPortfolioSlice | ProcessStepsSlice | ExpertiseEvidenceSlice | CtaBandSlice

/**
 * Content for Partner Homepage documents
 */
interface PartnerHomepageDocumentData {
	/**
	 * Slice Zone field in *Partner Homepage*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: partner_homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PartnerHomepageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Partner Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: partner_homepage.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Partner Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: partner_homepage.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Partner Homepage*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: partner_homepage.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Partner Homepage document from Prismic
 *
 * - **API ID**: `partner_homepage`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PartnerHomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<PartnerHomepageDocumentData>, "partner_homepage", Lang>;

export type AllDocumentTypes = HomepageDocument | PartnerHomepageDocument;

/**
 * Primary content in *CTA Band → Default → Primary*
 */
export interface CtaBandSliceDefaultPrimary {
	/**
	 * Background field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: mist
	 * - **API ID Path**: cta_band.default.primary.tone
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	tone: prismic.SelectField<"mist" | "navy", "filled">;
	
	/**
	 * Eyebrow field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_band.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_band.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_band.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Small print (optional) field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_band.default.primary.note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
	
	/**
	 * Button field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: cta_band.default.primary.cta
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Show school search preview field in *CTA Band → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: cta_band.default.primary.show_school_search
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_school_search: prismic.BooleanField;
}

/**
 * Default variation for CTA Band Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaBandSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CtaBandSliceDefaultPrimary>, never>;

/**
 * Slice variation for *CTA Band*
 */
type CtaBandSliceVariation = CtaBandSliceDefault

/**
 * CTA Band Shared Slice
 *
 * - **API ID**: `cta_band`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CtaBandSlice = prismic.SharedSlice<"cta_band", CtaBandSliceVariation>;

/**
 * Primary content in *Expertise Evidence → Default → Primary*
 */
export interface ExpertiseEvidenceSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Text link (optional) field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Source: publisher field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_publisher
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_publisher: prismic.KeyTextField;
	
	/**
	 * Source: exact title field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_title: prismic.KeyTextField;
	
	/**
	 * Source: URL field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	source_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Source: published field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_published
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	source_published: prismic.DateField;
	
	/**
	 * Source: last checked by EEP field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_checked
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	source_checked: prismic.DateField;
	
	/**
	 * Source: applies to field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_applies_to
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_applies_to: prismic.KeyTextField;
	
	/**
	 * Source: summary field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_summary
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_summary: prismic.KeyTextField;
	
	/**
	 * Disclaimer field in *Expertise Evidence → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: expertise_evidence.default.primary.source_disclaimer
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_disclaimer: prismic.KeyTextField;
}

/**
 * Default variation for Expertise Evidence Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ExpertiseEvidenceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ExpertiseEvidenceSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Expertise Evidence*
 */
type ExpertiseEvidenceSliceVariation = ExpertiseEvidenceSliceDefault

/**
 * Expertise Evidence Shared Slice
 *
 * - **API ID**: `expertise_evidence`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ExpertiseEvidenceSlice = prismic.SharedSlice<"expertise_evidence", ExpertiseEvidenceSliceVariation>;

/**
 * Item in *Feature Cards → Default → Primary → Cards*
 */
export interface FeatureCardsSliceDefaultPrimaryItemsItem {
	/**
	 * Kicker (small label above the title) field in *Feature Cards → Default → Primary → Cards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.items[].kicker
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	kicker: prismic.KeyTextField;
	
	/**
	 * Title field in *Feature Cards → Default → Primary → Cards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Copy field in *Feature Cards → Default → Primary → Cards*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Link (optional) field in *Feature Cards → Default → Primary → Cards*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *Feature Cards → Default → Primary*
 */
export interface FeatureCardsSliceDefaultPrimary {
	/**
	 * Anchor ID (optional, for #links) field in *Feature Cards → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * Background field in *Feature Cards → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: paper
	 * - **API ID Path**: feature_cards.default.primary.tone
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	tone: prismic.SelectField<"paper" | "white" | "navy", "filled">;
	
	/**
	 * Eyebrow field in *Feature Cards → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Feature Cards → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Introduction field in *Feature Cards → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Cards field in *Feature Cards → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature_cards.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<FeatureCardsSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for Feature Cards Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeatureCardsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FeatureCardsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Feature Cards*
 */
type FeatureCardsSliceVariation = FeatureCardsSliceDefault

/**
 * Feature Cards Shared Slice
 *
 * - **API ID**: `feature_cards`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeatureCardsSlice = prismic.SharedSlice<"feature_cards", FeatureCardsSliceVariation>;

/**
 * Item in *Funding Matrix → Default → Primary → Funding routes*
 */
export interface FundingMatrixSliceDefaultPrimaryRoutesItem {
	/**
	 * Route name field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Upfront capital field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].upfront
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	upfront: prismic.KeyTextField;
	
	/**
	 * Equipment owned by field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].ownership
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	ownership: prismic.KeyTextField;
	
	/**
	 * Maintenance field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].maintenance
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	maintenance: prismic.KeyTextField;
	
	/**
	 * What to review field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].review
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	review: prismic.KeyTextField;
}

/**
 * Primary content in *Funding Matrix → Default → Primary*
 */
export interface FundingMatrixSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Funding Matrix → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Funding Matrix → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy field in *Funding Matrix → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Button field in *Funding Matrix → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.cta
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Funding routes field in *Funding Matrix → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	routes: prismic.GroupField<Simplify<FundingMatrixSliceDefaultPrimaryRoutesItem>>;
	
	/**
	 * Footnote (keep: terms vary, no guarantee) field in *Funding Matrix → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.footnote
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footnote: prismic.KeyTextField;
}

/**
 * Default variation for Funding Matrix Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FundingMatrixSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FundingMatrixSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Funding Matrix*
 */
type FundingMatrixSliceVariation = FundingMatrixSliceDefault

/**
 * Funding Matrix Shared Slice
 *
 * - **API ID**: `funding_matrix`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FundingMatrixSlice = prismic.SharedSlice<"funding_matrix", FundingMatrixSliceVariation>;

/**
 * Item in *Hero → Partner diagram → Primary → Diagram: partner types*
 */
export interface HeroSlicePartnerDiagramPrimaryPartnersItem {
	/**
	 * Partner type field in *Hero → Partner diagram → Primary → Diagram: partner types*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.partners[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * What they provide field in *Hero → Partner diagram → Primary → Diagram: partner types*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.partners[].role
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	role: prismic.KeyTextField;
}

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Supporting copy field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Primary button field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.primary_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary button field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.secondary_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Qualifier (small print under the buttons) field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.qualifier
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	qualifier: prismic.KeyTextField;
	
	/**
	 * Photo field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.photo
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	photo: prismic.ImageField<never>;
	
	/**
	 * Photo brief (shown until a photo is added) field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.photo_brief
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
	
	/**
	 * Show illustrative energy chart over the photo field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: hero.default.primary.show_energy_chart
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_energy_chart: prismic.BooleanField;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Primary content in *Hero → Partner diagram → Primary*
 */
export interface HeroSlicePartnerDiagramPrimary {
	/**
	 * Eyebrow field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Supporting copy field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Primary button field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.primary_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary button field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.secondary_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Qualifier (small print under the buttons) field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.qualifier
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	qualifier: prismic.KeyTextField;
	
	/**
	 * Diagram: customers field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.customer
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	customer: prismic.KeyTextField;
	
	/**
	 * Diagram: EEP's role field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.eep_role
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eep_role: prismic.KeyTextField;
	
	/**
	 * Diagram: partner types field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.partners[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	partners: prismic.GroupField<Simplify<HeroSlicePartnerDiagramPrimaryPartnersItem>>;
	
	/**
	 * Diagram: footnote field in *Hero → Partner diagram → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.partnerDiagram.primary.model_note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	model_note: prismic.KeyTextField;
}

/**
 * Partner diagram variation for Hero Slice
 *
 * - **API ID**: `partnerDiagram`
 * - **Description**: Partner diagram
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlicePartnerDiagram = prismic.SharedSliceVariation<"partnerDiagram", Simplify<HeroSlicePartnerDiagramPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSlicePartnerDiagram

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Primary content in *Intro Split → Default → Primary*
 */
export interface IntroSplitSliceDefaultPrimary {
	/**
	 * Anchor ID (optional, for #links) field in *Intro Split → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: intro_split.default.primary.anchor
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	anchor: prismic.KeyTextField;
	
	/**
	 * Eyebrow field in *Intro Split → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: intro_split.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Lead heading field in *Intro Split → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: intro_split.default.primary.lead_heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	lead_heading: prismic.RichTextField;
	
	/**
	 * Lead copy field in *Intro Split → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: intro_split.default.primary.lead_body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	lead_body: prismic.KeyTextField;
	
	/**
	 * Supporting heading field in *Intro Split → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: intro_split.default.primary.support_heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	support_heading: prismic.KeyTextField;
	
	/**
	 * Supporting copy field in *Intro Split → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: intro_split.default.primary.support_body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	support_body: prismic.KeyTextField;
}

/**
 * Default variation for Intro Split Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IntroSplitSliceDefault = prismic.SharedSliceVariation<"default", Simplify<IntroSplitSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Intro Split*
 */
type IntroSplitSliceVariation = IntroSplitSliceDefault

/**
 * Intro Split Shared Slice
 *
 * - **API ID**: `intro_split`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type IntroSplitSlice = prismic.SharedSlice<"intro_split", IntroSplitSliceVariation>;

/**
 * Item in *Process Steps → Default → Primary → Steps (in order)*
 */
export interface ProcessStepsSliceDefaultPrimaryStepsItem {
	/**
	 * Step title field in *Process Steps → Default → Primary → Steps (in order)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.steps[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Step description field in *Process Steps → Default → Primary → Steps (in order)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.steps[].body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
}

/**
 * Primary content in *Process Steps → Default → Primary*
 */
export interface ProcessStepsSliceDefaultPrimary {
	/**
	 * Background field in *Process Steps → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: white
	 * - **API ID Path**: process_steps.default.primary.tone
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	tone: prismic.SelectField<"white" | "paper", "filled">;
	
	/**
	 * Eyebrow field in *Process Steps → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Process Steps → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Introduction field in *Process Steps → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Button (optional) field in *Process Steps → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.cta
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Steps (in order) field in *Process Steps → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: process_steps.default.primary.steps[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	steps: prismic.GroupField<Simplify<ProcessStepsSliceDefaultPrimaryStepsItem>>;
}

/**
 * Default variation for Process Steps Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProcessStepsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ProcessStepsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Process Steps*
 */
type ProcessStepsSliceVariation = ProcessStepsSliceDefault

/**
 * Process Steps Shared Slice
 *
 * - **API ID**: `process_steps`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProcessStepsSlice = prismic.SharedSlice<"process_steps", ProcessStepsSliceVariation>;

/**
 * Item in *Trust Portfolio → Default → Primary → Key points*
 */
export interface TrustPortfolioSliceDefaultPrimaryPointsItem {
	/**
	 * Point field in *Trust Portfolio → Default → Primary → Key points*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.points[].point
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	point: prismic.KeyTextField;
}

/**
 * Item in *Trust Portfolio → Default → Primary → Example academies (illustrative)*
 */
export interface TrustPortfolioSliceDefaultPrimarySitesItem {
	/**
	 * Academy field in *Trust Portfolio → Default → Primary → Example academies (illustrative)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.sites[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Phase field in *Trust Portfolio → Default → Primary → Example academies (illustrative)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.sites[].phase
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	phase: prismic.KeyTextField;
	
	/**
	 * Next step field in *Trust Portfolio → Default → Primary → Example academies (illustrative)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.sites[].status
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	status: prismic.KeyTextField;
	
	/**
	 * Selected for first review field in *Trust Portfolio → Default → Primary → Example academies (illustrative)*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: trust_portfolio.default.primary.sites[].selected
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	selected: prismic.BooleanField;
}

/**
 * Primary content in *Trust Portfolio → Default → Primary*
 */
export interface TrustPortfolioSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Key points field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.points[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	points: prismic.GroupField<Simplify<TrustPortfolioSliceDefaultPrimaryPointsItem>>;
	
	/**
	 * Button field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.cta
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Example trust name (illustrative) field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.trust_name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	trust_name: prismic.KeyTextField;
	
	/**
	 * Example academies (illustrative) field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.sites[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	sites: prismic.GroupField<Simplify<TrustPortfolioSliceDefaultPrimarySitesItem>>;
	
	/**
	 * Illustrative note (keep: no data verified) field in *Trust Portfolio → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trust_portfolio.default.primary.note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
}

/**
 * Default variation for Trust Portfolio Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TrustPortfolioSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TrustPortfolioSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Trust Portfolio*
 */
type TrustPortfolioSliceVariation = TrustPortfolioSliceDefault

/**
 * Trust Portfolio Shared Slice
 *
 * - **API ID**: `trust_portfolio`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TrustPortfolioSlice = prismic.SharedSlice<"trust_portfolio", TrustPortfolioSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			PartnerHomepageDocument,
			PartnerHomepageDocumentData,
			PartnerHomepageDocumentDataSlicesSlice,
			AllDocumentTypes,
			CtaBandSlice,
			CtaBandSliceDefaultPrimary,
			CtaBandSliceVariation,
			CtaBandSliceDefault,
			ExpertiseEvidenceSlice,
			ExpertiseEvidenceSliceDefaultPrimary,
			ExpertiseEvidenceSliceVariation,
			ExpertiseEvidenceSliceDefault,
			FeatureCardsSlice,
			FeatureCardsSliceDefaultPrimaryItemsItem,
			FeatureCardsSliceDefaultPrimary,
			FeatureCardsSliceVariation,
			FeatureCardsSliceDefault,
			FundingMatrixSlice,
			FundingMatrixSliceDefaultPrimaryRoutesItem,
			FundingMatrixSliceDefaultPrimary,
			FundingMatrixSliceVariation,
			FundingMatrixSliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSlicePartnerDiagramPrimaryPartnersItem,
			HeroSlicePartnerDiagramPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSlicePartnerDiagram,
			IntroSplitSlice,
			IntroSplitSliceDefaultPrimary,
			IntroSplitSliceVariation,
			IntroSplitSliceDefault,
			ProcessStepsSlice,
			ProcessStepsSliceDefaultPrimaryStepsItem,
			ProcessStepsSliceDefaultPrimary,
			ProcessStepsSliceVariation,
			ProcessStepsSliceDefault,
			TrustPortfolioSlice,
			TrustPortfolioSliceDefaultPrimaryPointsItem,
			TrustPortfolioSliceDefaultPrimarySitesItem,
			TrustPortfolioSliceDefaultPrimary,
			TrustPortfolioSliceVariation,
			TrustPortfolioSliceDefault
		}
	}
}