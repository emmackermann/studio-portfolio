# Portfolio Studio

The Sanity Studio for the color grading portfolio. The website itself is in
[my-portfolio](https://github.com/emmackermann/my-portfolio).

## Editing the website

Sign in at **https://portfolio-0l8ma75p.sanity.studio**, change something and
click **Publish**.

| Section       | What it controls                                                   |
| ------------- | ------------------------------------------------------------------ |
| Projects      | Portfolio entries, their stills and the ungraded "before" frame    |
| Categories    | The filters on the portfolio page                                  |
| Home page     | Photo, headline and the text below the projects                    |
| About page    | Portrait, text and tools                                           |
| CV            | The CV on the About page                                           |
| Services page | Services, workflow steps and the closing title                     |
| Contact page  | The text next to the form                                          |
| Site settings | Name, contact details, social links and the intro on the home page |

Projects with a lower **Order** number come first. The first six also appear on
the home page.

Changes can take up to about 15 minutes to show on the website. If a page still
looks old after that, reload it once more.

## Development

Needs Node 22.21 or newer. Clone this repository next to `my-portfolio`, because
type generation reads the website's queries and writes to
`../my-portfolio/src/sanity/types.ts`.

```sh
npm install
npm run dev      # http://localhost:3333
npm run typegen  # after changing the schema or the website's queries
npm run deploy   # publish the Studio and its schema
```

Content types are in `schemaTypes/documents`, and the menu is in `structure.ts`.
Editing content never needs a deploy; changing content types does.
