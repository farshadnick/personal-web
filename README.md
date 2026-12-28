# Farshadnick

Personal portfolio built with Next.js, TypeScript and React. The site includes a career timeline, event albums, mentoring, bilingual LinkedIn recommendations and business transformation and an email contact form.

## Docker Compose

Run `docker compose up -d --build` from the repository root. Open [the website](http://localhost:8040/). The build uses Node.js 22 to generate the static site. The runtime serves those files with unprivileged Nginx on container port 8080, mapped to host port 8040.

Check readiness with `docker compose ps`. Use `docker compose logs website` for logs and `docker compose down` to stop it. To change the host port, edit the first number under ports in compose.yaml.

## GitHub Pages

Run `npm ci` and `npm run build:pages` to regenerate the docs directory for the project URL at /personal-web/. Publish the docs directory from main through GitHub Pages. Use `npm run build` for a fresh root deployment.

## Local development

Use Node.js 22 with npm. Run `npm ci`, then `npm run dev`. Use `npm run lint` to check TypeScript and `npm run build` for the static export. Serve the contents of `out/` from the web root, including the `_next` directory. The optional `npm start` preview uses Python 3 on port 3000.

Run `node offline.cjs` to rebuild Farshad.html for offline viewing in a browser with JavaScript. External links still need a connection. For optional QA, set PLAYWRIGHT_PATH to the installed playwright-core package and CHROME_PATH to a local Chrome executable. Run `node check.cjs http://127.0.0.1:3000/` on the preview.

## Editing the site

Edit `components/site/Portfolio.tsx` for the hero, leadership roles, events, LinkedIn recommendations, photos, links and WhatsApp destination. Layout, motion and reduced-motion styles live in `app/globals.css`. The transparent portrait is in `public/images/farshad.png`. The four typefaces are self-hosted with their license files. The Docker contact form uses a private email service. Static exports use an email draft link.

## Editorial sources

- [CTO announcement](https://www.linkedin.com/posts/farshadnickfetrat_devopsiran-aradarpanet-activity-7486704479916982272-9Y5V) and [service management hiring post](https://www.linkedin.com/posts/farshadnickfetrat_pmo-hiring-servicemanager-activity-7489279644266049536-wyMj) by Farshad Nick. The title is based on the announcement. No exact start date is inferred.
- ADLAS, Alibaba Travels, ZarinPal and WorldSkills are documented in the owner’s original site, especially Experience.tsx and Awards.tsx. The Alibaba numbers describe collaboration across projects. Direct report counts are unspecified.
- [PackOps introduction](https://www.youtube.com/watch?v=ntftRdSKFo4) identifies Farshad as founder. The timeline marks that role as ongoing. The DevOps Iran date refers to the announcement month, and the ADLAS date is the start month in the original CV.
- The Alibaba group portrait is from [Farshad’s Alibaba farewell](https://www.linkedin.com/posts/farshadnickfetrat_alibaba-farshadnick-devops-activity-7259516913200906240-OhAm).
- The site presents bilingual summaries of all nine received [LinkedIn recommendations](https://www.linkedin.com/in/farshadnickfetrat/details/recommendations/?detailScreenTabIndex=0), with portraits and profile links from the same page. Leadership roles appear first, followed by explicitly senior specialists, then other professionals. Original source order is preserved within each level. Amir Mohammad Moradi’s SRE Team Lead and Iman Abrehdari’s SRE Tech Lead titles are documented in the [PackOps instructor listing](https://packops.ir/product/packterm-term-1/). Other titles follow the recommendation page. The summaries are labeled and link to the originals.


## Event media

The 12 albums include 39 documentary photographs and one official webinar poster. Files live under public/images/events/. All are locally served. Monochrome presentation is CSS-based, and the color option shows the file as supplied, including any originals already in black and white. Some dates describe the publication month or season where a more precise event date was unavailable.

- [Linux Fest](https://packops.ir/events/linux-fest-2026/) · 6 files · linuxfest
- [PackOps Talk 2](https://packops.ir/packops-talk-2-photo-report/) · 6 files · talk-2
- [DevOps in the AI era](https://packops.ir/events/devops-ai-webinar/) · 1 files · webinar
- [PackOps Talk 1](https://packops.ir/events/پکاپس-تاک-شماره-۱-دورهمی-دواپسی-در-بام/) · 3 files · talk-1
- [Production Grade DevOps](https://packops.ir/events/سمینار-انتقال-تجربه-production-grade-devops/) · 3 files · production
- [Monitoring Stack](https://packops.ir/events/ایونت-دوره-monitoring-stack-2025/) · 3 files · monitoring
- [University of Guilan](https://packops.ir/events/سمینار-دانشگاه-دولتی-گیلان-دواپس/) · 3 files · guilan
- [Kubernetes & DevOps in Action](https://packops.ir/events/ایونت-kubernetes-و-devops-in-action/) · 2 files · action
- [Guilan ELECOMP](https://packops.ir/events/الکامپ-استان-گیلان/) · 2 files · elecomp
- [Mastering Kubernetes](https://www.linkedin.com/posts/farshadnickfetrat_kubernetes-cka-farshadnick-activity-7245763844613058560-C3NE) · 5 files · k8s
- [DevOps in Action](https://packops.ir/events/devops-in-action-mentoring/) · 1 files · mentoring
- [Alibaba Travels](https://www.linkedin.com/feed/update/urn:li:activity:7088425070938726400/) · 5 files · alibaba

## Mentoring and business evaluation

The mentoring link opens PackOps mentoring. Business transformation covers intelligence, process automation and team capacity. Docker serves a contact form through a private Node service. Gmail uses STARTTLS on port 587. Credentials are read from a Docker secret outside the repository, configured by CONTACT_CONFIG in an ignored .env file. Copy mail.env.example to a private location and fill SMTP_USER, SMTP_PASSWORD and CONTACT_TO there. Never commit that file. Static exports open a prepared email draft.

Contact requests are retained in a private Docker volume for 90 days. Failed email delivery is reported honestly and requests remain available through docker compose exec contact node inbox.mjs. No automatic resend is performed.
