// ADDED: https://docs.copilotkit.ai/agno/generative-ui/json-render says "Copy catalog.ts and registry.tsx"
// but shows neither on the Agno page. A minimal catalog with the two types of the page's example agent
// output (MetricCard root, BarChart child), with defineCatalog and Zod 4 (the zod4 alias) as the page describes.
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod4";

const dataPoint = z.object({ label: z.string(), value: z.number() });

export const catalog = defineCatalog(schema, {
  components: {
    MetricCard: {
      props: z.object({ label: z.string(), value: z.string(), trend: z.string().nullable() }),
      description: "A labelled metric with an optional trend; children are charts",
    },
    BarChart: {
      props: z.object({ title: z.string(), description: z.string().nullable(), data: z.array(dataPoint) }),
      description: "A bar chart of labelled values",
    },
  },
  actions: {},
});
