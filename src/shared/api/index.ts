export {
  rqClient,
  fetchClient,
  publicFetchClient,
  publicRqClient,
} from "./instance";
export { queryClient } from "./query-client";

export type { paths as ApiPaths } from "./schema/generated";
import type { components } from "./schema/generated";
export type ApiSchemas = components["schemas"];

export { enableMocking } from "./mocks/enableMocking";
