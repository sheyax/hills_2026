import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ cookies, redirect }) => {
  cookies.delete("hillsview_preview", { path: "/" });
  return redirect("/", 307);
};
