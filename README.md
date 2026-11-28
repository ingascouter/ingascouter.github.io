# Ingå Scouter website / Ingå Scouters webbplats

The source for the [Ingå Scouter r.f. website](https://ingascouter.github.io).

Ingå Scouter is the only Swedish-speaking Scout group for all ages in Ingå. The site presents its age groups, local activities and premises, history, board, sustainability work, membership benefits, and practical information for children and adults who want to join.

The site is built with [Jekyll](https://jekyllrb.com/) and hosted with [GitHub Pages](https://pages.github.com/).

## English

### Contributing

Contributions are welcome. You can report a bug or suggest a feature with the issue templates under [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/).

For changes to the site:

1. Fork the repository and create a branch from `main`.
2. Install Ruby and [Bundler](https://bundler.io/).
3. Install dependencies and start the local server:

   ```sh
   bundle install
   bundle exec jekyll serve
   ```

4. Open `http://localhost:4000/` in a browser.
5. Edit or add Markdown (`.md`) pages, layouts, data, styles, scripts, or images as needed.
6. Test the production build before opening a pull request:

   ```sh
   bundle exec jekyll build
   ```

Keep changes focused, preserve the existing Swedish terminology and tone, and check that links, navigation, and pages work on both desktop and mobile. Do not add private information or copyrighted content without permission.

## Svenska

Det här är källkoden för [Ingå Scouters webbplats](https://ingascouter.github.io).

Ingå Scouter är den enda svenskspråkiga scoutkåren för alla åldrar i Ingå. Webbplatsen innehåller information om åldersgrupper, verksamhet, lokaler, historia, styrelse, hållbarhetsarbete, förmåner för medlemmar samt praktisk information för barn och vuxna som vill gå med.

Webbplatsen byggs med [Jekyll](https://jekyllrb.com/) och publiceras med [GitHub Pages](https://pages.github.com/).

### Bidra

Alla bidrag är välkomna. Rapportera ett fel eller föreslå en förbättring med frågeformulären under [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/).

Så här föreslår du ändringar i webbplatsen:

1. Skapa en fork av projektet och en gren utifrån `main`.
2. Installera Ruby och [Bundler](https://bundler.io/).
3. Installera beroenden och starta den lokala webbservern:

   ```sh
   bundle install
   bundle exec jekyll serve
   ```

4. Öppna `http://localhost:4000/` i webbläsaren.
5. Redigera eller skapa sidor i Markdown (`.md`) samt ändra layouts, data, formatmallar, skript eller bilder vid behov.
6. Kontrollera produktionsbygget innan du skickar en pull request:

   ```sh
   bundle exec jekyll build
   ```

Håll ändringarna begränsade, bevara befintlig svensk terminologi och ton och kontrollera att länkar, navigering och sidor fungerar på både dator och mobil. Lägg inte till personuppgifter eller upphovsrättsskyddat material utan tillstånd.

## License / Licens

This project is licensed under the GNU General Public License v3.0. See [LICENSE](LICENSE).

Projektet licensieras under GNU General Public License v3.0. Se [LICENSE](LICENSE).

Third-party open-source notices are available on the [license page](https://ingascouter.github.io/licenser/).
Tredjepartsmeddelanden för öppen källkod finns på [licenssidan](https://ingascouter.github.io/licenser/).
