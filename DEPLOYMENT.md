# Personal site deployment

The current site source is in `al-folio/`. GitHub Pages serves the prebuilt
`docs/` directory from `master`; `docs/.nojekyll` disables rebuilding on GitHub.
The previous site source remains at the repository root for rollback.

From the repository root, with Ruby 3.3 and Bundler:

```sh
BUNDLE_GEMFILE=al-folio/Gemfile bundle install
BUNDLE_GEMFILE=al-folio/Gemfile bundle exec jekyll build --source al-folio --destination docs --strict_front_matter
```

Commit the updated source and generated files together. To switch back to the
previous version, set the Pages publishing directory back to `/` on `master`.
