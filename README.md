# Personal website

Everything you would normally change is in `src/content`.

| To change | Edit |
|---|---|
| Opening statement, bio, links, software | `src/content/home.md` |
| A research project | a file in `src/content/projects` |
| An article | a file in `src/content/writing` |
| A draft article | a file in `src/content/drafts` |
| Colors, type and spacing | `src/styles/site.css` |

## See the site while you work

```bash
npm run dev
```

Open http://localhost:4321. The page updates when you save a file.

## Add a project

Create a file such as `src/content/projects/my-project.md`:

```markdown
---
title: A short descriptive title
order: 4
url: https://github.com/zzg021/my-project
note: Collaborators, data, or status. This appears in the margin.
---

One paragraph about the project.
```

`order` sets the position on the homepage. `url` and `note` are optional. To link to one of your articles instead, write `article:` and its file name without `.md`.

A small graphic inside the text is an image file in `public/sparks`, 84 by 22 pixels:

```html
<img class="spark" src="/sparks/my-project.svg" alt="what it shows">
```

## Add an article

Create a file such as `src/content/drafts/my-article.md`, and move it to `src/content/writing` when it is ready for anyone to read. Its address will be `/writing/my-article/`.

```markdown
---
title: The title
summary: One sentence, shown under the title.
date: 2027-01-15
status: Manuscript in preparation
---

Text, with math such as $\rho$ in the line, or on its own:

$$
\rho = \frac{\tau^2}{\tau^2 + \sigma^2}
$$

<aside class="note">

A note in the margin, beside the paragraph above it.

</aside>

<figure>
<img src="/figures/my-figure.svg" alt="what the figure shows">
<figcaption><b>The main point.</b> The details.</figcaption>
</figure>
```

Save figures in `public/figures`. SVG files from R, for example with `ggsave("my-figure.svg")`, stay sharp at any size.

Files in `src/content/drafts` stay on your computer: they appear with `npm run dev`, but not in the finished site, and git does not upload them, so GitHub holds no backup of them either. Images in `public` are always included, so add a draft's figures there only once they can be seen by anyone. If no project links to an article, the homepage lists it under "Writing".

## Publish a change

The site is at https://zzg021.github.io. Commit your changes and push them to GitHub:

```bash
git add -A
git commit -m "Describe the change"
git push
```

GitHub then builds the site and updates it within a few minutes, following `.github/workflows/deploy.yml`. If the build fails, the previous version stays online and the Actions tab of the repository shows the error. Everything committed here, including past versions, can be read by anyone.

To check the finished site on your computer first, run `npm run build` and then `npm run preview`. On a new computer, run `npm install` once first.
