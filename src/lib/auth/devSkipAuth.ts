/** ponytail: local UI bypass — never ship with NEXT_PUBLIC_DEV_SKIP_AUTH=true */
export function isDevAuthSkipped(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_DEV_SKIP_AUTH === "true"
  );
}
