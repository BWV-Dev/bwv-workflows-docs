import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docsSidebar: [
    "index",
    {
      type: "category",
      label: "Overview",
      collapsed: false,
      items: ["overview/what-is", "overview/how-run-works"],
    },
    {
      type: "category",
      label: "Getting started",
      collapsed: false,
      items: [
        "getting-started/onboard-repository",
        "getting-started/first-workflow",
        "getting-started/recommended-project-setup",
        "getting-started/editor-autocomplete",
      ],
    },
    {
      type: "category",
      label: "Guides — Configuring",
      collapsed: true,
      items: [
        "configuring/triggers",
        "configuring/steps",
        "configuring/recipes-and-toolkits",
        {
          type: "category",
          label: "Recipe catalog",
          link: { type: "doc", id: "recipes/index" },
          items: [
            "recipes/translation-grouped",
            "recipes/translation-backfill",
            "recipes/translation-v2-grouped",
            "recipes/translation-v2-backfill",
            "recipes/translation-v2-migration",
            "recipes/translation-sync-cache-completeness",
            "recipes/testcase-batch",
            "recipes/common-command-fanout",
            "recipes/security-review",
            "recipes/code-review",
          ],
        },
        "configuring/translating-after-merge",
        "configuring/many-pull-requests",
        "configuring/passing-data",
        "configuring/second-repository",
      ],
    },
    {
      type: "category",
      label: "Guides — Working on a pull request",
      collapsed: false,
      link: { type: "doc", id: "pull-requests/index" },
      items: [
        "pull-requests/read-checks-status",
        "pull-requests/translation-tracker",
        "pull-requests/retry",
        "pull-requests/recreate",
        "pull-requests/merge-skipped",
        "pull-requests/waiting",
        "pull-requests/code-review",
      ],
    },
    {
      type: "category",
      label: "Guides — Dependency updates",
      collapsed: true,
      link: { type: "doc", id: "renovate/index" },
      items: [
        "renovate/enable",
        "renovate/configure",
        "renovate/run-now",
        "renovate/review",
        "renovate/maintenance-branch",
      ],
    },
    {
      type: "category",
      label: "Reference",
      collapsed: false,
      items: [
        "reference/workflows-yml",
        "reference/recipe-v1",
        "reference/commands",
        "reference/review-history-manifest",
      ],
    },
    "troubleshooting",
  ],
};

export default sidebars;
