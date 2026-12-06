# Resume and positioning audit (direct)

## Strong
- **The SSO migration story.** Replacing legacy password logins with Microsoft SSO for a central bank's app, then flying on-site to take it to production, is rare for 1.5 years of experience. It is the centrepiece of the site.
- **Hackathon win with a team lead role.** Concrete (1st of 6, team of 5) and shows ownership.
- **9.2 CGPA** and a coherent diploma → B.Tech path.

## Weak
- **No numbers anywhere.** No users migrated, endpoints built, services monitored, time saved. Even rough, honest figures ("~N users", "N services") will help more than any wording change.
- **Employer is on-site only, with no business context.** "CODI" means nothing to most recruiters. The site now says "South African Reserve Bank" up front. Check that your employer allows naming the client publicly.
- **The AI-tools bullet is the weakest.** "Improving development velocity" is unquantified, and listing Copilot/ChatGPT/Claude as a skill is common. I kept it short and moved the tools into Skills. Consider dropping it from the resume.
- **Intern bullets describe configuration, not outcome.** Add what the monitoring caught or enabled.
- **Resume versions disagree.** The PDF and your newer doc differ (the doc adds TypeScript, SQL, CI/CD and a Knowledge Portal; the PDF has RBAC). Recruiters may see either. Pick one version and make the PDF in `assets/` match it. Neither mentions Azure AD.
- **MySQL certificate score (68.06%)** advertises a mediocre number. Drop the percentage.
- **Positions of responsibility** (GDSC, internship coordinator) are student-era filler now that you work full-time. Keep them short, below the fold.

## Things that could hurt you
1. **GraphoAI.** It is not on your resume, and handwriting-based personality analysis (graphology) is widely regarded as pseudoscience. To an engineering manager it can read as poor judgement unless you frame it as an ML/OCR engineering exercise and say plainly what it does and does not claim. I kept a placeholder card because you asked, but my advice is to drop it unless it has a real repo and a clear technical story.
2. **Three of four projects are college-stage CRUD apps** (Spring Boot + Angular + MySQL). The strongest evidence you have is professional (SSO, RBAC, production rollout). Lead with that, which the site does.
3. **Two roles at the same company** looks fine, but make sure the promotion from intern to full-time is clear. The timeline does this.

## What to add
- One measurable outcome per role.
- A short architecture write-up of the SSO migration (without client-confidential details): flow, RBAC model, rollback plan. This is the best possible portfolio piece for your target roles.
- Tests/CI on your GitHub projects (JUnit is on your skills list; show it).

## Later improvements
- **Case study page:** "Migrating a banking app from passwords to Microsoft SSO", with a diagram.
- **Blog:** 2–3 short posts (Spring Security + OIDC pitfalls, Actuator monitoring setup).
- **GitHub polish:** README for each repo with screenshots, architecture diagram, run instructions and a live demo or GIF. Pin your four best repos.
- **Pre-render** the page with a tiny Node script for crawlers that don't run JS.
- **Custom domain** (e.g. chirag.dev) for a more senior impression than `*.vercel.app`.
