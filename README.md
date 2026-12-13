# hmartsandcrafts website

A static, bilingual (English/Telugu) website for the online fabric-art classes. It uses plain HTML, CSS and JavaScript; no build step is required.

## Preview locally

Open `index.html` in a browser, or serve the repository root:

```sh
python3 -m http.server 4173
```

The live site is published with GitHub Pages from `main` at the repository root.

## Lohaa Creations

The `lohaa-creations.html` page presents custom fabric painting and includes an enquiry form. Because this site is static, the form prepares a message in the visitor's email app; the visitor must review and send it. Reference images can be attached to the email draft before sending.

## Custom domain

The repository's `CNAME` file is configured for `www.hmartsandcrafts.com`. Configure DNS with:

| Type | Host / name | Data / target |
| --- | --- | --- |
| CNAME | `www` | `weirdbrain.github.io` |

The apex (`@`) may use GitHub's A records if redirecting to `www` is desired:

| Type | Host / name | Data / target |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
