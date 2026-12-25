# Bits and Atoms

[Visit my portfolio](https://tasneem-mazhar.github.io/) · [View my CV (PDF)](https://tasneem-mazhar.github.io/files/Tasneem_Mazhar_CV.pdf) · [Publications](https://tasneem-mazhar.github.io/#publications)

I’m Tasneem Mazhar, a lecturer at BRAC University and an MSc student in Applied Mathematics and Computational Sciences at North South University. My research began with a question about phase-change memory. How does the shape of a tiny amorphous region change the resistance of an entire cell?

That question led me to computational materials physics. [My portfolio](https://tasneem-mazhar.github.io/#research) follows that path from GST-225 memory cells to my work on magnetism in calcium-doped WO₃. It also includes hydrogen relaxation plots for TiFe and HfFe and simulations of ferroelectric transistors.

## Editing the site

| What to update | Where to edit |
| --- | --- |
| Homepage text, navigation, and figures | [\_layouts/bits-and-atoms.html](_layouts/bits-and-atoms.html) |
| Typography, colours, and responsive layout | [portfolio.css](assets/bits-and-atoms/portfolio.css) |
| Crystal model, memory cell controls, and plot viewer | [portfolio.js](assets/bits-and-atoms/portfolio.js) |
| Research plots | [assets/bits-and-atoms/](assets/bits-and-atoms/) |
| Portrait, poster, and certificate | [images/](images/) |
| CV | Replace [Tasneem_Mazhar_CV.pdf](files/Tasneem_Mazhar_CV.pdf) with the same filename to preserve existing links. |
| Project descriptions, course notes, and redirects | [\_pages/](_pages/) |

Jekyll serves [about.md](_pages/about.md) at the root URL using the Bits and Atoms layout. The supporting pages share [page.html](_layouts/page.html). Keep their permalinks stable so older links continue to work.

## Preview locally

With Ruby and Bundler installed, run these commands from the repository root.

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/). Check the research controls and both CV links before publishing.

## Publishing

GitHub Pages builds the site from the root of `master`. Check the [deployment status](https://github.com/tasneem-mazhar/tasneem-mazhar.github.io/actions) after pushing changes.

This site started with [Academic Pages](https://github.com/academicpages/academicpages.github.io). The original [MIT license](LICENSE) is included.
