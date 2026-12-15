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

type ArticleDocumentDataSlicesSlice = CtaBandSlice

/**
 * Item in *Article → Sources and further reading*
 */
export interface ArticleDocumentDataSourcesItem {
	/**
	 * Publisher field in *Article → Sources and further reading*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[].publisher
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publisher: prismic.KeyTextField;
	
	/**
	 * Title field in *Article → Sources and further reading*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * URL field in *Article → Sources and further reading*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[].url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Last checked field in *Article → Sources and further reading*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[].checked
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	checked: prismic.DateField;
}

/**
 * Content for Article documents
 */
interface ArticleDocumentData {
	/**
	 * Slice Zone field in *Article*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ArticleDocumentDataSlicesSlice>;
	
	/**
	 * Title field in *Article*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Excerpt (cards and article intro) field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.excerpt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	excerpt: prismic.KeyTextField;
	
	/**
	 * Published field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.published_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	published_date: prismic.DateField;
	
	/**
	 * Last reviewed field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.reviewed_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	reviewed_date: prismic.DateField;
	
	/**
	 * Byline (default: EEP Editorial Team) field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	author: prismic.KeyTextField;
	
	/**
	 * Feature on the Insights page field in *Article*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: article.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Body field in *Article*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Sources and further reading field in *Article*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	sources: prismic.GroupField<Simplify<ArticleDocumentDataSourcesItem>>;
	
	/**
	 * Category field in *Article*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: ContentRelationshipFieldWithData<[{"fields":["name"],"id":"category"}]>;/**
	 * Meta Title field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: article.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: article.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Article*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;/**
	 * Illustration brief (not shown on the site) field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.visual_brief
	 * - **Tab**: Editorial
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	visual_brief: prismic.KeyTextField;
	
	/**
	 * Content owner field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.content_owner
	 * - **Tab**: Editorial
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	content_owner: prismic.KeyTextField;
	
	/**
	 * Next review due field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.next_review
	 * - **Tab**: Editorial
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	next_review: prismic.DateField;
}

/**
 * Article document from Prismic
 *
 * - **API ID**: `article`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ArticleDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ArticleDocumentData>, "article", Lang>;

type CategoryDocumentDataSlicesSlice = CtaBandSlice | FeatureCardsSlice | ArticleListSlice

/**
 * Content for Article Category documents
 */
interface CategoryDocumentData {
	/**
	 * Slice Zone field in *Article Category*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: category.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<CategoryDocumentDataSlicesSlice>;
	
	/**
	 * Name field in *Article Category*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: category.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	name: prismic.RichTextField;
	
	/**
	 * Description field in *Article Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: category.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;/**
	 * Meta Title field in *Article Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: category.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Article Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: category.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Article Category*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: category.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Article Category document from Prismic
 *
 * - **API ID**: `category`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CategoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CategoryDocumentData>, "category", Lang>;

type HomepageDocumentDataSlicesSlice = HeroSlice | IntroSplitSlice | FeatureCardsSlice | FundingMatrixSlice | TrustPortfolioSlice | ProcessStepsSlice | ExpertiseEvidenceSlice | CtaBandSlice | RichTextSlice | ContactFormSlice | EnergyFlowSlice | ArticleListSlice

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

type PageDocumentDataSlicesSlice = HeroSlice | IntroSplitSlice | FeatureCardsSlice | FundingMatrixSlice | TrustPortfolioSlice | ProcessStepsSlice | ExpertiseEvidenceSlice | CtaBandSlice | RichTextSlice | ContactFormSlice | EnergyFlowSlice | ArticleListSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;
	
	/**
	 * Parent page (sets the URL, e.g. Solutions → /solutions/solar) field in *Page*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.parent
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	parent: prismic.ContentRelationshipField<"page">;/**
	 * Meta Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

type PartnerHomepageDocumentDataSlicesSlice = HeroSlice | IntroSplitSlice | FeatureCardsSlice | FundingMatrixSlice | TrustPortfolioSlice | ProcessStepsSlice | ExpertiseEvidenceSlice | CtaBandSlice | RichTextSlice | ContactFormSlice | EnergyFlowSlice | ArticleListSlice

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

type PartnerPageDocumentDataSlicesSlice = HeroSlice | IntroSplitSlice | FeatureCardsSlice | FundingMatrixSlice | TrustPortfolioSlice | ProcessStepsSlice | ExpertiseEvidenceSlice | CtaBandSlice | RichTextSlice | ContactFormSlice | EnergyFlowSlice | ArticleListSlice

/**
 * Content for Partner Page documents
 */
interface PartnerPageDocumentData {
	/**
	 * Slice Zone field in *Partner Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: partner_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PartnerPageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Partner Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: partner_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Partner Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: partner_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Partner Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: partner_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Partner Page document from Prismic
 *
 * - **API ID**: `partner_page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PartnerPageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PartnerPageDocumentData>, "partner_page", Lang>;

export type AllDocumentTypes = ArticleDocument | CategoryDocument | HomepageDocument | PageDocument | PartnerHomepageDocument | PartnerPageDocument;

/**
 * Primary content in *Article List → Default → Primary*
 */
export interface ArticleListSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article_list.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article_list.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Introduction field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article_list.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Show search and category filters field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: article_list.default.primary.show_filters
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_filters: prismic.BooleanField;
	
	/**
	 * Only this category (optional) field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article_list.default.primary.category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: prismic.ContentRelationshipField<"category">;
	
	/**
	 * Maximum articles (blank = all) field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article_list.default.primary.limit
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	limit: prismic.NumberField;
	
	/**
	 * Lead article (optional, shown first) field in *Article List → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article_list.default.primary.lead_article
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	lead_article: prismic.ContentRelationshipField<"article">;
}

/**
 * Default variation for Article List Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ArticleListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ArticleListSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Article List*
 */
type ArticleListSliceVariation = ArticleListSliceDefault

/**
 * Article List Shared Slice
 *
 * - **API ID**: `article_list`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ArticleListSlice = prismic.SharedSlice<"article_list", ArticleListSliceVariation>;

/**
 * Primary content in *Contact Form → Default → Primary*
 */
export interface ContactFormSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Contact Form → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Contact Form → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy beside the form field in *Contact Form → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Button label field in *Contact Form → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.default.primary.submit_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	submit_label: prismic.KeyTextField;
	
	/**
	 * Privacy note under the form field in *Contact Form → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.default.primary.privacy_note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	privacy_note: prismic.KeyTextField;
	
	/**
	 * Message after sending field in *Contact Form → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.default.primary.success_message
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	success_message: prismic.KeyTextField;
}

/**
 * Default variation for Contact Form Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContactFormSliceDefaultPrimary>, never>;

/**
 * Primary content in *Contact Form → Partner enquiry → Primary*
 */
export interface ContactFormSlicePartnerPrimary {
	/**
	 * Eyebrow field in *Contact Form → Partner enquiry → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.partner.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Contact Form → Partner enquiry → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.partner.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy beside the form field in *Contact Form → Partner enquiry → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.partner.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Button label field in *Contact Form → Partner enquiry → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.partner.primary.submit_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	submit_label: prismic.KeyTextField;
	
	/**
	 * Privacy note under the form field in *Contact Form → Partner enquiry → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.partner.primary.privacy_note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	privacy_note: prismic.KeyTextField;
	
	/**
	 * Message after sending field in *Contact Form → Partner enquiry → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.partner.primary.success_message
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	success_message: prismic.KeyTextField;
}

/**
 * Partner enquiry variation for Contact Form Slice
 *
 * - **API ID**: `partner`
 * - **Description**: Partner enquiry
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSlicePartner = prismic.SharedSliceVariation<"partner", Simplify<ContactFormSlicePartnerPrimary>, never>;

/**
 * Primary content in *Contact Form → Alerts signup → Primary*
 */
export interface ContactFormSliceAlertsPrimary {
	/**
	 * Eyebrow field in *Contact Form → Alerts signup → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.alerts.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Contact Form → Alerts signup → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.alerts.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy beside the form field in *Contact Form → Alerts signup → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.alerts.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Button label field in *Contact Form → Alerts signup → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.alerts.primary.submit_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	submit_label: prismic.KeyTextField;
	
	/**
	 * Privacy note under the form field in *Contact Form → Alerts signup → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.alerts.primary.privacy_note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	privacy_note: prismic.KeyTextField;
	
	/**
	 * Message after sending field in *Contact Form → Alerts signup → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact_form.alerts.primary.success_message
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	success_message: prismic.KeyTextField;
}

/**
 * Alerts signup variation for Contact Form Slice
 *
 * - **API ID**: `alerts`
 * - **Description**: Alerts signup
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSliceAlerts = prismic.SharedSliceVariation<"alerts", Simplify<ContactFormSliceAlertsPrimary>, never>;

/**
 * Slice variation for *Contact Form*
 */
type ContactFormSliceVariation = ContactFormSliceDefault | ContactFormSlicePartner | ContactFormSliceAlerts

/**
 * Contact Form Shared Slice
 *
 * - **API ID**: `contact_form`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactFormSlice = prismic.SharedSlice<"contact_form", ContactFormSliceVariation>;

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
 * Primary content in *Energy Flow → Default → Primary*
 */
export interface EnergyFlowSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Energy Flow → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: energy_flow.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Energy Flow → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: energy_flow.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Introduction field in *Energy Flow → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: energy_flow.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Footnote field in *Energy Flow → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: energy_flow.default.primary.note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
}

/**
 * Default variation for Energy Flow Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnergyFlowSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EnergyFlowSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Energy Flow*
 */
type EnergyFlowSliceVariation = EnergyFlowSliceDefault

/**
 * Energy Flow Shared Slice
 *
 * - **API ID**: `energy_flow`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnergyFlowSlice = prismic.SharedSlice<"energy_flow", EnergyFlowSliceVariation>;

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
	
	/**
	 * Mark this card as illustrative field in *Feature Cards → Default → Primary → Cards*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: feature_cards.default.primary.items[].illustrative
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	illustrative: prismic.BooleanField;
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
	
	/**
	 * Ongoing cost field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].recurring
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	recurring: prismic.KeyTextField;
	
	/**
	 * Term field in *Funding Matrix → Default → Primary → Funding routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.default.primary.routes[].term
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	term: prismic.KeyTextField;
}

/**
 * Item in *Funding Matrix → Detailed comparison → Primary → Routes (columns, exactly three)*
 */
export interface FundingMatrixSliceDetailedPrimaryRoutesItem {
	/**
	 * Route name field in *Funding Matrix → Detailed comparison → Primary → Routes (columns, exactly three)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.routes[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Worth exploring when field in *Funding Matrix → Detailed comparison → Primary → Routes (columns, exactly three)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.routes[].summary
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	summary: prismic.KeyTextField;
	
	/**
	 * Link field in *Funding Matrix → Detailed comparison → Primary → Routes (columns, exactly three)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.routes[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
 */
export interface FundingMatrixSliceDetailedPrimaryRowsItem {
	/**
	 * Starts a new area (adds a heavier line; name read by screen readers only) field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].section
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	section: prismic.KeyTextField;
	
	/**
	 * What is being compared field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].criterion
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	criterion: prismic.KeyTextField;
	
	/**
	 * Route 1: mark field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].mark_1
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	mark_1: prismic.SelectField<"yes" | "depends" | "no">;
	
	/**
	 * Route 1: explanation field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].text_1
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	text_1: prismic.KeyTextField;
	
	/**
	 * Route 2: mark field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].mark_2
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	mark_2: prismic.SelectField<"yes" | "depends" | "no">;
	
	/**
	 * Route 2: explanation field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].text_2
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	text_2: prismic.KeyTextField;
	
	/**
	 * Route 3: mark field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].mark_3
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	mark_3: prismic.SelectField<"yes" | "depends" | "no">;
	
	/**
	 * Route 3: explanation field in *Funding Matrix → Detailed comparison → Primary → Comparison rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[].text_3
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	text_3: prismic.KeyTextField;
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
 * Primary content in *Funding Matrix → Detailed comparison → Primary*
 */
export interface FundingMatrixSliceDetailedPrimary {
	/**
	 * Eyebrow field in *Funding Matrix → Detailed comparison → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Funding Matrix → Detailed comparison → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Copy field in *Funding Matrix → Detailed comparison → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Routes (columns, exactly three) field in *Funding Matrix → Detailed comparison → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.routes[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	routes: prismic.GroupField<Simplify<FundingMatrixSliceDetailedPrimaryRoutesItem>>;
	
	/**
	 * Comparison rows field in *Funding Matrix → Detailed comparison → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.rows[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	rows: prismic.GroupField<Simplify<FundingMatrixSliceDetailedPrimaryRowsItem>>;
	
	/**
	 * Footnote (keep: terms vary, no guarantee) field in *Funding Matrix → Detailed comparison → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: funding_matrix.detailed.primary.footnote
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footnote: prismic.KeyTextField;
}

/**
 * Detailed comparison variation for Funding Matrix Slice
 *
 * - **API ID**: `detailed`
 * - **Description**: Detailed comparison
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FundingMatrixSliceDetailed = prismic.SharedSliceVariation<"detailed", Simplify<FundingMatrixSliceDetailedPrimary>, never>;

/**
 * Slice variation for *Funding Matrix*
 */
type FundingMatrixSliceVariation = FundingMatrixSliceDefault | FundingMatrixSliceDetailed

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
 * Primary content in *Hero → Text only → Primary*
 */
export interface HeroSliceTextOnlyPrimary {
	/**
	 * Eyebrow field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Supporting copy field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	body: prismic.KeyTextField;
	
	/**
	 * Qualifier (small print under the buttons) field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.qualifier
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	qualifier: prismic.KeyTextField;
	
	/**
	 * Badge (e.g. Policy checked: 22 November 2026) field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.badge
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	badge: prismic.KeyTextField;
	
	/**
	 * Primary button field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.primary_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary button field in *Hero → Text only → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.textOnly.primary.secondary_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Text only variation for Hero Slice
 *
 * - **API ID**: `textOnly`
 * - **Description**: Text only
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceTextOnly = prismic.SharedSliceVariation<"textOnly", Simplify<HeroSliceTextOnlyPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSlicePartnerDiagram | HeroSliceTextOnly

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
 * Primary content in *Rich Text → Default → Primary*
 */
export interface RichTextSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Rich Text → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: rich_text.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading (optional) field in *Rich Text → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: rich_text.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Body field in *Rich Text → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: rich_text.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Status note (e.g. Draft pending legal review) field in *Rich Text → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: rich_text.default.primary.note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
}

/**
 * Default variation for Rich Text Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type RichTextSliceDefault = prismic.SharedSliceVariation<"default", Simplify<RichTextSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Rich Text*
 */
type RichTextSliceVariation = RichTextSliceDefault

/**
 * Rich Text Shared Slice
 *
 * - **API ID**: `rich_text`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type RichTextSlice = prismic.SharedSlice<"rich_text", RichTextSliceVariation>;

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
			ArticleDocument,
			ArticleDocumentData,
			ArticleDocumentDataSlicesSlice,
			ArticleDocumentDataSourcesItem,
			CategoryDocument,
			CategoryDocumentData,
			CategoryDocumentDataSlicesSlice,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PartnerHomepageDocument,
			PartnerHomepageDocumentData,
			PartnerHomepageDocumentDataSlicesSlice,
			PartnerPageDocument,
			PartnerPageDocumentData,
			PartnerPageDocumentDataSlicesSlice,
			AllDocumentTypes,
			ArticleListSlice,
			ArticleListSliceDefaultPrimary,
			ArticleListSliceVariation,
			ArticleListSliceDefault,
			ContactFormSlice,
			ContactFormSliceDefaultPrimary,
			ContactFormSlicePartnerPrimary,
			ContactFormSliceAlertsPrimary,
			ContactFormSliceVariation,
			ContactFormSliceDefault,
			ContactFormSlicePartner,
			ContactFormSliceAlerts,
			CtaBandSlice,
			CtaBandSliceDefaultPrimary,
			CtaBandSliceVariation,
			CtaBandSliceDefault,
			EnergyFlowSlice,
			EnergyFlowSliceDefaultPrimary,
			EnergyFlowSliceVariation,
			EnergyFlowSliceDefault,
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
			FundingMatrixSliceDetailedPrimaryRoutesItem,
			FundingMatrixSliceDetailedPrimaryRowsItem,
			FundingMatrixSliceDetailedPrimary,
			FundingMatrixSliceVariation,
			FundingMatrixSliceDefault,
			FundingMatrixSliceDetailed,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSlicePartnerDiagramPrimaryPartnersItem,
			HeroSlicePartnerDiagramPrimary,
			HeroSliceTextOnlyPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSlicePartnerDiagram,
			HeroSliceTextOnly,
			IntroSplitSlice,
			IntroSplitSliceDefaultPrimary,
			IntroSplitSliceVariation,
			IntroSplitSliceDefault,
			ProcessStepsSlice,
			ProcessStepsSliceDefaultPrimaryStepsItem,
			ProcessStepsSliceDefaultPrimary,
			ProcessStepsSliceVariation,
			ProcessStepsSliceDefault,
			RichTextSlice,
			RichTextSliceDefaultPrimary,
			RichTextSliceVariation,
			RichTextSliceDefault,
			TrustPortfolioSlice,
			TrustPortfolioSliceDefaultPrimaryPointsItem,
			TrustPortfolioSliceDefaultPrimarySitesItem,
			TrustPortfolioSliceDefaultPrimary,
			TrustPortfolioSliceVariation,
			TrustPortfolioSliceDefault
		}
	}
}