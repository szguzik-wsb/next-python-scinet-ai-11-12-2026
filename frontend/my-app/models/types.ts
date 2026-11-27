export type TextSegment =
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "emphasis"; readonly text: string }
  | { readonly kind: "code"; readonly text: string }
  | { readonly kind: "link"; readonly text: string; readonly href: string };

export type RichContent = readonly TextSegment[];

interface ImageModel {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface ActionModel {
  readonly label: string;
  readonly href: string;
  readonly variant: "primary" | "secondary";
  readonly external: boolean;
  readonly icon?: ImageModel;
}

export interface PageModel {
  readonly title?: string;
  readonly heading: RichContent;
  readonly paragraphs: readonly RichContent[];
  readonly details: readonly RichContent[];
  readonly actions: readonly ActionModel[];
}

export interface NavItemModel {
  readonly label: string;
  readonly href: string;
  readonly fullReload: boolean;
}

export interface SiteModel {
  readonly lang: string;
  readonly title: string;
  readonly description: string;
  readonly logo: ImageModel;
  readonly navigation: readonly NavItemModel[];
}

export interface PageViewModel {
  readonly page: PageModel;
  readonly logo: ImageModel;
}
