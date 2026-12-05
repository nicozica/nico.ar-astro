import sanitizeHtml from 'sanitize-html';

// WordPress article policy. Keep this aligned with the markup styled by article.css.
export function sanitizeContent(html) {
  return sanitizeHtml(html, {
    allowedTags: ['p', 'h1', 'h2', 'h3', 'h4', 'a', 'img', 'ul', 'ol', 'li', 'pre', 'code', 'blockquote', 'hr', 'strong', 'em', 'br', 'figure', 'figcaption', 'div', 'iframe'],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'loading', 'decoding', 'width', 'height', 'class', 'data-caption', 'title'],
      figure: ['class'],
      figcaption: ['class', 'role'],
      div: ['class'],
      iframe: ['src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen', 'loading', 'title', 'referrerpolicy']
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedClasses: {
      figure: ['wp-block-image', 'wp-caption', 'media-figure', 'wp-block-embed', 'is-type-video', 'is-provider-youtube', 'wp-block-embed-youtube', 'wp-embed-aspect-16-9', 'wp-has-aspect-ratio'],
      figcaption: ['wp-element-caption', 'media-caption', 'figure-caption', 'mb-2'],
      div: ['wp-caption-text', 'media-box', 'wp-block-embed__wrapper'],
      img: ['img-fluid', 'd-block', 'my-1']
    },
    transformTags: {
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          loading: 'lazy',
          decoding: 'async',
          class: 'img-fluid d-block my-1'
        }
      })
    }
  });
}
