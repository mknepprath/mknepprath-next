import allPosts from "@data/posts";
import { parseISO } from "date-fns";
import useKeyPress from "@lib/useKeyPress";
import { useRouter } from "next/router";

// Newest first, so index 0 is the latest post and the index grows going back.
const posts = [...allPosts].sort(
  (a, b) => Number(parseISO(b.date)) - Number(parseISO(a.date)),
);

/**
 * Arrow keys move between posts. It renders nothing on purpose: this used to
 * draw prev/next links under the article, and they were dropped in favour of
 * the keyboard alone, so the component is now only a key binding.
 */
export default function PostShortcuts() {
  const router = useRouter();
  const index = posts.findIndex(
    (post) => post.id === router.pathname.replace("/writing/", ""),
  );

  useKeyPress("ArrowLeft", () => {
    if (index > 0) router.push(`/writing/${posts[index - 1].id}`);
  });

  useKeyPress("ArrowRight", () => {
    if (index > -1 && index < posts.length - 1)
      router.push(`/writing/${posts[index + 1].id}`);
  });

  return null;
}
