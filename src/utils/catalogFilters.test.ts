import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PROJECTS } from '../data/projects';
import {
  filterProjectsList,
  matchesProjectFilter,
  resolveSupportRecommendation,
} from './catalogFilters';

test('matchesProjectFilter filters web and desktop categories accurately', () => {
  const webSlugs = INITIAL_PROJECTS.filter((p) =>
    matchesProjectFilter(p, 'web')
  ).map((p) => p.slug);
  assert.deepEqual(webSlugs, ['vesper', 'animds', 'diynosk', 'diynosk-ai']);

  const desktopSlugs = INITIAL_PROJECTS.filter((p) =>
    matchesProjectFilter(p, 'desktop')
  ).map((p) => p.slug);
  assert.deepEqual(desktopSlugs, ['vesper', 'hyperclick']);

  const aiSlugs = INITIAL_PROJECTS.filter((p) =>
    matchesProjectFilter(p, 'ai')
  ).map((p) => p.slug);
  assert.deepEqual(aiSlugs, ['diynosk-ai']);
});

test('filterProjectsList combines category tab and search query', () => {
  const results = filterProjectsList(
    INITIAL_PROJECTS,
    'desktop',
    'rust',
    (p) => ({
      name: p.name,
      categoryLabel: p.category,
      shortDescription: p.shortDescription,
      linkTypeLabel: p.linkType,
      features: p.features,
      technologies: p.technologies,
      version: p.version,
    })
  );
  assert.deepEqual(
    results.map((r) => r.slug),
    ['vesper', 'hyperclick']
  );

  const empty = filterProjectsList(
    INITIAL_PROJECTS,
    'ai',
    'rust',
    (p) => ({
      name: p.name,
      categoryLabel: p.category,
      shortDescription: p.shortDescription,
      linkTypeLabel: p.linkType,
      features: p.features,
      technologies: p.technologies,
    })
  );
  assert.equal(empty.length, 0);
});

test('resolveSupportRecommendation directs desktop bugs to GitHub and web products to Discord', () => {
  const urls = {
    discord: 'https://discord.gg/bBpy6SRFHu',
    vesperIssues: 'https://github.com/dayukas/vesper/issues',
    hyperclickIssues: 'https://github.com/dayukas/hyperclick/issues',
    vesperReleases: 'https://github.com/dayukas/vesper/releases',
    hyperclickReleases: 'https://github.com/dayukas/hyperclick/releases',
  };

  assert.equal(
    resolveSupportRecommendation('bug', 'hyperclick', urls).url,
    urls.hyperclickIssues
  );
  assert.equal(
    resolveSupportRecommendation('desktop', 'vesper', urls).url,
    urls.vesperReleases
  );
  assert.equal(
    resolveSupportRecommendation('bug', 'diynosk', urls).url,
    urls.discord
  );
  assert.equal(
    resolveSupportRecommendation('feature', 'vesper', urls).url,
    urls.discord
  );
});
