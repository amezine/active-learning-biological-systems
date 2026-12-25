# Chapter 2. Parametric identification of dynamical systems {#chap-Identification}

<div class="epigraph">

*"All models are wrong, but some are useful."*

George Box

</div>

## 2.1 Positioning the problem of parametric estimation of ODEs from partial observations

In the case of the identification of gene regulatory networks, it is not possible to acquire measurements of gene expression and measurements of protein concentrations simultaneously. Parameter estimation must therefore be carried out from partial observations. The classical framework of ODE estimation by ordinary least squares does not apply. The estimation problem can, however, be described within the framework of the estimation of state-space models ([Ghahramani, 1998](bibliography.md#ref-Ghahramani1998)).

### 2.1.1 State-space model

A state-space model is a model with a continuous hidden state. Some state variables of the system are hidden and represented in the model by a vector $`\mathbf{x}`$ called the latent state. It is generally described by two types of equations: an evolution equation of the hidden state of the system, represented by [Equation (2.1)](#eq-ssm_evolution1), and an observation equation, described by [Equation (2.2)](#eq-ssm_observation). Let $`t_1,\dots,t_K`$ be an ordered sequence of distinct observation times.

<div class="equation" id="eq-ssm_evolution1">

```math
\mathbf{x}(t_{k+1})= F(\mathbf{x}(t_{k})) + \mathbf{w}_{k},
\tag{2.1}
```

</div>

where $`F`$ is a function from $`\mathbb{R}^d`$ to $`\mathbb{R}^d`$ and $`\mathbf{w}_k`$ for $`k=1, ..., K`$ is a sequence of realizations of random variables representing the intrinsic noise, assumed to be additive.

<div class="equation" id="eq-ssm_observation">

```math
\mathbf{y}(t_k) = h(\mathbf{x}(t_k),t_k) + \epsilon_k, \forall t_1 < t_2, \ldots, t_K \enspace .
\tag{2.2}
```

</div>

where $`\epsilon_k`$ for $`k=1, ..., K`$ is a sequence of realizations of random variables representing the observation noise, assumed to be additive.

### 2.1.2 State-space model for ODEs

Consider the system of ordinary differential equations defined by the following equation:

<div class="equation" id="eq-ssm_evolution">

```math
\begin{aligned}
      \bf \dot{\mathbf{x}}(t)   &= f(\mathbf{x}(t),\mathbf{u}(t),\boldsymbol{\theta},t) \\
       \mathbf{x}(t_0) &= \mathbf{x}_0 \enspace .
   \end{aligned}
\tag{2.3}
```

</div>

The function $`f`$ is a deterministic function that captures the relations between the variables of the system $`\mathbf{x}`$, the parameters $`\boldsymbol{\theta}`$ and the control variables $`\mathbf{u}`$ of the system. The vector $`\mathbf{x}_0`$ represents the initial state of the system at a given time $`t_0`$.

For the general observation model presented in [(2.2)](#eq-ssm_observation), the ODE model can be presented in a form that is completely discretized in time, as proposed by Quach et al. ([2007](bibliography.md#ref-quach2007)). The two equations [(2.3)](#eq-ssm_evolution) and [(2.2)](#eq-ssm_observation) above are then written:

<div class="equation" id="eq-ssm">

```math
\begin{aligned}
\mathbf{x}(t_0) &=  \mathbf{x}_0 \\
\mathbf{x}(t_{k+1})&=  \mathbf{x}(t_{0}) + \int_{t_0}^{t_{k+1}} f(\mathbf{x}(\tau), \mathbf{u}(\tau),\boldsymbol{\theta},\tau) d\tau \\
\mathbf{y}(t_k) &=  h(\mathbf{x}(t_k),t_k) + \epsilon_k, \forall t_1 < t_2, \ldots, t_K .
\end{aligned} \tag{2.4}
```

</div>

The integration makes it possible to consider time points that may be irregularly spaced.

The general problem of identifying a partially observed dynamical system, modeled by ordinary differential equations (ODEs), consists in estimating both the parameters and the hidden states from partial observations of the system.

## 2.2 Methods for estimating the parameters of a state-space model from partial observations

It was within the framework of discrete-time quantitative models that methods for estimating the parameters and hidden states from partial observations were first developed. Before describing an algorithm for estimating a nonlinear model such as the one described above, we recall the principles of filtering, prediction and smoothing used to estimate the hidden states of a linear state-space model ([Kalman, 1960](bibliography.md#ref-kalman1960)).

- **Filtering.** Given the $`k+1`$ observations $`\mathbf{y}_{0:k}`$, the aim is to estimate the probability density $`p(\mathbf{x}_k|\mathbf{y}_{0:k})`$ (assuming that it exists). In other words, the present state is estimated from past observations.
- **Prediction.** We seek to predict the probability $`p(\mathbf{x}_{k+1}| \mathbf{y}_{0:k})`$ from the previous observations $`\mathbf{y}_{0:k}`$. That is, the future state is estimated from past observations.
- **Smoothing.** This time we consider a set of $`K(\geq k)`$ observations and want to estimate the hidden state at time $`t_k`$, $`p(\mathbf{x}_k|\mathbf{y}_{0:K})`$. In this case, the state of the system at time $`t_k`$ is estimated from all the earlier observations $`\mathbf{y}_{0:k-1}`$ and later observations $`\mathbf{y}_{k:K}`$.

### 2.2.1 Kalman filter

At time $`t_k`$, we write $`\mathbf{x}(t_k)=\mathbf{x}_{k}`$. The parameters of the model are the matrices $`\mathbf{A}`$, $`\mathbf{B}`$ and $`\mathbf{H}`$ as well as the parameters of the two noises $`\mathbf{w}_k`$ and $`\mathbf{v}_k`$. The model is defined by the following two equations:

<div class="equation">

```math
\begin{aligned}
        \mathbf{x}_{k+1} &= \mathbf{A}\cdot\mathbf{x}_k + \mathbf{B}\cdot\mathbf{u}_k + \mathbf{w}_k\\
        \mathbf{y}_{k} &= \mathbf{H}\cdot\mathbf{x}_k + \mathbf{v}_k
    \end{aligned}
\tag{2.5}
```

</div>

Note that the noises $`\mathbf{w}_k`$ and $`\mathbf{v}_k`$ are assumed to be Gaussian. [Figure 2.1](#fig-state_space_model) presents the graphical model of this linear system.

<figure id="fig-state_space_model">

![Linear model of the Kalman filter](images/state_space_model.svg)

<figcaption>

**Figure 2.1.** Linear model of the Kalman filter. Source: [TeXample](http://www.texample.net/tikz/examples/kalman-filter/)[^ch2-kalmanfig].

</figcaption>
</figure>

The filtering task consists, given a set $`\mathbf{y}_{0:k}`$ of $`k+1`$ observations, in recovering the hidden information $`\mathbf{x}_k`$.

#### a. Linear Gaussian case

The Kalman filtering algorithm consists of two alternating steps called **prediction** and **update**.

In the Kalman filter, the noise $`\mathbf{w}_k`$ is assumed to be Gaussian, and therefore the random variable $`\mathbf{x}_{k}`$ also follows a Gaussian distribution. The state of the model at each time $`t_k`$ is then entirely characterized by the first two moments, the expectation $`\mathbf{x}_k`$ and the covariance $`\mathbf{\Sigma}_k`$.

**Prediction.** The state of the system at time $`k`$ is propagated over one iteration using the evolution model to predict the state at the next time. The update of the covariance matrix is given in closed form.

<div class="equation">

```math
\begin{aligned}
\hat{\mathbf{x}}_{k+1|k} &= \mathbf{A}\mathbf{x}_k + \mathbf{B}\mathbf{u}_k\\
\hat{\mathbf{\Sigma}}_{k+1|k} &= \mathbf{A} \mathbf{\Sigma}_k \mathbf{A}^\mathsf{T} + \mathbf{Q}_k
\end{aligned}
\tag{2.6}
```

</div>

**Update.** This phase serves to correct the prediction of the state of the system from the observations.

<div class="equation">

```math
\begin{aligned}
    \boldsymbol{\mathcal{K}} &= \hat{\mathbf{\Sigma}}_{k+1|k}\mathbf{H}^\mathsf{T} (\mathbf{H} \hat{\mathbf{\Sigma}_k} \mathbf{H}^\mathsf{T} + \mathbf{R}_k)^{-1} \\
    \mathbf{x}_{k+1} &= \hat{\mathbf{x}}_{k+1|k} + \boldsymbol{\mathcal{K}} (\mathbf{y}_k - \mathbf{H}\hat{\mathbf{x}}_{k+1|k}) \\
    \mathbf{\Sigma}_{k+1} &= (\mathbf{I} - \boldsymbol{\mathcal{K}}_k\mathbf{H}) \hat{\mathbf{\Sigma}}_{k+1|k}
\end{aligned}
\tag{2.7}
```

</div>

The Kalman filter can be seen as a recursive least-squares estimator of the error.

#### b. Nonlinear case

**Extended Kalman filter.** Since the classical Kalman filter is not designed to handle nonlinear problems, many variants have been proposed to extend its scope. Anderson et al. ([1979](bibliography.md#ref-anderson1979)) and Anderson and Moore ([2012](bibliography.md#ref-anderson2012)) propose an **E**xtended **K**alman **F**ilter (EKF), which consists in linearizing the nonlinear components ($`f`$ or $`h`$) by Taylor approximation and then applying the classical Kalman filter to the linearized model. The functions of the model no longer need to be linear; they must, however, be differentiable. Given two differentiable functions $`f`$ and $`h`$, their associated Jacobians are given by equations [(2.8)](#eq-ekf_jacobian):

<div class="equation" id="eq-ekf_jacobian">

```math
\begin{aligned}
    \mathbf{A}_k&=\left.\frac{\partial f}{\partial \mathbf{x}}\right|_{\hat{\mathbf{x}}_{k-1|k-1}, \mathbf{u}_k}\\
    \mathbf{H}_k&=\left.\frac{\partial h}{\partial \mathbf{x}}\right|_{\hat{\mathbf{x}}_{k|k-1}}
\end{aligned}
\tag{2.8}
```

</div>

Unfortunately, in practice, the nonlinearity of some models makes the approximation used by EKF too coarse, since it can lead to divergence. This is why other alternative solutions have been proposed.

**Unscented Kalman filter.** The unscented Kalman filter (UKF) is an alternative to EKF for applying the Kalman filter to strongly nonlinear problems. Instead of linearizing the model, Julier and Uhlmann ([1997](bibliography.md#ref-julier1997)) propose to linearize the Gaussian distribution using a finite number of points to which weights are assigned. This set of weighted points, also called *sigma points* [(2.9)](#eq-sigma_points), is constructed in such a way that the statistical properties (expectation and variance) of the original distribution are preserved. Given the random variable $`X\in\mathbb{R}^L`$, with expectation $`\overline{\mathbf{x}}`$ and covariance $`\mathbf{\Sigma}_\mathcal{X}`$, UKF creates a sample of $`2L+1`$ sigma points distributed according to [Equation (2.9)](#eq-sigma_points):

<div class="equation" id="eq-sigma_points">

```math
\begin{aligned}
    \mathcal{X}_0 &= \overline{\mathbf{x}}\\
    \mathcal{X}_i &= \overline{\mathbf{x}} + \left( \sqrt{(\lambda + L)\mathbf{\Sigma}_\mathcal{X}}\right)_i  \text{, }\forall i = 1\dots L\\
    \mathcal{X}_i &= \overline{\mathbf{x}} - \left( \sqrt{(\lambda + L )\mathbf{\Sigma}_\mathcal{X}}\right)_{i-L}  \text{, }\forall i = L+1\dots 2L\\
    \text{with } \lambda &= \alpha^2(L+\kappa) - L
\end{aligned}
\tag{2.9}
```

</div>

<div class="correction" id="corr-2">

> **Erratum**
>
> **Correction 2 (not in the original).**
> In the third line, for $`i = L+1\dots 2L`$, the original has a plus sign. It is now a minus sign: the sigma points are placed symmetrically on both sides of the mean, as written with $`\pm`$ in Algorithm 1.
>
> See the [list of corrections](corrections.md#c2).

</div>

where the term $`\left( \sqrt{(\lambda + L)\mathbf{\Sigma}_\mathcal{X}}\right)_i`$ corresponds to the $`i`$-th column of the matrix $`\sqrt{(\lambda + L)\mathbf{\Sigma}_\mathcal{X}}`$, the parameters $`\lambda`$ and $`\kappa`$ are scaling factors, and the parameter $`\alpha`$ is used to control the spread of the sigma points around the expectation $`\overline{\mathbf{x}}`$.

Each sigma point $`\mathcal{X}_i`$ is assigned a weight $`\omega_i^{(E)}`$ determined by the following equations:

<div class="equation" id="eq-weights">

```math
\begin{aligned}
    \omega^{(E)}_0 &= \frac{\lambda}{L + \lambda}\\
    \omega^{(C)}_0 &= \frac{\lambda}{L + \lambda} + (1 - \alpha^2 + \beta)\\
    \omega^{(E)}_i &= \omega^{(C)}_i = \frac{1}{2(L + \lambda)} \text{, }\forall i=1\dots 2L
\end{aligned}
\tag{2.10}
```

</div>

Each sigma point $`\mathcal{X}_i`$ is *propagated* through the nonlinear function $`f`$ to construct the images $`\mathcal{Y}_i`$. We thus obtain:

<div class="equation">

```math
\mathcal{Y}_i = f(\mathcal{X}_i), \forall i=0,\dots,2L
\tag{2.11}
```

</div>

#### c. Parameter estimation

So far, we have described a method that essentially consists in estimating the hidden states. However, we are also interested in estimating the parameters of the model. To take these parameters into account, the trick is to consider the parameter vector $`\boldsymbol{\theta}`$ as part of the hidden states. To do so, the invariance of the parameters is expressed by the following evolution equation, in the case of a discrete-time model:

<div class="equation">

```math
\boldsymbol{\theta}_{k} = \boldsymbol{\theta}_{k-1} \text{, }\forall k
\tag{2.12}
```

</div>

or, in the case of a continuous-time evolution model:

<div class="equation">

```math
\dot{\boldsymbol{\theta}}(t) = 0 \text{, }\forall t
\tag{2.13}
```

</div>

We then return to the standard case by artificially defining an *augmented variable* $`\mathbf{x}^a=\left[\boldsymbol{\theta},\mathbf{x}\right]`$, incorporating the parameters into the vector of hidden states. This approach was used, for example, by Quach et al. ([2007](bibliography.md#ref-quach2007)) and d’Alché-Buc and Brunel ([2009](bibliography.md#ref-dalche2009)), for problems similar in nature to those we address in the following part.

[Algorithm 1](#alg-ukf) describes the UKF procedure in its form dedicated to parameter estimation.

<div class="algorithm" id="alg-ukf">

**Algorithm 1.** UKF: Unscented Kalman filter for parameter estimation ([Wan et al., 2000](bibliography.md#ref-wan2000))

- <em class="comment">// Initialization</em>
- $`\hat{\mathbf{x}}_0 = \mathbb{E}_{}\left[\mathbf{x}_0\right]`$
- $`\mathbf{\Sigma}_0=\mathbb{E}_{}\left[(\mathbf{x}_0-\hat{\mathbf{x}}_0).(\mathbf{x}_0-\hat{\mathbf{x}}_0)^T\right]`$
- $`\hat{\mathbf{x}}_0^a=\mathbb{E}_{}\left[\mathbf{x}_0\right]=\left[\hat{\mathbf{x}}_0^T,\boldsymbol{\theta}_0\right]^T`$
- $`\mathbf{\Sigma}_0^a=\mathbb{E}_{}\left[(\mathbf{x}_0^a-\hat{\mathbf{x}}^a_0).(\mathbf{x}_0^a-\hat{\mathbf{x}}^a_0)^T\right]=\begin{pmatrix}\mathbf{\Sigma}^\mathbf{x}_0 & 0 \\ 0 & \mathbf{\Sigma}^{\boldsymbol{\theta}}_0\end{pmatrix}`$
- **foreach** $`t_k \in T`$ **do**
  - $`\mathbf{\mathcal{X}}^{a}_{k-1}=\left[\hat{\mathbf{x}}_0^a, \hat{\mathbf{x}}_0^a \pm \sqrt{(\lambda + L)\mathbf{\Sigma}^a_{k-1}}\right]`$ <em class="comment">// Computation of the sigma points</em>
  - <em class="comment">// Prediction step</em>
  - $`\mathbf{\mathcal{X}}^{x}_{k|k-1}=f(\mathbf{\mathcal{X}}^{x}_{k-1}, \mathbf{u}, t_k, \mathbf{\mathcal{X}}^{\boldsymbol{\theta}}_{k-1})`$
  - $`\hat{\mathbf{x}}^{-}_k =\sum_{i=0}^{2L} \omega_i^{(E)}\mathbf{\mathcal{X}}^{x}_{i,k|k-1}`$
  - $`\mathbf{\Sigma}^-_k = \sum_{i=0}^{2L} \omega_i^{(C)} \left[\mathbf{\mathcal{X}}^{x}_{i,k|k-1} - \hat{\mathbf{x}}^{-}_k\right] \left[\mathbf{\mathcal{X}}^{x}_{i,k|k-1} - \hat{\mathbf{x}}^{-}_k\right]^T`$
  - $`\mathcal{Y}_{y|y-1} = h(\mathbf{\mathcal{X}}^x_{k|k-1})`$
  - $`\hat{\mathbf{y}}^-_k = \sum_{i=0}^{2L} \omega_i^{(E)}\mathcal{Y}_{i,y|y-1}`$
  - <em class="comment">// Update step</em>
  - $`\mathbf{\Sigma}_{\widetilde{\mathbf{y}}_k\widetilde{\mathbf{y}}_k} = \sum_{i=0}^{2L} \omega_i^{(C)}\left[\mathcal{Y}_{i,y|y-1} - \hat{\mathbf{y}}^-_k\right]\left[\mathcal{Y}_{i,y|y-1} - \hat{\mathbf{y}}^-_k\right]^T + R_k`$
  - $`\mathbf{\Sigma}_{\mathbf{x}_k\mathbf{y}_k} = \sum_{i=0}^{2L} \omega_i^{(C)}\left[\mathcal{X}_{i,y|y-1} - \hat{\mathbf{x}}^-_k\right]\left[\mathcal{Y}_{i,y|y-1} - \hat{\mathbf{y}}^-_k\right]^T`$
  - $`\boldsymbol{\mathcal{K}} = \mathbf{\Sigma}_{\mathbf{x}_k\mathbf{y}_k}\mathbf{\Sigma}^-_{\widetilde{\mathbf{y}}_k\widetilde{\mathbf{y}}_k}`$ <em class="comment">// Computation of the Kalman gain</em>
  - $`\hat{\mathbf{x}}_k = \hat{\mathbf{x}}^{-}_k + \boldsymbol{\mathcal{K}}(\hat{\mathbf{y}}_k - \hat{\mathbf{y}}^-_k)`$
  - $`\mathbf{\Sigma}_k = \mathbf{\Sigma}_k^- - \boldsymbol{\mathcal{K}} \mathbf{\Sigma}_{\widetilde{\mathbf{y}}_k\widetilde{\mathbf{y}}_k}\boldsymbol{\mathcal{K}}^\mathsf{T}`$

</div>

### 2.2.2 Optimization algorithms {#sec-optimisation}

Parameter estimation can also be solved by means of a generic optimization algorithm. It suffices to define an appropriate objective function and to apply a suitable optimization algorithm. For example, by applying the $`\mathcal{X}^2`$ statistic to the output of the given state-space model [(2.4)](#eq-ssm) on the data set $`\mathbf{Y} = \mathbf{y}_{0:K}`$, we can construct the objective function:

<div class="equation" id="eq-chi2_ssm">

```math
\boldsymbol{\theta}^* = \operatorname*{argmin}_{\boldsymbol{\theta}\in\mathbb{R}^d} \sum_{k=0}^K\left(h(\mathbf{x}_k(\boldsymbol{\theta}),t_k) - \mathbf{y}_k\right)^\mathsf{T}\mathbf{\Sigma}_k^{-1}\left(h(\mathbf{x}_k(\boldsymbol{\theta}),t_k) - \mathbf{y}_k\right)
\tag{2.14}
```

</div>

We now present two optimization methods, one local and one global, suited to our type of problem.

#### a. Nelder-Mead

The Nelder-Mead algorithm is a nonlinear local optimization heuristic, first presented by Nelder and Mead ([1965](bibliography.md#ref-nelder1965)). The algorithm works from a simplex to which several transformations are applied: *contraction*, *expansion* and *shrink* (see the example of [Figure 2.2](#fig-simplex) for $`d=2`$).

More precisely, the algorithm can be broken down into a number of operations described below:

<ol start="0">
<li>Given $<code>d</code>$, the dimension of the search space, form the simplex consisting of the $<code>d+1</code>$ points $<code>\boldsymbol{\theta}_1,\boldsymbol{\theta}_2,\dots,\boldsymbol{\theta}_{d+1}</code>$.</li>
<li>Evaluate the objective function at these points, then reindex them so as to satisfy $<code>f(\boldsymbol{\theta}_1)\leq f(\boldsymbol{\theta}_2)\leq\dots\leq f(\boldsymbol{\theta}_{d+1})</code>$.</li>
<li>Compute $<code>\boldsymbol{\theta}_m</code>$, the center of gravity of all the points except $<code>\boldsymbol{\theta}_{h} = \boldsymbol{\theta}_{d+1}</code>$.</li>
<li>Compute and evaluate $<code>\boldsymbol{\theta}_r=\boldsymbol{\theta}_m+\alpha(\boldsymbol{\theta}_m-\boldsymbol{\theta}_h)</code>$, a <em>reflection</em> of $<code>\boldsymbol{\theta}_h</code>$ with respect to $<code>\boldsymbol{\theta}_m</code>$.
<ol type="a">
<li>If $<code>f(\boldsymbol{\theta}_r) &lt; f(\boldsymbol{\theta}_d)</code>$, compute the <em>expansion</em> point $<code>\boldsymbol{\theta}_e = \boldsymbol{\theta}_m + \gamma(\boldsymbol{\theta}_r-\boldsymbol{\theta}_m)</code>$. If $<code>f(\boldsymbol{\theta}_e) &lt; f(\boldsymbol{\theta}_r)</code>$, $<code>\boldsymbol{\theta}_{h}</code>$ is replaced with $<code>\boldsymbol{\theta}_e</code>$; otherwise $<code>\boldsymbol{\theta}_{h}</code>$ is replaced with $<code>\boldsymbol{\theta}_{r}</code>$. Return to step 1.</li>
<li>If $<code>f(\boldsymbol{\theta}_d) &lt; f(\boldsymbol{\theta}_r)</code>$, compute the <em>contraction</em> point $<code>\boldsymbol{\theta}_c = \boldsymbol{\theta}_m + \beta(\boldsymbol{\theta}_{d+1}-\boldsymbol{\theta}_m)</code>$. If $<code>f(\boldsymbol{\theta}_c) &lt; f(\boldsymbol{\theta}_{d})</code>$, replace $<code>\boldsymbol{\theta}_{h}</code>$ with $<code>\boldsymbol{\theta}_c</code>$ and return to step 1; otherwise continue with step 4.</li>
</ol>
</li>
<li>Apply a <em>shrink</em> of the simplex by performing a homothety of ratio $<code>\frac{1}{2}</code>$ and center $<code>\boldsymbol{\theta}_1</code>$ to all the points other than $<code>\boldsymbol{\theta}_1</code>$. Return to step 1.</li>
</ol>

<div class="correction" id="corr-1">

> **Erratum**
>
> **Correction 1 (not in the original).**
> In step 3, the original reads $`\boldsymbol{\theta}_r=\boldsymbol{\theta}_m+\alpha(\boldsymbol{\theta}_m-\boldsymbol{\theta}_r)`$. The last term is now $`\boldsymbol{\theta}_h`$, the point being reflected, as in [Figure 2.2](#fig-simplex) and [Figure 2.3](#fig-nelder_mead).
>
> See the [list of corrections](corrections.md#c1).

</div>

[Figure 2.3](#fig-nelder_mead) summarizes all these operations in the form of a flowchart.

Nelder-Mead has the advantage of being a *derivative-free* method, meaning that the gradient information of the objective function is not needed for the resolution. This is an interesting property for the problems we encounter, in which the gradient is not necessarily computable or turns out to be too complex to compute.

<figure id="fig-simplex">

![Transformations applied by Nelder-Mead to the simplex](images/simplex.svg)

<figcaption>

**Figure 2.2.** Transformations applied by Nelder-Mead to the simplex. The blue nodes represent the points associated with the current simplex. The gray node represents the centroid of the points of the simplex excluding the worst solution. The red and green nodes correspond respectively to the worst and the best current solutions. The yellow nodes are those affected by the homothety.

</figcaption>
</figure>

<figure id="fig-nelder_mead">

![Flowchart of the Nelder-Mead algorithm ](images/nelder_mead.svg)

<figcaption>

**Figure 2.3.** Flowchart of the Nelder-Mead algorithm ([Luersen and Le Riche, 2004](bibliography.md#ref-luersen2004)).

</figcaption>
</figure>

<div class="correction" id="corr-6">

> **Erratum**
>
> **Correction 6 (not in the original).**
> After the test "$`f_c < f_h`$?", "Yes" and "No" are swapped in the original figure. "Yes" now leads to the replacement of $`\boldsymbol{\theta}_h`$ with $`\boldsymbol{\theta}_c`$ and "No" to the shrink step, as in step 3.b of the text.
>
> See the [list of corrections](corrections.md#c6).

</div>

On its own, the Nelder-Mead algorithm can prove inefficient on high-dimensional non-convex problems, especially in the presence of many local *minima*. Although Luersen and Le Riche ([2004](bibliography.md#ref-luersen2004)) proposed an interesting approach aimed at "globalizing" the Nelder-Mead algorithm, we favored an evolutionary algorithm called *scatter search* ([Glover, 1977](bibliography.md#ref-glover1977)), which can be combined with a local optimization algorithm such as Nelder-Mead and which obtains remarkable performance on a set of *benchmarks* ([Villaverde et al., 2015](bibliography.md#ref-villaverde2014bio)) dealing with topics close to those we address.

#### b. Scatter search {#sec-ess}

Scatter search (SS) is a global optimization metaheuristic introduced by Glover ([1977](bibliography.md#ref-glover1977)) in the context of integer linear programming (ILP). The original algorithm consists in maintaining a population of good, diversified solutions (see [Figure 2.4](#fig-ess)), serving as a reference set to guide future explorations. The algorithm relies on 3 operations repeated until a stopping condition is met:

1. Build an initial population of solution vectors, and extract a reference set from its best elements.
2. Generate new points by linearly combining subsets of solutions of the reference set, in such a way that these new points lie inside and outside the convex regions delimited by the reference points.
3. Form a population from the best solutions produced in step 2, which will serve as a new starting point for step 1.

Although it was originally designed for ILP, the SS algorithm offers a framework general enough to allow adaptations to other applications ([Laguna and Martí, 2005](bibliography.md#ref-laguna2005); [Laguna and Martí, 2012](bibliography.md#ref-laguna2012)). As far as we are concerned, Rodriguez-Fernandez et al. ([2006](bibliography.md#ref-rodriguez2006)) proposed SSm (Scatter Search method), an algorithm based on SS that directly addresses the problem of estimating the parameters of the nonlinear dynamical systems encountered in systems biology. At present, the most advanced version is eSS (enhanced Scatter Search), proposed by Egea et al. ([2010](bibliography.md#ref-egea2010y)), which obtains better results thanks to a method for combining subsets based on *path relinking* ([Resende et al., 2010](bibliography.md#ref-resende2010)).

<figure id="fig-ess">

![Flowchart of the scatter search algorithm ](images/ess.svg)

<figcaption>

**Figure 2.4.** Flowchart of the scatter search algorithm ([Rodriguez-Fernandez et al., 2006](bibliography.md#ref-rodriguez2006)).

</figcaption>
</figure>

## 2.3 Introduction to the notions of identifiability of parametric models {#sec-identifiability}

### 2.3.1 Structural identifiability

The question of the identifiability of the parameters of a model whose structure is known aims to determine, in the theoretical case where an infinite number of noise-free observations of the model are available, the existence and uniqueness of a parameter vector that solves the identification problem. It is therefore a necessary prerequisite for identifying the parameters of a model. Walter and Pronzato ([1997](bibliography.md#ref-Walter1997)) define a set of notions that make it possible to characterize the identifiability of parameters. We adopt the following definitions here.

Let $`f`$ be a model with parameter $`\boldsymbol{\theta}`$ that characterizes the response of the system to be identified.

<div class="definition">

**Definition 2.1** (Structural global identifiability).
A parameter $`\boldsymbol{\theta}_{i}`$ is said to be *structurally globally identifiable* if, for almost every $`\boldsymbol{\theta}`$, we have:

<div class="equation">

```math
\forall \hat{\boldsymbol{\theta}}\in\Theta,\ f(\boldsymbol{\theta}) = f(\hat{\boldsymbol{\theta}}) \Longrightarrow \boldsymbol{\theta}_{i} = \hat{\boldsymbol{\theta}_{i}}
```

</div>
</div>

<div class="definition">

**Definition 2.2** (Structural local identifiability).
A parameter $`\boldsymbol{\theta}_{i}`$ is said to be *structurally locally identifiable* if, for almost every $`\boldsymbol{\theta}`$, there exists a neighborhood $`v(\boldsymbol{\theta})`$ of $`\boldsymbol{\theta}`$ such that:

<div class="equation">

```math
\forall \hat{\boldsymbol{\theta}}\in v(\boldsymbol{\theta}),\ f(\boldsymbol{\theta}) = f(\hat{\boldsymbol{\theta}}) \Longrightarrow \boldsymbol{\theta}_{i} =  \hat{\boldsymbol{\theta}_{i}}
```

</div>
</div>

<div class="definition">

**Definition 2.3** (Structural non-identifiability).
A parameter $`\boldsymbol{\theta}_{i}`$ is said to be *structurally non-identifiable* if, for almost every $`\boldsymbol{\theta}`$, there exists no neighborhood $`v(\boldsymbol{\theta})`$ of $`\boldsymbol{\theta}`$ such that:

<div class="equation">

```math
\forall \hat{\boldsymbol{\theta}}\in v(\boldsymbol{\theta}),\ f(\boldsymbol{\theta}) = f(\hat{\boldsymbol{\theta}}) \Longrightarrow \boldsymbol{\theta}_{i} =  \hat{\boldsymbol{\theta}_{i}}
```

</div>
</div>

Finally, a model is said to be identifiable if all its parameters are, and *partially identifiable* if only some of the components of the vector $`\boldsymbol{\theta}`$ are identifiable.

To our knowledge, there is no generic method for studying the structural identifiability of nonlinear dynamical models: the choice of the method to use depends on the form of the model equations. The most commonly used methods rely on Taylor series expansions of the outputs, on generating series, on the *similarity transformation approach* ([Vajda et al., 1989](bibliography.md#ref-vajda1989); [Hengl et al., 2007](bibliography.md#ref-hengl2007)) or on methods from differential algebra. These are described and compared by Chis et al. ([2011](bibliography.md#ref-chis2011)).

### 2.3.2 Practical non-identifiability

Once a parameter or a set of parameters has been determined to be structurally identifiable (at least locally), the question of its practical identifiability arises. Indeed, structural identifiability assumes that the measurements are perfect: with as fine a resolution as desired, acquired over a potentially infinite duration and without any disturbing noise. In reality, this is of course not the case: a parameter may exhibit *practical non-identifiability* caused by practical considerations such as the presence of observation noise or a very limited number of data points. Since it depends on the quantity and quality of the data, a formal definition of practical identifiability is harder to establish than in the case of structural identifiability, which depends only on the model equations.

We adopt here the definition proposed by Raue et al. ([2009](bibliography.md#ref-raue2009)) using confidence intervals, and we present their method for detecting non-identifiabilities based on the profile likelihood, an illustration of which is given in [Figure 2.5](#fig-identifiability). To this end, we place ourselves in the setting of errors distributed according to a zero-mean Gaussian distribution: the likelihood (more precisely its opposite) can be equated with the objective function defined by the least-squares criterion, a minimum of which is reached at the point estimate $`\hat{\boldsymbol{\theta}}`$. The confidence intervals under the assumption of small samples (i.e. non-asymptotic), which are the norm in biology, can then be written:

<div class="equation">

```math
\lbrace  \boldsymbol{\theta},\ \chi^2(\boldsymbol{\theta}) - \chi^2(\hat{\boldsymbol{\theta}}) < q^{\chi^2}(\alpha, df) \rbrace
```

</div>

where $`df= \# \boldsymbol{\theta}`$ for joint confidence intervals (on all the parameters simultaneously) and $`q^{\chi^2}(\alpha, df)`$ is the quantile of the $`\chi^2`$ distribution with $`df`$ degrees of freedom for a chosen risk level $`\alpha`$. The method of Raue et al. ([2009](bibliography.md#ref-raue2009)) relies on the profile likelihood, which is computed, for each parameter $`\boldsymbol{\theta}_i`$ independently, by:

<div class="equation">

```math
\chi^2_{PL} (\boldsymbol{\theta}_i) = \min_{\boldsymbol{\theta}_{-i}} (\chi^2 (\boldsymbol{\theta}))
```

</div>

that is, for each fixed value of $`\boldsymbol{\theta}_i`$, the $`\chi^2`$ criterion is minimized with respect to all the other components of the parameter vector. This function is used to explore the parameter space efficiently in search of regions of structural or practical non-identifiability.

Structural non-identifiabilities ([Figure 2.5](#fig-identifiability) (a)&(b)) manifest themselves through redundant parameterizations, that is, through functional relations between subsets of parameters along which the objective function of the estimation takes constant values. In this case, the confidence interval of a non-identifiable parameter is unbounded on both sides, $`[ -\infty, \infty ]`$. In two dimensions, this means that the response surface of the likelihood takes the form of a "flat valley" extending indefinitely along the corresponding functional relation. The profile likelihood is also constant.

Conversely, a practically identifiable parameter is characterized by an optimum (at least a local one) of the likelihood as well as of the profile likelihood. Its confidence interval is of the form $`[ \sigma^-, \sigma^+]`$ where $`\sigma^-`$ and $`\sigma^+`$ take finite values ([Figure 2.5](#fig-identifiability) (e)&(f)).

Finally, a parameter that is structurally identifiable but not practically identifiable is characterized by a confidence interval that is unbounded on at least one side, that is, of the form $`[ \sigma^-, +\infty]`$ or $`[ -\infty, \sigma^+]`$, even though its likelihood function admits a unique optimum ([Figure 2.5](#fig-identifiability) (c)&(d)). The existence of a unique optimum means that if perfect observations were available, it would be possible to identify the parameter. It would also be possible if a very high risk level were accepted; but this is generally not relevant, especially considering that practical non-identifiability arises from data that are limited in number or of poor quality: we would then rather tend, on the contrary, to raise the threshold $`q^{\chi^2}(\alpha, df)`$, which further reinforces the non-identifiability problem.

<figure id="fig-identifiability" style="--w: 100%">

![Detection of identifiability by the profile likelihood method ](images/identifiability.svg)

<figcaption>

**Figure 2.5.** Detection of identifiability by the profile likelihood method ([Raue et al., 2011](bibliography.md#ref-raue2011)). (a), (c), (e): iso-likelihood curves in a 2-parameter space. (b), (d), (f): profile likelihood for the parameter $`\boldsymbol{\theta}_1`$, with, as a bold line, the threshold used to construct the confidence interval associated with the optimum when it exists.

</figcaption>
</figure>

### 2.3.3 Possible treatments of these identifiability problems

Structural non-identifiability is intrinsically linked to the structure of the model (given the observed variables): the solutions to be adopted to address this problem therefore involve questioning the structure of the model or re-parameterizing it (some methods, such as that of Hengl et al. ([2007](bibliography.md#ref-hengl2007)), make it possible to identify the subsets of parameters that are simultaneously identifiable), or arbitrarily choosing to fix certain parameters at their nominal values. Finally, new observable variables can also be added when this is possible.

On the other hand, if a model has been proven to be structurally identifiable but practical identifiability problems arise, we generally try to resolve them by acquiring additional data points that are well chosen among the observables of the model or obtained with a better resolution.

In each of these two cases, one of the main options to consider is the acquisition of additional data, which must then be chosen judiciously so that they resolve the detected identifiability problems as well as possible.

[^ch2-kalmanfig]: Author: Burkart Lingner. Modified version. License: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
