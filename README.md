# DEWM

Official repository for **DEWM: Disentangling Physical Dynamics from Sensor Thresholds in Event-Based World Models for Robotic Manipulation**.

Ke Luo, Wei Zhai\*, Yang Cao\* — University of Science and Technology of China

[![arXiv](https://img.shields.io/badge/arXiv-2612.09639-b31b1b.svg)](https://arxiv.org/abs/2612.09639)
[![Project Page](https://img.shields.io/badge/Project-Page-111827.svg)](https://fateaxs.github.io/DEWM/)
[![Dataset](https://img.shields.io/badge/HuggingFace-EventManip-0f766e.svg)](https://huggingface.co/datasets/kkkkdddd/EventManip)

![Overview](assets/fig0_foothold_principle.png)

## Updates

- **2026-12**: Paper available on [arXiv (2612.09639)](https://arxiv.org/abs/2612.09639) and [project page](https://fateaxs.github.io/DEWM/) online.
- **2026-12**: Full `EventManip` dataset (1,823 conditions / 9,115 five-threshold streams) released on [Hugging Face](https://huggingface.co/datasets/kkkkdddd/EventManip), with split manifest in `splits/eventmanip_splits.json`. Code will be released upon acceptance.

## EventManip Dataset

`EventManip` pairs five contrast thresholds (`C ∈ {0.075, 0.1125, 0.15, 0.225, 0.30}`) over identical 3D manipulation trajectories at 100 Hz and 1600 Hz, together with shared-history counterfactual action branches (`CF-Branch`).

![EventManip](assets/fig_dataset_gallery.png)

### Splits

| Split | Subsets | Conditions | Paired Streams (5× C) | Archives |
| :--- | :--- | :---: | :---: | :--- |
| Train | `100Hz-Train` (983), `1600Hz-Train` (396) | 1,379 | 6,895 | `train_100hz_part{1..5}.tar`, `train_1600hz_part{1..4}.tar` |
| Val | `100Hz-Val` (123), `1600Hz-Val` (16) | 139 | 695 | `val_100hz.tar`, `val_1600hz.tar` |
| Test | `100Hz-Test` (123), `1600Hz-Test` (83), `CF-Branch` (33×3) | 305 | 1,525 | `test_100hz.tar`, `test_1600hz.tar`, `cf_branch.tar` |
| **Total** | **11 Tasks + 24 YCB Objects** | **1,823** | **9,115** | Manifest: `splits/eventmanip_splits.json` |

### Download

```bash
huggingface-cli download kkkkdddd/EventManip --repo-type dataset --local-dir ./EventManip
```

Dataset page: https://huggingface.co/datasets/kkkkdddd/EventManip

### HDF5 Format

Each `.h5` episode contains synchronized 5-threshold event streams, robot actions, and 3D object states:

```text
episode.h5
├── events/
│   ├── 0.075/{x, y, t, p}   # unseen low threshold
│   ├── 0.1125/{x, y, t, p}
│   ├── 0.15/{x, y, t, p}    # nominal threshold
│   ├── 0.225/{x, y, t, p}
│   └── 0.30/{x, y, t, p}    # unseen high threshold
├── timestamps               # interval boundaries [T+1]
├── actions                  # robot control sequence [T, 8]
├── states_3d                # object 3D position & velocity [T+1, 6]
└── event_bounds             # per-threshold event indices per step [5, T+1]
```

## Citation

```bibtex
@article{luo2026dewm,
  title   = {DEWM: Disentangling Physical Dynamics from Sensor Thresholds in Event-Based World Models for Robotic Manipulation},
  author  = {Luo, Ke and Zhai, Wei and Cao, Yang},
  journal = {arXiv preprint arXiv:2612.09639},
  year    = {2026}
}
```
