import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildComparisonRows,
  computeLabMetrics,
  filterAndSortProjects,
  validateProjectInput,
} from './projectLogic';
import type { DsProject, ProjectFormInput } from '../types/project';

const makeProject = (overrides: Partial<DsProject>): DsProject => ({
  id: 'proj-1',
  title: 'Baseline Classifier',
  summary: 'Baseline classification experiment across tabular benchmarks.',
  category: 'Tabular ML',
  authorId: 'uid-1',
  authorName: 'Kieran (Diynosk)',
  authorHandle: '@kieran',
  datasetName: 'OpenML-CC18',
  datasetSize: '120k rows',
  framework: 'XGBoost',
  metricLabel: 'ROC-AUC',
  metricValue: '0.964',
  latencyMs: 14,
  architecture: 'Gradient Boosted Trees',
  methodology: 'Stratified 5-fold cross validation with target encoding.',
  codeSnippet: 'model = xgb.XGBClassifier(max_depth=6)',
  starsCount: 12,
  status: 'published',
  createdAtMs: 1700000000000,
  updatedAtMs: 1700000000000,
  ...overrides,
});

const validForm: ProjectFormInput = {
  title: 'Urban Parcel Segmentation',
  summary: 'Multi-scale U-Net++ segmentation across aerial orthophotos.',
  category: 'Computer Vision',
  authorName: 'Kieran (Diynosk)',
  authorHandle: '@kieran',
  datasetName: 'SpaceNet-v2',
  datasetSize: '42k tiles',
  framework: 'PyTorch',
  metricLabel: 'mIoU',
  metricValue: '88.7%',
  latencyMs: '24',
  architecture: 'ConvNeXt-Tiny + U-Net++',
  methodology: 'Trained with Dice + Focal loss using cosine annealing over 60 epochs.',
  codeSnippet: 'loss = 0.5 * dice_loss(pred, mask) + 0.5 * focal_loss(pred, mask)',
  repoUrl: 'https://github.com/diynosk/parcel-seg',
  notebookUrl: '',
};

test('validateProjectInput accepts a valid project payload', () => {
  const errors = validateProjectInput(validForm);
  assert.deepEqual(errors, {});
});

test('validateProjectInput rejects empty fields, bad URL, and negative latency', () => {
  const errors = validateProjectInput({
    ...validForm,
    title: 'Hi',
    latencyMs: '-5',
    repoUrl: 'javascript:alert(1)',
  });
  assert.ok(errors.title);
  assert.ok(errors.latencyMs);
  assert.ok(errors.repoUrl);
});

test('filterAndSortProjects filters by category, search query, and excludes archived', () => {
  const items = [
    makeProject({ id: '1', title: 'Vision Guard', category: 'Computer Vision', starsCount: 40, latencyMs: 32 }),
    makeProject({ id: '2', title: 'Sparse RAG Index', category: 'NLP & LLMs', starsCount: 85, latencyMs: 19 }),
    makeProject({ id: '3', title: 'Archived Draft', category: 'NLP & LLMs', status: 'archived', starsCount: 999 }),
  ];

  const nlpByStars = filterAndSortProjects(items, {
    category: 'NLP & LLMs',
    query: 'sparse',
    authorHandle: 'All',
    sortBy: 'stars',
  });
  assert.equal(nlpByStars.length, 1);
  assert.equal(nlpByStars[0].id, '2');

  const allByLatency = filterAndSortProjects(items, {
    category: 'All',
    query: '',
    authorHandle: 'All',
    sortBy: 'latency',
  });
  assert.deepEqual(
    allByLatency.map((p) => p.id),
    ['2', '1'],
  );
});

test('computeLabMetrics computes median latency, domain count, and total stars', () => {
  const items = [
    makeProject({ id: '1', category: 'Computer Vision', latencyMs: 10, starsCount: 5 }),
    makeProject({ id: '2', category: 'NLP & LLMs', latencyMs: 30, starsCount: 15 }),
    makeProject({ id: '3', category: 'Tabular ML', latencyMs: 20, starsCount: 10 }),
  ];
  const metrics = computeLabMetrics(items);
  assert.equal(metrics.publishedCount, 3);
  assert.equal(metrics.medianLatencyMs, 20);
  assert.equal(metrics.activeDomains, 3);
  assert.equal(metrics.totalStars, 30);
});

test('buildComparisonRows highlights lower latency and higher stars', () => {
  const a = makeProject({ id: 'a', latencyMs: 12, starsCount: 30 });
  const b = makeProject({ id: 'b', latencyMs: 25, starsCount: 18 });
  const rows = buildComparisonRows(a, b);
  const latencyRow = rows.find((r) => r.dimension === 'Inference Latency');
  const starsRow = rows.find((r) => r.dimension === 'Community Stars');
  assert.equal(latencyRow?.highlight, 'A');
  assert.equal(starsRow?.highlight, 'A');
});
