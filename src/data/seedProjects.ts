import type { DsProject, TeamMemberProfile } from '../types/project';

export const HERO_LAB_IMAGE = '/src/assets/images/hero_ds_lab_1798141963077.jpg';

export const DEFAULT_TEAM_PROFILES: TeamMemberProfile[] = [
  {
    uid: 'diynosk-bro-1',
    displayName: 'Arjun Nair',
    role: 'Co-Founder · Applied ML & Vision',
    specialty: 'Spatial Segmentation, Edge Quantization & PyTorch Systems',
    bio: 'Builds low-latency computer vision pipelines and self-supervised geospatial models. Obsessed with shaving milliseconds off ONNX inference.',
    handle: '@arjun-diynosk',
    avatarUrl: '/src/assets/images/avatar_bro_one_1798141965121.jpg',
  },
  {
    uid: 'diynosk-bro-2',
    displayName: 'Devon Nair',
    role: 'Co-Founder · NLP, Forecasting & Stats',
    specialty: 'Retrieval Geometry, Probabilistic Time Series & Causal Inference',
    bio: 'Researches dense-sparse retrieval manifolds, conformal prediction intervals, and reproducible statistical benchmarking across real-world datasets.',
    handle: '@devon-diynosk',
    avatarUrl: '/src/assets/images/avatar_bro_two_1798141964694.jpg',
  },
];

export const SEED_PROJECTS: DsProject[] = [
  {
    id: 'seed-urban-parcel-cv',
    title: 'Multi-Scale Roof & Parcel Segmentation',
    summary:
      'Dual-encoder ConvNeXt + U-Net++ pipeline extracting building footprints from 30cm aerial orthophotos with TensorRT FP16 acceleration.',
    category: 'Computer Vision',
    authorId: 'diynosk-bro-1',
    authorName: 'Arjun Nair',
    authorHandle: '@arjun-diynosk',
    datasetName: 'SpaceNet-v2 + Municipal LiDAR',
    datasetSize: '64k tiles (512px)',
    framework: 'PyTorch',
    metricLabel: 'mIoU',
    metricValue: '91.4%',
    latencyMs: 18,
    architecture: 'ConvNeXt-Tiny + U-Net++',
    methodology:
      'We combined multi-spectral RGB+NIR orthophoto tiles with normalized digital surface model elevation priors. Training used a hybrid Lovasz-Softmax and Focal boundary loss across 60 epochs with cosine annealing and RandAugment geometric flips. Exporting to TensorRT FP16 reduced per-tile inference from 64 ms to 18 ms on a single L4 GPU with <0.15% IoU drift.',
    codeSnippet: `import torch
from diynosk.vision import ConvNeXtUNet, lovasz_focal_loss

model = ConvNeXtUNet(in_channels=4, num_classes=2, fp16=True).cuda()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=1e-2)

for tiles, masks in train_loader:
    logits = model(tiles.cuda())
    loss = 0.6 * lovasz_focal_loss(logits, masks.cuda())
    loss.backward()
    optimizer.step()`,
    repoUrl: 'https://github.com/diynosk/parcel-segmentation',
    notebookUrl: 'https://github.com/diynosk/parcel-segmentation/blob/main/eval.ipynb',
    starsCount: 48,
    status: 'published',
    createdAtMs: 1734800000000,
    updatedAtMs: 1734800000000,
    imageUrl: '/src/assets/images/project_vision_cv_1798141962819.jpg',
    curvePoints: [58.2, 69.4, 76.1, 82.5, 86.0, 88.9, 90.2, 91.1, 91.4],
    isSeed: true,
  },
  {
    id: 'seed-hybrid-rag-manifold',
    title: 'Anisotropic Whitening for Hybrid Dense Retrieval',
    summary:
      'Post-processing ZCA whitening and SPLADE lexical fusion that improves top-10 recall on technical domain corpora without retraining embeddings.',
    category: 'NLP & LLMs',
    authorId: 'diynosk-bro-2',
    authorName: 'Devon Nair',
    authorHandle: '@devon-diynosk',
    datasetName: 'BEIR-SciFact + Internal ArXiv Subset',
    datasetSize: '1.2M chunks',
    framework: 'JAX + FAISS',
    metricLabel: 'nDCG@10',
    metricValue: '0.782',
    latencyMs: 22,
    architecture: 'BGE-Large + SPLADE-v2 RRF',
    methodology:
      'Off-the-shelf dense embeddings suffer from representation degeneration where vectors cluster inside a narrow cone. We fit a regularized ZCA whitening matrix over 50k domain passages and project queries before IVF-PQ indexing, then fuse cosine similarity with SPLADE-v2 sparse term weights via calibrated Reciprocal Rank Fusion.',
    codeSnippet: `import numpy as np

def zca_whiten(embeddings: np.ndarray, eps: float = 1e-4) -> np.ndarray:
    centered = embeddings - embeddings.mean(axis=0, keepdims=True)
    cov = np.cov(centered, rowvar=False)
    eigvals, eigvecs = np.linalg.eigh(cov)
    scale = np.diag(1.0 / np.sqrt(np.maximum(eigvals, eps)))
    return centered @ eigvecs @ scale @ eigvecs.T`,
    repoUrl: 'https://github.com/diynosk/anisotropic-rag',
    notebookUrl: 'https://github.com/diynosk/anisotropic-rag/blob/main/whitening_ablation.ipynb',
    starsCount: 62,
    status: 'published',
    createdAtMs: 1734500000000,
    updatedAtMs: 1734500000000,
    imageUrl: '/src/assets/images/project_nlp_embeddings_1798141964606.jpg',
    curvePoints: [0.54, 0.61, 0.66, 0.70, 0.73, 0.75, 0.77, 0.78, 0.782],
    isSeed: true,
  },
  {
    id: 'seed-conformal-grid-forecast',
    title: 'Conformal Quantile Demand & Grid Load Forecasting',
    summary:
      'Distribution-free conformalized quantile regression producing calibrated 80% and 95% prediction intervals for regional power load spikes.',
    category: 'Time Series',
    authorId: 'diynosk-bro-2',
    authorName: 'Devon Nair',
    authorHandle: '@devon-diynosk',
    datasetName: 'ENTSO-E Hourly Load + ERA5 Weather',
    datasetSize: '4.8M hourly rows',
    framework: 'LightGBM + PyTorch',
    metricLabel: 'Coverage@95',
    metricValue: '94.8%',
    latencyMs: 9,
    architecture: 'Temporal Fusion + CQR',
    methodology:
      'Point forecasts fail during cold snaps and heatwaves when grid operators care most about tail risk. We train multi-horizon quantile regressors (q=0.025, 0.5, 0.975) and apply rolling adaptive conformal calibration over a 168-hour sliding window to guarantee empirical coverage under distribution shift.',
    codeSnippet: `import numpy as np

def conformal_interval(q_low, q_high, cal_scores, alpha=0.05):
    n = len(cal_scores)
    q_level = np.ceil((n + 1) * (1 - alpha)) / n
    margin = np.quantile(cal_scores, min(q_level, 1.0))
    return q_low - margin, q_high + margin`,
    repoUrl: 'https://github.com/diynosk/conformal-load',
    notebookUrl: 'https://github.com/diynosk/conformal-load/blob/main/cqr_backtest.ipynb',
    starsCount: 39,
    status: 'published',
    createdAtMs: 1734100000000,
    updatedAtMs: 1734100000000,
    imageUrl: '/src/assets/images/project_forecast_series_1798141964312.jpg',
    curvePoints: [81.0, 85.4, 88.2, 90.5, 92.1, 93.4, 94.1, 94.6, 94.8],
    isSeed: true,
  },
  {
    id: 'seed-fraud-graph-tabular',
    title: 'Temporal Graph Features for Real-Time Fraud Scoring',
    summary:
      'Sub-12ms CatBoost + sliding-window bipartite velocity features detecting synthetic identity rings in payment streams.',
    category: 'Tabular ML',
    authorId: 'diynosk-bro-1',
    authorName: 'Arjun Nair',
    authorHandle: '@arjun-diynosk',
    datasetName: 'IEEE-CIS + Synthetic Graph Rings',
    datasetSize: '2.1M txns',
    framework: 'CatBoost + DuckDB',
    metricLabel: 'PR-AUC',
    metricValue: '0.941',
    latencyMs: 11,
    architecture: 'CatBoost + DuckDB Windowing',
    methodology:
      'Rather than deploying a heavy online GNN, we precompute 1h/24h/7d bipartite degree centrality and shared-device entropy features in DuckDB using strict point-in-time joins to prevent temporal leakage. Evaluated under out-of-time monthly splits.',
    codeSnippet: `SELECT
  txn_id,
  COUNT(DISTINCT card_id) OVER (
    PARTITION BY device_hash
    ORDER BY ts_epoch RANGE BETWEEN 86400 PRECEDING AND CURRENT ROW
  ) AS cards_per_device_24h
FROM transactions;`,
    repoUrl: 'https://github.com/diynosk/temporal-fraud-features',
    starsCount: 31,
    status: 'published',
    createdAtMs: 1733600000000,
    updatedAtMs: 1733600000000,
    curvePoints: [0.76, 0.81, 0.85, 0.88, 0.90, 0.92, 0.931, 0.938, 0.941],
    isSeed: true,
  },
  {
    id: 'seed-warehouse-routing-rl',
    title: 'PPO Multi-Agent Fleet Routing in Congested Aisles',
    summary:
      'Centralized-critic decentralized-actor PPO policy reducing deadlocks by 63% in simulated 40-bot fulfillment grids.',
    category: 'Reinforcement Learning',
    authorId: 'diynosk-bro-1',
    authorName: 'Arjun Nair',
    authorHandle: '@arjun-diynosk',
    datasetName: 'Diynosk GridSim-40',
    datasetSize: '18M env steps',
    framework: 'JAX + Flax',
    metricLabel: 'Throughput',
    metricValue: '+41.2%',
    latencyMs: 6,
    architecture: 'MAPPO + Local Attention',
    methodology:
      'Implemented vectorized environment rollouts purely in JAX, enabling 4,096 parallel grid simulations per step. Agents observe a 7x7 egocentric occupancy window plus neighbor velocity vectors and coordinate right-of-way via learned attention weights.',
    codeSnippet: `@jax.jit
def ppo_clip_loss(ratio, adv, eps=0.2):
    unclipped = ratio * adv
    clipped = jnp.clip(ratio, 1.0 - eps, 1.0 + eps) * adv
    return -jnp.mean(jnp.minimum(unclipped, clipped))`,
    repoUrl: 'https://github.com/diynosk/mappo-grid-routing',
    starsCount: 27,
    status: 'published',
    createdAtMs: 1733100000000,
    updatedAtMs: 1733100000000,
    curvePoints: [8.4, 14.2, 21.0, 26.5, 31.8, 35.4, 38.9, 40.1, 41.2],
    isSeed: true,
  },
  {
    id: 'seed-sql-eval-judge',
    title: 'Deterministic AST + Execution Equivalence for Text-to-SQL',
    summary:
      'Benchmark harness comparing SQLite execution plans and normalized AST hashes across 1,500 analytical join queries.',
    category: 'NLP & LLMs',
    authorId: 'diynosk-bro-2',
    authorName: 'Devon Nair',
    authorHandle: '@devon-diynosk',
    datasetName: 'BIRD-Dev + Spider-Realistic',
    datasetSize: '1,534 queries',
    framework: 'SQLGlot + PyTorch',
    metricLabel: 'Exec Accuracy',
    metricValue: '84.6%',
    latencyMs: 34,
    architecture: 'Qwen-14B LoRA + Schema Linker',
    methodology:
      'String matching penalizes valid alias differences while naive execution checks miss empty-set edge cases. Our harness fuzzes three synthetic database seeds per schema and compares canonicalized result multisets alongside EXPLAIN QUERY PLAN complexity.',
    codeSnippet: `import sqlglot

def normalize_sql(query: str) -> str:
    tree = sqlglot.parse_one(query, read="sqlite")
    return tree.sql(dialect="sqlite", normalize=True)`,
    repoUrl: 'https://github.com/diynosk/sql-exec-eval',
    starsCount: 35,
    status: 'published',
    createdAtMs: 1732600000000,
    updatedAtMs: 1732600000000,
    curvePoints: [61.2, 66.8, 71.5, 75.4, 78.9, 81.2, 82.8, 83.9, 84.6],
    isSeed: true,
  },
];
