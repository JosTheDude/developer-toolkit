# Contributing to Developer Toolkit

First off, thanks for taking the time to contribute! ❤️

All types of contributions are encouraged and valued. See the [Table of Contents](#table-of-contents) for different ways to help and details about how this project handles them. Please make sure to read the relevant section before making your contribution. It will make it a lot easier for us maintainers and smooth out the experience for all involved. The community looks forward to your contributions. 🎉

> And if you like the project, but just don't have time to contribute, that's fine. There are other easy ways to support the project and show your appreciation, which we would also be very happy about:
> - Star the project
> - X (Tweet) about it
> - Refer this project in your project's README
> - Mention the project at local meetups and tell your friends/colleagues online or physically

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [I Have a Question](#i-have-a-question)
- [I Want To Contribute](#i-want-to-contribute)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Enhancements](#suggesting-enhancements)
- [Your First Code Contribution](#your-first-code-contribution)
- [Improving The Documentation](#improving-the-documentation)
- [Styleguides](#styleguides)
- [Commit Messages](#commit-messages)
- [Join The Project Team](#join-the-project-team)


## Code of Conduct

This project and everyone participating in it is governed by the
[Developer Toolkit Code of Conduct](https://github.com/JosTheDude/developer-toolkit/blob/main/CODE_OF_CONDUCT.md).
By participating, you are expected to uphold this code. Please report unacceptable behavior to conduct@jos.gg.


## I Have a Question

> If you want to ask a question, we assume that you have read the available [Documentation](https://github.com/JosTheDude/developer-toolkit/wiki).

Before you ask a question, it is best to search for existing [Issues](https://github.com/JosTheDude/developer-toolkit/issues) that might help you. In case you have found a suitable issue and still need clarification, you can write your question in this issue. It is also advisable to search the internet for answers first.

If you then still feel the need to ask a question and need clarification, we recommend the following:

- Open an [Issue](https://github.com/JosTheDude/developer-toolkit/issues/new).
- Provide as much context as you can about what you're running into.
- Provide project and platform versions (minecraft version, modpack version, etc.), depending on what seems relevant.

We will then take care of the issue as soon as possible.

## I Want To Contribute

> ### Legal Notice
> When contributing to this project, you must agree that you have authored or have verified the licenses for 100% of the content, that you have the necessary rights to the content and that the content you contribute may be provided under the project licence. The mod(s) you may include must have provided permission for modpack distribution via the Modrinth platform.

### Reporting Bugs

#### Before Submitting a Bug Report

A good bug report shouldn't leave others needing to chase you up for more information. Therefore, we ask you to investigate carefully, collect information and describe the issue in detail in your report. Please complete the following steps in advance to help us fix any potential bug as fast as possible.

- Make sure that you are using the latest version of the modpack.
- Determine if your bug is really a bug and not an error on your side e.g. using incompatible environment components/versions (Make sure that you have read the [documentation](https://github.com/JosTheDude/developer-toolkit/wiki). If you are looking for support, you might want to check [this section](#i-have-a-question)).
- To see if other users have experienced (and potentially already solved) the same issue you are having, check if there is not already a bug report existing for your bug or error in the [bug tracker](https://github.com/JosTheDude/developer-toolkit/issues?q=label%3Abug).
- Also make sure to search the internet (including Discord) to see if users outside of the GitHub community have discussed the issue.
- Collect information about the bug:
- Stack trace (Traceback) (if applicable)
- OS, Platform and Version (Windows, Linux, macOS, x86, ARM), (Minecraft Version), (Modpack Version)
- Added mods on top of the modpack on your end
- Game & Crash Logs uploaded to https://mclo.gs/
- Possibly your input and the output
- How can this issue be reproduced?
- Can you reliably reproduce the issue? And can you also reproduce it with older versions?

#### How Do I Submit a Good Bug Report?

> You must never report security related issues, vulnerabilities or bugs including sensitive information to the issue tracker, or elsewhere in public. Instead sensitive bugs must be sent by email to security@jos.gg.

We use GitHub issues to track bugs and errors. If you run into an issue with the project:

- Open an [Issue](https://github.com/JosTheDude/developer-toolkit/issues/new). (Since we can't be sure at this point whether it is a bug or not, we ask you not to talk about a bug yet and not to label the issue.)
- Explain the behavior you would expect and the actual behavior.
- Please provide as much context as possible and describe the *reproduction steps* that someone else can follow to recreate the issue on their own. This usually includes your code. For good bug reports you should isolate the problem and create a reduced test case.
- Provide the information you collected in the previous section.

Once it's filed:

- The project team will label the issue accordingly.
- A team member will try to reproduce the issue with your provided steps. If there are no reproduction steps or no obvious way to reproduce the issue, the team will ask you for those steps and mark the issue as `needs-repro`. Bugs with the `needs-repro` tag will not be addressed until they are reproduced.
- If the team is able to reproduce the issue, it will be marked `needs-fix`, as well as possibly other tags (such as `critical`), and the issue will be left to be [implemented by someone](#your-first-code-contribution).

### Suggesting Enhancements

This section guides you through submitting an enhancement suggestion for Developer Toolkit, **including completely new features and minor improvements to existing functionality**. Following these guidelines will help maintainers and the community to understand your suggestion and find related suggestions.

#### Before Submitting an Enhancement

- Make sure that you are using the latest version.
- Read the [documentation](https://github.com/JosTheDude/developer-toolkit/wiki) carefully and find out if the functionality is already covered, maybe by an individual configuration. If the documentation doesn't exist, feel free to add it!
- Perform a [search](https://github.com/JosTheDude/developer-toolkit/issues) to see if the enhancement has already been suggested. If it has, add a comment to the existing issue instead of opening a new one.
- Find out whether your idea fits with the scope and aims of the project. It's up to you to make a strong case to convince the project's developers of the merits of this feature. Keep in mind that we want features that will be useful to the majority of our users and not just a small subset. If you're just targeting a minority of users, consider writing an add-on/plugin library.

<!-- omit in toc -->
#### How Do I Submit a Good Enhancement Suggestion?

Enhancement suggestions are tracked as [GitHub issues](https://github.com/JosTheDude/developer-toolkit/issues).

- Use a **clear and descriptive title** for the issue to identify the suggestion.
- Provide relevant details for your enhancement, such as new mods, replacement mods, scripts, etc.
- **Describe the current behavior** and **explain which behavior you expected to see instead or new behavior added** and why. At this point you can also tell which alternatives do not work for you.
- **Explain why this enhancement would be useful** to most Developer Toolkit users.

### Your First Code Contribution
<!-- TODO
include Setup of env, IDE and typical getting started instructions?

-->
After changing a pack, run `packwiz refresh` inside its folder, then `bun test` from the repo root. The tests check that every pack's index and hashes match the committed files, that every mod's metadata is valid, and that `Scripts/exports.sh` exports the newest pack version. Files the index needs, such as resource pack zips, must be committed (`git add -f`, since `*.zip` is ignored).

### Improving The Documentation
Feel free to modify https://github.com/JosTheDude/developer-toolkit/wiki to improve documentation with project info, tutorials, and more! You must follow the Code of Conduct for all wiki contributions and if someone is disrupting the wiki, contact the lead maintainer below.

## Styleguides
### Commit Messages
Commit messages generally follow https://www.conventionalcommits.org/ as a source style. Commit messages such as "wkqhqwjl" will likely not be accepted in pull requests.

Example: `feat: adding sodium mod`
Example: `feat: modifying config to enable features`
Example: `chore: modifying wiki`
Example: `feat!: bumping version to 1.21.4` (the `!` indicates a breaking/full modpack version change)

## Join The Project Team
<!-- TODO -->
Contact the lead maintainer, `@josbot` on Discord or via email at `jos@jos.gg`

<!-- omit in toc -->
## Attribution
This guide is based on the [contributing.md](https://contributing.md/generator)!
