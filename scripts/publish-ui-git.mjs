#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";

const DEFAULT_REMOTE = "git@github.com:Gurwinder7735/ui-components.git";
const DEFAULT_BRANCH = "main";

const uiPackageDir = resolve(import.meta.dirname, "..");

const EXCLUDED_NAMES = new Set([
  ".git",
  ".turbo",
  "node_modules",
  "storybook-static",
  ".DS_Store",
]);

function parseArgs(argv) {
  const options = {
    remote: process.env.UI_GIT_REMOTE || DEFAULT_REMOTE,
    branch: process.env.UI_GIT_BRANCH || DEFAULT_BRANCH,
    tag: process.env.UI_GIT_TAG || "",
    dryRun: false,
    skipBuild: false,
    distOnly: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--skip-build") {
      options.skipBuild = true;
    } else if (arg === "--dist-only") {
      options.distOnly = true;
    } else if (arg === "--remote" && argv[i + 1]) {
      options.remote = argv[++i];
    } else if (arg === "--branch" && argv[i + 1]) {
      options.branch = argv[++i];
    } else if (arg === "--tag" && argv[i + 1]) {
      options.tag = argv[++i];
    } else if (arg === "--with-tag") {
      options.tag = "auto";
    }
  }

  return options;
}

function run(cmd, args, cwd = uiPackageDir) {
  return execFileSync(cmd, args, {
    cwd,
    stdio: "pipe",
    encoding: "utf8",
  }).trim();
}

function runInherited(cmd, args, cwd = uiPackageDir) {
  execFileSync(cmd, args, {
    cwd,
    stdio: "inherit",
  });
}

function isRemoteUrl(remoteInput) {
  return (
    remoteInput.startsWith("http://") ||
    remoteInput.startsWith("https://") ||
    remoteInput.startsWith("git@") ||
    remoteInput.startsWith("ssh://") ||
    remoteInput.startsWith("file://")
  );
}

function resolveRemoteUrl(remoteInput) {
  if (isRemoteUrl(remoteInput)) {
    return remoteInput;
  }

  try {
    return run("git", ["remote", "get-url", remoteInput], uiPackageDir);
  } catch {
    throw new Error(
      `Could not resolve Git remote "${remoteInput}". Pass --remote <git-url> or configure that remote.`,
    );
  }
}

function remoteBranchExists(remoteUrl, branch) {
  try {
    const output = run(
      "git",
      ["ls-remote", "--heads", remoteUrl, branch],
      uiPackageDir,
    );
    return Boolean(output);
  } catch {
    return false;
  }
}

function readGitUserConfig(key, fallback) {
  try {
    const value = run("git", ["config", "--get", key], uiPackageDir);
    return value || fallback;
  } catch {
    return fallback;
  }
}

function buildDistPackageJson(sourcePkg) {
  return {
    name: sourcePkg.name,
    version: sourcePkg.version,
    description:
      sourcePkg.description ??
      "Encapsulated MUI-backed design system & UI building blocks.",
    type: sourcePkg.type ?? "module",
    sideEffects: sourcePkg.sideEffects ?? false,
    main: sourcePkg.main,
    types: sourcePkg.types,
    exports: sourcePkg.exports,
    files: sourcePkg.files,
    peerDependencies: sourcePkg.peerDependencies,
  };
}

function copyFullPackage(sourceDir, targetDir) {
  for (const entry of readdirSync(sourceDir, { withFileTypes: true })) {
    if (EXCLUDED_NAMES.has(entry.name)) {
      continue;
    }
    if (entry.name.endsWith(".tsbuildinfo") || entry.name.endsWith(".log")) {
      continue;
    }
    cpSync(join(sourceDir, entry.name), join(targetDir, entry.name), {
      recursive: true,
      filter: (srcPath) => {
        const name = basename(srcPath);
        return !EXCLUDED_NAMES.has(name) && !name.endsWith(".tsbuildinfo");
      },
    });
  }
}

function clearWorktreeExceptGit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git") {
      continue;
    }
    rmSync(join(dir, entry.name), { recursive: true, force: true });
  }
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const pkgPath = join(uiPackageDir, "package.json");
  const distDir = join(uiPackageDir, "dist");
  const sourcePkg = JSON.parse(readFileSync(pkgPath, "utf8"));

  if (!options.skipBuild) {
    console.log(`Building ${sourcePkg.name}...`);
    runInherited("npm", ["run", "build"], uiPackageDir);
  }

  if (!existsSync(distDir)) {
    throw new Error(`Missing build output at ${distDir}`);
  }

  const stageDir = mkdtempSync(join(tmpdir(), "ui-components-git-release-"));
  const resolvedTag =
    options.tag === "auto" ? `v${sourcePkg.version}` : options.tag;

  try {
    const remoteUrl = options.dryRun
      ? options.remote
      : resolveRemoteUrl(options.remote);
    const hasExistingBranch =
      !options.dryRun &&
      !options.distOnly &&
      remoteBranchExists(remoteUrl, options.branch);

    if (hasExistingBranch) {
      console.log(
        `Cloning existing "${options.branch}" branch from ${remoteUrl}...`,
      );
      runInherited(
        "git",
        [
          "clone",
          "--depth",
          "1",
          "--branch",
          options.branch,
          remoteUrl,
          stageDir,
        ],
        uiPackageDir,
      );
      clearWorktreeExceptGit(stageDir);
    } else {
      run("git", ["init", "-b", options.branch], stageDir);
    }

    if (options.distOnly) {
      cpSync(distDir, join(stageDir, "dist"), { recursive: true });
      const distPkg = buildDistPackageJson(sourcePkg);
      writeFileSync(
        join(stageDir, "package.json"),
        `${JSON.stringify(distPkg, null, 2)}\n`,
        "utf8",
      );
      const readmePath = join(uiPackageDir, "README.md");
      if (existsSync(readmePath)) {
        cpSync(readmePath, join(stageDir, "README.md"));
      }
    } else {
      copyFullPackage(uiPackageDir, stageDir);
    }

    const userName = readGitUserConfig("user.name", "UI Release Bot");
    const userEmail = readGitUserConfig(
      "user.email",
      "release-bot@users.noreply.github.com",
    );
    run("git", ["config", "user.name", userName], stageDir);
    run("git", ["config", "user.email", userEmail], stageDir);

    run("git", ["add", "-A"], stageDir);
    const status = run("git", ["status", "--porcelain"], stageDir);
    const stagedFiles = run("git", ["ls-files"], stageDir)
      .split("\n")
      .filter(Boolean);

    if (status) {
      const commitPrefix = hasExistingBranch ? "release" : "initial release";
      run(
        "git",
        [
          "commit",
          "-m",
          `chore(ui-components): ${commitPrefix} v${sourcePkg.version}`,
        ],
        stageDir,
      );
      console.log(
        `Committed ${stagedFiles.length} files for ${sourcePkg.name}@${sourcePkg.version} on branch "${options.branch}"${resolvedTag ? ` (tag "${resolvedTag}")` : ""}.`,
      );
    } else {
      console.log(
        `No file changes detected for ${sourcePkg.name}@${sourcePkg.version} on branch "${options.branch}".`,
      );
    }

    if (resolvedTag) {
      run("git", ["tag", "-f", resolvedTag], stageDir);
    }

    if (options.dryRun) {
      console.log(
        "Dry run complete. Sample staged files:",
        stagedFiles.slice(0, 12).join(", "),
      );
      return;
    }

    if (status) {
      console.log(`Pushing to ${remoteUrl} (${options.branch})...`);
      const pushArgs = options.distOnly
        ? ["push", "--force", remoteUrl, `HEAD:refs/heads/${options.branch}`]
        : ["push", remoteUrl, `HEAD:refs/heads/${options.branch}`];
      runInherited("git", pushArgs, stageDir);
    }

    if (resolvedTag) {
      console.log(`Pushing tag ${resolvedTag}...`);
      runInherited(
        "git",
        ["push", "--force", remoteUrl, `refs/tags/${resolvedTag}`],
        stageDir,
      );
    }

    console.log("Git UI package release complete!");
  } finally {
    rmSync(stageDir, { recursive: true, force: true });
  }
}

main();
