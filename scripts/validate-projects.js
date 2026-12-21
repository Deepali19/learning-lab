#!/usr/bin/env node
/* Validate the project catalogue against the project pages. Run: node scripts/validate-projects.js */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const registryPath = path.join(root, "projects.js");
const source = fs.readFileSync(registryPath, "utf8");
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { filename: "projects.js" });

const projects = sandbox.window.PROJECTS;
if (!Array.isArray(projects)) {
  console.error("FAIL: projects.js did not define window.PROJECTS as an array.");
  process.exit(1);
}

const errors = [];
const seen = new Set();

for (const project of projects) {
  if (!project.slug || !project.path) {
    errors.push("A registry entry is missing slug or path.");
    continue;
  }
  if (seen.has(project.slug)) errors.push(`Duplicate registry slug: ${project.slug}`);
  seen.add(project.slug);

  const pagePath = path.resolve(root, project.path);
  if (!pagePath.startsWith(root + path.sep) || !fs.existsSync(pagePath)) {
    errors.push(`${project.slug}: page not found at ${project.path}`);
    continue;
  }

  const page = fs.readFileSync(pagePath, "utf8");
  const match = page.match(/\bslug\s*:\s*["']([^"']+)["']/);
  if (!match) {
    errors.push(`${project.slug}: could not find PROJECT.slug in ${project.path}`);
    continue;
  }

  const embeddedSlug = match[1];
  const legacyAlias = "All ages-" + project.slug.replace(/^grade2-/, "");
  if (embeddedSlug !== project.slug && embeddedSlug !== legacyAlias) {
    errors.push(
      `${project.slug}: embedded slug "${embeddedSlug}" does not match "${project.slug}" or legacy alias "${legacyAlias}"`
    );
  }

  if (project.thumb && !fs.existsSync(path.resolve(root, project.thumb))) {
    errors.push(`${project.slug}: thumbnail not found at ${project.thumb}`);
  }
}

if (errors.length) {
  console.error("Project validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

console.log(`Project validation passed: ${projects.length} projects, unique slugs, pages and thumbnails found; embedded slugs are compatible.`);
