# Code Block demo backend

The Plone backend of the development and demo environment of [plone-code-block](https://github.com/plonegovbr/plone-code-block).
The Code Block, Mermaid Diagram and Gist blocks need no add-on in the backend: this folder only holds the `demo` project, which creates two Plone sites with example content.

- `volto`, for the Volto app in `../volto`, with the blocks stored in `blocks` and `blocks_layout`.
- `aurora`, for the Plone Aurora app in `../aurora`, with the blocks stored in the `main` region of `blocks`, as Plone Aurora's editor saves them.

## Installation 🔧

From the root of the repository, install the backend and create both sites:

```shell
make backend-install
```

## Start the backend 🔥

```shell
make backend-start
```

The backend listens on http://localhost:8080, with the sites at `/volto` and `/aurora` (user `admin`, password `admin`).

## Recreate the sites ♻️

To start over with the example content, remove the sites and create them again:

```shell
DELETE_EXISTING=1 make backend-create-site
```

## Update the example content ✏️

The example content lives in `src/demo/setuphandlers/volto` and `src/demo/setuphandlers/aurora`, exported with `plone.exportimport`.
After you change the content of a site, export both sites again:

```shell
make backend-update-example-content
```
