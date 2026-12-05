import assert from 'node:assert/strict';
import { sanitizeContent } from '../src/lib/sanitize-content.js';

const editorial = sanitizeContent('<figure class="wp-block-image"><img src="https://images.example/photo.jpg" alt="Photo" width="800" height="600"><figcaption class="wp-element-caption">Caption</figcaption></figure><p><a href="mailto:editor@example.com">Contact</a></p>');
assert.match(editorial, /https:\/\/images\.example\/photo\.jpg/);
assert.match(editorial, /loading="lazy"/);
assert.match(editorial, /decoding="async"/);
assert.match(editorial, /wp-element-caption/);
assert.match(editorial, /mailto:editor@example\.com/);

const hostile = sanitizeContent('<p onclick="alert(1)">safe</p><script>alert(1)</script><a href="javascript:alert(1)">bad</a><img src="data:text/html,boom" onerror="alert(1)">');
assert.match(hostile, /safe/);
assert.doesNotMatch(hostile, /script|onclick|onerror|javascript:|data:text/i);
