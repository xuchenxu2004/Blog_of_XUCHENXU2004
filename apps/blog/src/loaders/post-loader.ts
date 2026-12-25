import { readFile } from "node:fs/promises";
import { glob } from "astro/loaders";
import { extractFrontmatter } from "astro/markdown";

import { isDateOnlyFrontmatterField } from "../utils/frontmatter-date";

type GlobOptions = Parameters<typeof glob>[0];

interface ParseDataOptions<TData extends Record<string, unknown>> {
	id: string;
	data: TData;
	filePath?: string;
}

export function postGlob(options: GlobOptions): ReturnType<typeof glob> {
	const loader = glob(options);

	return {
		...loader,
		name: "mizuki-post-glob-loader",
		async load(context) {
			await loader.load({
				...context,
				parseData: async <TData extends Record<string, unknown>>(
					props: ParseDataOptions<TData>,
				): Promise<TData> => {
					if (!props.filePath) {
						throw new Error(`Post ${props.id} is missing its source file path`);
					}

					const source = await readFile(props.filePath, "utf8");
					const rawFrontmatter = extractFrontmatter(source) ?? "";
					const dateField = props.data.date !== undefined ? "date" : "published";
					const data = {
						...props.data,
						published: props.data.date ?? props.data.published,
						draft: props.data.draft !== false ||
							(props.data.publication !== undefined && props.data.publication !== "published"),
						sourceLink: props.data.url ?? props.data.sourceLink,
						_publishedDateOnly: isDateOnlyFrontmatterField(
							rawFrontmatter,
							dateField,
						),
						_updatedDateOnly: isDateOnlyFrontmatterField(
							rawFrontmatter,
							"updated",
						),
					};

					return (await context.parseData({
						...props,
						data,
					})) as TData;
				},
			});
		},
	};
}
