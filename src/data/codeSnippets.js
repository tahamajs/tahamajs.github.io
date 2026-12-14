// src/data/codeSnippets.js — illustrative code snippets for algorithm sandbox

export const CODE_TABS = {
  flow: {
    label: 'Flow Matching ODE',
    code: `# Conditional Flow Matching — linear velocity field sampler
# Lipman et al. 2022 / Liu et al. 2022
import torch, torch.nn as nn

class VelocityField(nn.Module):
    """Learnable v_theta(t, x): maps (state, time) -> velocity"""
    def __init__(self, d=256, h=512):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(d + 1, h), nn.SiLU(),
            nn.Linear(h, h),     nn.SiLU(),
            nn.Linear(h, d)
        )
    def forward(self, x, t):
        t_ = t.view(-1, 1).expand(x.shape[0], 1)
        return self.net(torch.cat([x, t_], dim=-1))

def cfm_loss(model, x1, sigma=1e-3):
    """CFM objective: E[||v_theta(xt, t) - (x1 - x0)||^2]"""
    x0 = torch.randn_like(x1)
    t  = torch.rand(x1.shape[0], device=x1.device)
    xt = (1 - t[:, None]) * x0 + t[:, None] * x1
    xt = xt + sigma * torch.randn_like(xt)
    return ((model(xt, t) - (x1 - x0)) ** 2).mean()

@torch.no_grad()
def sample(model, shape, steps=20):
    x, dt = torch.randn(shape), 1.0 / steps
    for i in range(steps):
        t = torch.full((shape[0],), i * dt)
        x = x + model(x, t) * dt
    return x`,
    output: `[SIMULATION] Conditional Flow Matching (illustrative PyTorch loop)
- Probability path: linear OT interpolation x_t = (1-t)x_0 + t*x_1
- Solver: fixed-step Euler / Midpoint / RK4 ODE integration
- See repository: github.com/tahamajs/Deep_Generative_models_course`
  },

  grpo: {
    label: 'GRPO Objective',
    code: `# Group Relative Policy Optimization (GRPO)
# Critic-free group-normalized advantage estimation
import torch, torch.nn.functional as F

def compute_rewards(responses, ground_truths):
    """Exact match + format verification signal."""
    rewards = []
    for resp, gt in zip(responses, ground_truths):
        correct = float(gt.strip() in resp)
        fmt_ok  = float("\\\\boxed{" in resp)
        rewards.append(0.8 * correct + 0.2 * fmt_ok)
    return torch.tensor(rewards)

def grpo_loss(model, ref_model, input_ids, rewards,
              clip_eps=0.20, kl_coeff=0.04, G=8):
    with torch.no_grad():
        ref_lp = ref_model(input_ids).log_softmax(-1)
    lp    = model(input_ids).log_softmax(-1)
    ratio = (lp - ref_lp).exp()

    mean = rewards.view(-1, G).mean(1, keepdim=True).repeat_interleave(G)
    std  = rewards.view(-1, G).std(1, keepdim=True).repeat_interleave(G) + 1e-8
    adv  = (rewards.view(-1, 1) - mean) / std

    surr = torch.min(ratio * adv, torch.clamp(ratio, 1 - clip_eps, 1 + clip_eps) * adv)
    kl   = F.kl_div(lp, ref_lp.exp(), reduction='batchmean')
    return -surr.mean() + kl_coeff * kl`,
    output: `[SIMULATION] Group Relative Policy Optimization
- Eliminates critic value network via intra-group baseline normalization
- Hyperparameters: G rollouts, PPO clip_eps, KL penalty beta
- See repository: github.com/tahamajs/FineTuning-4B-LLM-GSM8k-GRPO-SFT`
  },

  cuda: {
    label: 'CUDA Warp Reduce',
    code: `// Warp-level tree reduction using __shfl_xor_sync
#include <cuda_runtime.h>
#define WARP 32

__device__ __forceinline__ float warp_sum(float v) {
    #pragma unroll
    for (int d = WARP / 2; d > 0; d >>= 1)
        v += __shfl_xor_sync(0xFFFFFFFF, v, d);
    return v;
}

__global__ void scale_and_reduce(
    const float* __restrict__ x,
    float*       __restrict__ out,
    const int n, const float scale
) {
    const int idx = blockIdx.x * blockDim.x + threadIdx.x;
    float v = (idx < n) ? x[idx] * scale : 0.0f;
    v = warp_sum(v);
    if ((threadIdx.x & (WARP - 1)) == 0)
        atomicAdd(out, v);
}`,
    output: `[KERNEL] Shuffle-based warp reduction pattern
- Uses register-to-register __shfl_xor_sync across 32-thread warps
- Avoids shared-memory bank conflicts within each warp
- Reduces block atomic contention by 32x`
  },

  svd: {
    label: 'SVD Linear Attention',
    code: `# Sub-quadratic linear attention with low-rank feature map
import torch, torch.nn as nn, torch.nn.functional as F

class SVDLinearAttention(nn.Module):
    def __init__(self, d=512, heads=8, rank=64):
        super().__init__()
        self.h, self.r, self.dh = heads, rank, d // heads
        self.Wq = nn.Linear(d, d, bias=False)
        self.Wk = nn.Linear(d, d, bias=False)
        self.Wv = nn.Linear(d, d, bias=False)
        self.Wo = nn.Linear(d, d, bias=False)
        self.U  = nn.Parameter(torch.randn(heads, self.dh, rank) * 0.02)
        self.S  = nn.Parameter(torch.ones(heads, rank))

    def forward(self, x):
        B, N, D = x.shape
        def reshape(t): return t.view(B, N, self.h, self.dh).transpose(1, 2)
        Q, K, V = reshape(self.Wq(x)), reshape(self.Wk(x)), reshape(self.Wv(x))
        S_ = self.S.unsqueeze(0).unsqueeze(2)
        phi_Q = F.elu(Q @ self.U) * S_ + 1.0
        phi_K = F.elu(K @ self.U) * S_ + 1.0
        KV  = phi_K.transpose(-2, -1) @ V
        out = (phi_Q @ KV) / (phi_Q @ phi_K.sum(-2, keepdim=True).transpose(-2, -1) + 1e-6)
        return self.Wo(out.transpose(1, 2).reshape(B, N, D))`,
    output: `[COMPLEXITY] Standard softmax: O(N^2 * d_h) vs Linear SVD: O(N * r * d_h)
- Re-associates computation as phi(Q) * (phi(K)^T * V) without materializing NxN attention map
- See repository: github.com/tahamajs/NeuralOps`
  },

  unlearning: {
    label: 'Null-Space Projection',
    code: `# Machine Unlearning / Subspace Projection Sketch
import torch

def erase_concept_subspace(model_weights, concept_vectors, thresh=0.1):
    """
    Project linear weights onto orthogonal complement of top-k concept directions:
    W_clean = W (I - U_k U_k^T)
    """
    U, S, _ = torch.linalg.svd(concept_vectors, full_matrices=False)
    k = max(1, int((S > thresh).sum().item()))
    U_k = U[:, :k]
    P_null = torch.eye(model_weights.shape[1], device=model_weights.device) - U_k @ U_k.T
    return model_weights @ P_null`,
    output: `[PROJECTION] Orthogonal complement projection P_null = I - U_k U_k^T
- Suppresses sensitivity along dominant singular vectors of forget subspace
- Companion coursework: github.com/tahamajs/Trustworthy_AI_Course_Assignments`
  },

  iit: {
    label: 'IIT Φ Formulation',
    code: `# Integrated Information (IIT) partitioning conceptual formulation
import numpy as np

def effective_information_entropy(dist):
    p = np.asarray(dist, dtype=float)
    p = p / (p.sum() + 1e-12)
    return float(-np.sum(p * np.log2(p + 1e-12)))

def compute_partition_gap(whole_ei, part_a_ei, part_b_ei):
    return max(0.0, whole_ei - (part_a_ei + part_b_ei))`,
    output: `[CONCEPTUAL] Integrated Information comparison
- Evaluates irreducible whole-vs-partitioned mutual dependence
- Related essays published on hooshaai.substack.com`
  }
};
