/** Admin sub-routes handle their own loading skeletons inside AdminPortalShell,
 *  so the route-level loading boundary intentionally renders nothing to avoid
 *  a full-page shimmer flash during sidebar navigation. */
export default function Loading() {
  return null;
}
