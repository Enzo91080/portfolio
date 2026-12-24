import { notFound } from "next/navigation";

/** Any unknown path under a locale falls through to the localized 404. */
export default function CatchAllPage() {
  notFound();
}
