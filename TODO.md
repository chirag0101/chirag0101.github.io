# What is still missing (all optional)

The site now has **no `[TODO]` text on the page**. Everything on it comes from your resume (the Claude doc and the PDF). I did not invent anything to fill gaps. These facts would make it stronger if you can supply them; add them in `content.js`.

## Numbers (biggest upgrade)
- CODI: number of API endpoints built; number of users migrated to SSO.
- Services Health Admin: how many microservices were connected.
- Knowledge Portal: how many teams or people use it.
- Unit-testing bullet: the actual test coverage before/after (the resume says "improving test coverage" with no figure).

## Projects
- **ESOP Platform (hackathon):** tech stack, repo link, one architecture highlight. The card shows only what the resume says.
- **GraphoAI:** hidden. It is not on either resume version and I have no facts about it. If you want it back, fill in the commented block in `content.js` (see the warning in `AUDIT.md` first).
- **HeapScore:** the resume calls it "Exam Portal". Change the name in `content.js` if you prefer one.
- How the embedded Java compiler is sandboxed (timeouts, isolation) would make HeapScore much more convincing.

## Check these
- **RBAC:** the PDF resume mentions role-based access control in the database; the newer doc omits it. I kept it on the site. Remove it from the CODI bullet if it is not accurate.
- **Azure AD:** neither resume uses the term, so the site says "Microsoft SSO (OAuth/OIDC)".
- **Final URL:** replace `chirag0101-github-io.vercel.app` in `index.html`, `sitemap.xml`, `robots.txt`, `content.js` if you change domain.

## Privacy choice
Your phone number is on your resume PDF but not on the page, because public numbers attract spam.
