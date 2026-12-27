# m1k1o/neko

Neko is a self-hosted virtual browser that can be shared through a web client.

- Upstream: [m1k1o/neko](https://github.com/m1k1o/neko)
- Contribution fork: [johnjheejin/neko](https://github.com/johnjheejin/neko)
- Current PR status: [Contribution history](../../history/README.md)

[#774](https://github.com/m1k1o/neko/pull/774) keeps the private-mode banner and header controls visible at a 320 CSS pixel viewport without changing translations or private-mode behavior. The PR reports mocked Chromium checks with the English fallback and an injected Korean string, not a live server or physical device test. The separate 280px overflow and Korean word breaks were not addressed.
