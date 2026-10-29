<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Recipe content lives in src/data/*.ts and personal progress in localStorage (src/lib/store.ts) until Lovable Cloud is enabled; keeps v1 offline-friendly for the planned APK.
- User-written recipes (with photos) live in IndexedDB via src/lib/myRecipes.ts, separate from the built-in recipe data; photos are too big for localStorage.
