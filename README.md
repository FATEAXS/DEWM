<div align="center">

# DEWM: Disentangling Physical Dynamics from Sensor Thresholds in Event-Based World Models for Robotic Manipulation

**Ke Luo**, **Wei Zhai**<sup>\*</sup>, **Yang Cao**<sup>\*</sup>

University of Science and Technology of China (USTC)  
<sub><sup>\*</sup>Corresponding authors</sub>

[![arXiv](https://img.shields.io/badge/arXiv-2612.09639-b31b1b.svg?style=flat-square)](https://arxiv.org/abs/2612.09639)
[![Project Page](https://img.shields.io/badge/Project-Page-111827.svg?style=flat-square)](https://fateaxs.github.io/DEWM/)
[![EventManip Dataset](https://img.shields.io/badge/Dataset-EventManip-0f766e.svg?style=flat-square)](#eventmanip-dataset)
[![GitHub Stars](https://img.shields.io/github/stars/FATEAXS/DEWM?style=flat-square&color=eab308)](https://github.com/FATEAXS/DEWM/stargazers)

</div>

---

<p align="center">
  <img src="assets/fig0_foothold_principle.png" width="96%" alt="Threshold-Velocity Confounding and DEWM Overview" />
</p>

## News

- **[2026/12]** Our paper is now available on [arXiv (2612.09639)](https://arxiv.org/abs/2612.09639)!
- **[2026/12]** Interactive [Project Page](https://fateaxs.github.io/DEWM/) with live closed-loop pushing comparisons, cross-threshold 3D rollouts, and **EventManip** video gallery is online.

## Release Roadmap

> Please **Star** and **Watch** this repository to receive notifications as soon as the **EventManip** dataset download links and full code are released.

- [x] **Paper Preprint** — [arXiv:2612.09639](https://arxiv.org/abs/2612.09639)
- [x] **Project Page & Visual Comparisons** — [fateaxs.github.io/DEWM](https://fateaxs.github.io/DEWM/)
- [ ] **EventManip Dataset** — Packaging and external hosting upload in progress (see [`#eventmanip-dataset`](#eventmanip-dataset) below)
- [ ] **Training, Evaluation & Closed-Loop Control Code** — Coming soon after peer review

---

## Overview

Event cameras capture rapid robotic contact at microsecond temporal resolution without motion blur. However, event firing rates depend as strongly on **sensor contrast threshold $C$** (which shifts with ambient lighting, reflectance, and camera bias settings) as on **physical object velocity**. Standard event world models either mix sensor gain into physical dynamics—drifting under unseen thresholds and inverting candidate action rankings—or collapse toward constant predictions when reconstruction is removed.

We introduce the **EventManip** benchmark and the **Disentangled Event World Model (DEWM)**:

1. **Active-Cell Event Rate Normalization:** Normalizes event rates exclusively over active pixel cells rather than the full image plane, removing uniform gain scaling and unifying 100 Hz and 1600 Hz streams.
2. **Paired Cross-Threshold Training:** Aligns continuous/discrete states, one-step transitions, and shared object-edge predictions across paired camera thresholds so open-loop trajectory forecasts and linear 3D readouts stay stable when sensitivity changes, while cross-view swapped count decoding preserves fine motion details for comparing candidate actions and handling sudden threshold switches.
3. **Multi-Scale Displacement & Gated Directional Rollout:** Rolls out future states from the physical latent $z_t$ alone with multi-step displacement losses and a displacement-gated cosine alignment term.

<p align="center">
  <img src="assets/fig1_prism_architecture.png" width="94%" alt="DEWM System Architecture" />
</p>

### Key Highlights

| Benchmark / Regime | Metric | Best External Baseline | **DEWM (Ours)** | Improvement |
| :--- | :--- | :---: | :---: | :---: |
| **`100Hz-Test`** ($n=123$) | Position RMSE / Unseen-$C$ Drift | 6.76 / 0.66 cm | **6.13 / 0.29 cm** | **2.3–3.4× lower drift** |
| **`CF-Branch`** ($n=33 \times 3$) | Branch RMSE / Shift / Cont.–Rel. Rank | 8.50 / 1.23 cm / 98.0% | **8.15 / 0.22 cm / 100.0%** | **5–11× lower shift** |
| **`1600Hz-HeldGrp` / `AllObj`** | Unseen-$C$ Drift (24 YCB objects) | 0.79 / 0.86 cm | **0.34 / 0.38 cm** | **>2× lower drift** |
| **Real `EVIMO2` (Prophesee Gen3)** | Noise / Thinning 3D Object Drift | 3.02 / 5.31 cm | **1.33 / 1.59 cm** | **>2× lower drift** |
| **Closed-Loop `PushCube-v1`** | Final Dist. / Success / Cross-$C$ Drift | 5.43 cm / 91.7% / 3.57 cm | **4.97 cm / 92.2% / 3.05 cm** | **23–27% lower drift** |

---

## EventManip Dataset

**EventManip** is an action-conditioned event-camera manipulation benchmark built on ManiSkill3 across **11 tabletop manipulation tasks** and **24 YCB objects**, comprising **1,823 manipulation conditions** (**1,757 physical trajectories**, **9,115 paired event streams**):

- **Five Paired Contrast Thresholds:** Every 3D trajectory is rendered across $C \in \{0.075, 0.1125, 0.15, 0.225, 0.30\}$ with identical physical motion ($C_{\text{train}} = \{0.1125, 0.15, 0.225\}$, $C_{\text{unseen}} = \{0.075, 0.30\}$ strictly held out).
- **Dual Temporal Cadences:** Spans 100 Hz multi-task manipulation alongside 1600 Hz high-rate collisions across 24 YCB objects.
- **Shared-History Counterfactual Branches (`CF-Branch`):** 33 manipulation scenes sharing an identical observation prefix up to $t_0$ before diverging into *Continue*, *Hold*, and *Release* action sequences.

<p align="center">
  <img src="assets/fig_dataset_gallery.png" width="96%" alt="EventManip Visual Gallery" />
</p>

### Benchmark Splits

| Split | Cadence | Trajectories / Conditions | Paired Streams (5× $C$) | Role |
| :--- | :---: | :---: | :---: | :--- |
| **Train** (`100Hz` + `1600Hz`) | 100 / 1600 Hz | 1,379 | 6,895 | Training on $C_{\text{train}} = \{0.1125, 0.15, 0.225\}$ |
| **Validation** (`100Hz-Val` + `1600Hz-Val`) | 100 / 1600 Hz | 139 | 695 | Model selection across all 5 thresholds |
| **Held-Out Test** (`100Hz-Test`, `1600Hz`, `CF-Branch`) | 100 / 1600 Hz | 305 | 1,525 | Unseen trajectories, unseen object configs & 3-way counterfactual forks |
| **Total** | **100 / 1600 Hz** | **1,823** | **9,115** | **11 Manipulation Tasks + 24 YCB Objects** |

### Dataset Access

> **Status:** The full **EventManip** archive (event streams across all 5 thresholds, robot actions, 3D object states, and official split manifests) is currently being packaged for public hosting (Hugging Face Datasets / mirror).  
> **Download links and a lightweight `EventManip-Mini` sample pack will be posted directly in this section.** Star/Watch this repository or open a GitHub Issue if you need early access for academic comparison.

---

## Citation

If you find **DEWM** or **EventManip** useful in your research, please consider starring this repository and citing our paper:

```bibtex
@article{luo2026dewm,
  title   = {DEWM: Disentangling Physical Dynamics from Sensor Thresholds in Event-Based World Models for Robotic Manipulation},
  author  = {Luo, Ke and Zhai, Wei and Cao, Yang},
  journal = {arXiv preprint arXiv:2612.09639},
  year    = {2026}
}
```

## Contact

For questions regarding the paper or **EventManip** dataset release, please open a [GitHub Issue](https://github.com/FATEAXS/DEWM/issues) or reach out via `luoke@mail.ustc.edu.cn`.
