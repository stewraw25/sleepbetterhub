#!/usr/bin/env node
/**
 * Fetch pages (default: the live sitemap) and count top-level JSON-LD @type
 * values in application/ld+json scripts only. Each type may appear at most once
 * on a page. Review and AggregateRating are never allowed.
 *
 *   node scripts/check-schema-uniqueness.mjs
 *   node scripts/check-schema-uniqueness.mjs https://sleepmask.tech/mouth-tape
 *   node scripts/check-schema-uniqueness.mjs /tmp/page.html
 */
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const FORBIDDEN = new Set(['Review', 'AggregateRating']);

function typeNames(node) {
  const value = node?.['@type'];
  const list = Array.isArray(value) ? value : [value];
  return list.filter((item) => typeof item === 'string').map((item) => item.replace(/^https?:\/\/schema\.org\//, ''));
}

function extractScripts(html) {
  const scripts = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html))) scripts.push(match[1]);
  return scripts;
}

function countTopLevelTypes(html) {
  const counts = new Map();
  const errors = [];
  for (const raw of extractScripts(html)) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (error) {
      errors.push(`JSON-LD did not parse: ${error.message}`);
      continue;
    }
    const nodes = Array.isArray(data) ? data : [data];
    for (const node of nodes) {
      for (const name of typeNames(node)) {
        counts.set(name, (counts.get(name) || 0) + 1);
      }
    }
  }
  for (const [name, count] of counts) {
    if (count > 1) errors.push(`${name} appears ${count} times`);
    if (FORBIDDEN.has(name)) errors.push(`${name} is not allowed on this site`);
  }
  return { counts, errors };
}

async function loadTarget(target) {
  if (target.startsWith('http://') || target.startsWith('https://')) {
    const response = await fetch(target, { headers: { 'User-Agent': 'SleepBetterHub schema check' } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  }
  return await readFile(target, 'utf8');
}

async function listFromSitemap(site) {
  const xml = await loadTarget(`${site.replace(/\/$/, '')}/sitemap.xml`);
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

const args = process.argv.slice(2);
const defaultSite = 'https://sleepmask.tech';
const targets = args.length > 0 ? args : await listFromSitemap(defaultSite);

let failed = 0;
for (const target of targets) {
  try {
    const html = await loadTarget(target);
    const { counts, errors } = countTopLevelTypes(html);
    const summary = [...counts.entries()].map(([name, count]) => `${name}:${count}`).join(', ') || 'no JSON-LD';
    if (errors.length) {
      failed += 1;
      console.error(`FAIL ${target} (${summary})`);
      for (const error of errors) console.error(`  ${error}`);
    } else {
      console.log(`ok   ${target} (${summary})`);
    }
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${target}: ${error.message}`);
  }
}

if (failed) {
  console.error(`\n${failed} page(s) failed schema uniqueness.`);
  process.exit(1);
}
console.log(`\n${targets.length} page(s) each have at most one of every JSON-LD type.`);
