export interface ToolLinkItem {
	label: string;
	url: string;
}

export const imageToolLinks: ToolLinkItem[] = [
	{ label: "JPG to PNG", url: "/image-tools/jpg-to-png" },
	{ label: "JPG to WEBP", url: "/image-tools/jpg-to-webp" },
	{ label: "PNG to JPG", url: "/image-tools/png-to-jpg" },
	{ label: "PNG to WEBP", url: "/image-tools/png-to-webp" },
	{ label: "WEBP to PNG", url: "/image-tools/webp-to-png" },
	{ label: "WEBP to JPG", url: "/image-tools/webp-to-jpg" },
	{ label: "Reduce Size", url: "/image-tools/reduce-size" },
];

export const textToolLinks: ToolLinkItem[] = [
	{ label: "Counter", url: "/text-tools/counter" },
	{ label: "Case Converter", url: "/text-tools/converter" },
];

export const developerToolLinks: ToolLinkItem[] = [
	{ label: "JSON Formatter", url: "/developer-tools/json-formatter" },
	{ label: "URL Encode Decode", url: "/developer-tools/url-encode-decode" },
	{ label: "JWT Decoder", url: "/developer-tools/jwt-decoder" },
];

export const pdfToolLinks: ToolLinkItem[] = [{ label: "PDF Viewer", url: "/pdf-tools/viewer" }];
