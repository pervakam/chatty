import type { RouteParamValue } from "vue-router";

export function toRouteParam(value: RouteParamValue | RouteParamValue[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
