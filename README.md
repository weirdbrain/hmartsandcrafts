<<<<<<< HEAD
# hmartsandcrafts website

A static, bilingual (English/Telugu) website for the three online fabric-art classes. It uses plain HTML, CSS and JavaScript; no build step or package install is required.

## Preview locally

Open `index.html` in a browser, or serve this folder with any static-file server. The website can also be published directly from the repository root with GitHub Pages.

## Publish with GitHub Pages

1. On GitHub, create a **public** repository under the `weirdbrain` account called `hmartsandcrafts`. Leave the options to add a README, `.gitignore`, or license unchecked so the repository starts empty.
2. In VS Code, open this `hmartsandcrafts-site` folder as your workspace and open its integrated terminal. Run:

   ```sh
   git init -b main
   git add .
   git commit -m "Build hmartsandcrafts class website"
   git remote add origin https://github.com/weirdbrain/hmartsandcrafts.git
   git push -u origin main
   ```

   If VS Code has already initialized Git in this folder, skip `git init -b main`. The push may open GitHub sign-in/authorization in your browser.
3. In the repository, open **Settings → Pages** and select **Deploy from a branch**, `main`, and `/(root)`, then save.
4. Wait for the Pages deployment to finish. The temporary project URL will be `https://weirdbrain.github.io/hmartsandcrafts/`.
5. In **Settings → Pages → Custom domain**, enter `hmartsandcrafts.com` and save. GitHub Pages will add a `CNAME` file to the publishing source.
6. In Squarespace, open **Domains → hmartsandcrafts.com → DNS**, then add the records below. If existing website records conflict for `@` or `www`, replace only those conflicting website records. Keep any MX, TXT, or other records used by email or other services.

| Type | Host / name | Data / target |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `weirdbrain.github.io` |

7. Allow time for DNS changes to propagate (often several hours; it can take up to 24 hours). Once GitHub Pages recognizes the domain, enable **Enforce HTTPS** in **Settings → Pages**.

GitHub recommends verifying ownership of the custom domain in account settings before connecting DNS. Do not share GitHub or Squarespace passwords. If your email service uses this domain, do not delete its MX or email-related TXT records.

Official guides: [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [editing Squarespace DNS records](https://support.squarespace.com/hc/en-us/articles/360002101888-Edit-your-domain-s-DNS-records).

## Before announcing the classes

- Confirm the Tanjore batch's exact 14–15 session dates with students; the page currently says the calendar will be shared after enrolment.
- Share the Google Meet joining details before the first class, then share each recording through Google Drive with the enrolled students' Google accounts.
- Send each student the Drive link and grant access to the Google account they used to enrol.
- The class fees exclude materials. Provide each student with the materials list after enrolment.
- The supplied logo is used in the header and footer (`assets/hm-arts-crafts-logo.jpg`).
=======
# hmartsandcrafts
HMArtsandCrafts Website
>>>>>>> 8d7ef5058a715ed9eff66c5dce3150a8ae696720
