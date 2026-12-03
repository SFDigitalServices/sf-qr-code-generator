# Visual foundations

For a new ET frontend, copy `../assets/et-theme.css` and import it before application styles.
Treat it as the source of truth for shared values and primitives. In established applications,
preserve working local conventions and converge only where relevant to the requested change.

## Identity

`../assets/` ships the official City and County of San Francisco seal and lockup as solid-fill
SVGs. Use them unchanged -- do not recolor, restyle, or rearrange them.

- `seal-white.svg` / `seal-black.svg` -- seal only. Use in the app header.
- `lockup-white.svg` / `lockup-black.svg` -- seal plus "City and County of San Francisco"
  wordmark. Use where the City name must stand on its own, such as a footer, or a sign-in page if the app has one.

Use `-white` on dark surfaces such as `--et-color-navy-900`, `-black` on light surfaces. Give
the image `alt="City and County of San Francisco"`, or `alt=""` when adjacent text already
names the City.

The app header is a fixed foundation; vary only the product name, lifecycle badge, and account
controls (when the app has sign-in):

```html
<header class="et-app-header">
  <div class="et-app-header__inner">
    <img class="et-app-header__mark" src="seal-white.svg" alt="City and County of San Francisco" />
    <span class="et-app-header__divider" aria-hidden="true"></span>
    <a class="et-app-header__name" href="/">Permit Review</a>
    <span class="et-badge et-badge--lifecycle">Beta</span>
    <span class="et-app-header__spacer"></span>
    <!-- account controls, only if the app has sign-in -->
  </div>
</header>
```

The header already provides the seal's required clear space. When placing the seal beside the
City name yourself instead of using the lockup, the text height matches the eagle-and-shield
art, the gap is one-fifth of the seal's width, and clear space on all sides is at least half
the seal's width.

## Color and type

Use the theme's semantic variables and classes rather than their literal values. Application
tokens may extend the theme but should reference its roles.

The theme sets body and heading fonts; use `--et-font-mono` for code and identifiers. It loads
the fonts from Google Fonts, an approved dependency. If an application's content-security,
privacy, or offline requirements disallow external font requests, self-host them with
`@font-face` and keep the theme's font variables. Confirm the rendered font is not a fallback.
