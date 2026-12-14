# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=e5]
  - main [ref=e7]:
    - generic [ref=e8]:
      - heading "Checkboxes" [level=3] [ref=e9]
      - generic [ref=e10]:
        - checkbox [checked] [active] [ref=e11]
        - text: checkbox 1
        - checkbox [checked] [ref=e12]
        - text: checkbox 2
  - contentinfo [ref=e13]:
    - generic [ref=e15]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e16] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=e17] [cursor=pointer]:
        - /url: https://saucelabs.com/
```