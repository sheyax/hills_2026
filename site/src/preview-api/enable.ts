import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  if (process.env.PREVIEW !== "true") {
    return new Response("Preview is only enabled on the preview deployment.", {
      status: 404,
    });
  }
  const secret = url.searchParams.get("secret");
  const expected = process.env.SANITY_PREVIEW_SECRET;
  if (!secret || !expected || secret !== expected) {
    return new Response("Invalid preview secret.", { status: 401 });
  }
  const slug = url.searchParams.get("slug") ?? "/";
  const target = slug.startsWith("/") ? slug : `/${slug}`;
  cookies.set("hillsview_preview", secret, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    maxAge: 60 * 60,
  });
  return redirect(target, 307);
};
