# Source files

These files are the only permitted origin for a factual claim about a platform.
They are never rendered to the site. They exist so that any number on any page
can be traced back to where it came from.

See PROMPT.md section 16.

## Current status

Every platform record on this site currently carries `lastVerified: null`.

That is deliberate, not an oversight. It means no first party verification pass
has been recorded yet. The figures in the platform frontmatter were compiled
from each merchant's own public pricing and help pages, and the UI says so out
loud on every page that shows a number.

## What to do before launch

Each platform has a worksheet in this directory (`audible.md`,
`audiobooks-com.md`, and so on) listing every figure the site shows, its
current value, and the merchant pages to check it against.

For each platform:

1. Open the merchant's pricing page and its terms of service.
2. Fill in the worksheet with the figures you see, the URL you saw them on,
   and the date.
3. Update the matching file in `content/platforms/` to agree with it.
4. Set `lastVerified` to the date you checked.
5. Run `npm run verify:report` to confirm nothing is stale.

Until step 4 happens, the site tells readers the truth: that the number has not
been independently confirmed. That is the correct behaviour, and it is far safer
than publishing a stale price with a confident date beside it.
