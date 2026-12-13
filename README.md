# Raja Singh's portfolio

## Edit and preview in VS Code

1. In VS Code, choose **File → Open Folder** and select `D:\raj_portfoliyo`.
2. Edit the text and links in `index.html`. Edit the colors, typography, and layout in `styles.css`. The main colors are in the `:root` block at the top of the stylesheet.
3. Save with **Ctrl+S**. In File Explorer, double-click `index.html` to open it in your browser. Refresh the browser after saving further edits.

The site uses plain HTML, CSS, and JavaScript. Preview it without installing Node.js, a VS Code extension, or any dependencies. Review the email link before publishing. The View Resume button opens the included `resume.pdf`. Review its contact details before uploading it to a public repository. The résumé showed a LinkedIn name without a profile URL, so add your profile link in the contact section when you have the URL.

The header moon switches to dark mode. The sun switches back to light mode. The site starts with your system appearance and saves a manual choice in the browser.

## Replace the portrait or résumé later

- Save your new PNG as `raja-portrait.png` in the same folder as `index.html`. For a JPEG or a different filename, update the portrait's `src` in `index.html` to match. Use a similar vertical crop, or update the image's width and height attributes to its new dimensions.
- Save your updated résumé as `resume.pdf` in the same folder, then test the View Resume button.

## Publish on GitHub Pages

1. Sign in to GitHub and create a **public** repository named `raj_portfoliyo`. You can initialize it with a README.
2. On the repository's **Code** tab, choose **Add file → Upload files**. Upload `index.html`, `styles.css`, `theme.js`, `raja-portrait.png`, and `resume.pdf` directly into the repository root. Upload this `README.md` too if you want the editing guide in GitHub. Commit the files to `main`.
3. Open **Settings → Pages** in that repository.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select **main**, then **/(root)**, and click **Save**.
5. When deployment finishes, return to **Settings → Pages** and choose **Visit site**. For a repository named `raj_portfoliyo`, the address is typically `https://YOUR-USERNAME.github.io/raj_portfoliyo/`. Replace `YOUR-USERNAME` with your GitHub username.

## Publish later edits

Edit and preview the files in VS Code, then use **Add file → Upload files** to upload the changed files with the same names and commit to `main`. GitHub Pages rebuilds after the commit. Check **Actions** for the deployment status. If the page shows a 404, verify that `index.html` is directly in the repository root and that Pages is set to publish `main` from **/(root)**.

[GitHub Docs on configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
