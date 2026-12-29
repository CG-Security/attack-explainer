# Attack explainer site

A static website of saved security reports. It has no AI access and no API key, so visitors cannot cost you anything.

## Turn it on (once)
In this repository: **Settings > Pages > Build and deployment > Source: GitHub Actions**. Then **Actions > Publish site > Run workflow**.

## Add a report
1. On your private Attack explainer page, make the report and check it.
2. Press **Save for website**. You get a `.json` file.
3. Here, open the `reports` folder, choose **Add file > Upload files**, drop it in and commit to `main`.

The site rebuilds itself. To remove a report, delete its file from `reports`.

## License

[MIT](LICENSE). The icons are from Lucide and have [their own license](THIRD-PARTY-NOTICES.txt).
