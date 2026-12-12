# Contributing to the Offline IPC Training & Knowledge Toolkit

The toolkit supports IPC education and quality-improvement training. We welcome reports about content, translation, accessibility and offline device behavior.

## Choose a contribution

| Contribution | What to include |
|---|---|
| Software or device bug | Toolkit version, OS, browser and version, how the extracted HTML was opened, and the expected and observed behavior. |
| Training content correction | Module, job-aid, question or evidence ID, a proposed correction, setting or jurisdiction, and an official source with its edition, date and section. |
| Language or accessibility correction | Interface language, affected control or page, proposed wording or behavior, and assistive technology if relevant. |

Use fictional data and remove names, staff IDs, patient details, identifiable facility records, credentials and passphrases from reports and screenshots. Follow the [security policy](SECURITY.md) for potential vulnerabilities and urgent safety concerns. Follow the [code of conduct](CODE_OF_CONDUCT.md) when participating.

## Submit a change

1. Open an issue for a substantive change and describe the affected workflow. Small corrections can go straight to a pull request.
2. Edit the modular source, standalone printable sheet or documentation where the change belongs. For changes affecting the generated app or embedded materials, rebuild and include the matching generated output.
3. Run the checks relevant to your change and record results in the PR. If a browser or physical device was unavailable, record that as untested.
4. For changes that affect clinical interpretation, specify scope, limitations and the authoritative source. Obtain the appropriate human clinical review before the change is represented as reviewed. For translated clinical wording, seek a fluent clinical reviewer and distinguish interface translation from training content. See [validation status](docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md) and the [translation guide](docs/TRANSLATING.md).

```bash
python3 tools/build_toolkit.py
python3 tools/build_toolkit.py --check
python3 tools/ipc_train_tool.py verify-catalog
node tests/test_core.js
python3 -m unittest discover -s tests -p 'test_ipc_train_tool.py'
python3 -m unittest discover -s tests -p 'test_browser_e2e.py'
```

The last command requires Firefox. For storage, print or offline behavior changes, also record the exact browser, launch route and workflow you tested.

## Permissions for contributions

The [code license](LICENSE) and [content license](LICENSE-CONTENT.md) apply to their respective parts of the project. Submit material you have permission to contribute under the applicable terms. Cite third-party guidance and verify reuse rights before including excerpts, tables or images.
