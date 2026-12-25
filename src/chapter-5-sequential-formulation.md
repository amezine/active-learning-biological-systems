# Chapter 5. Sequential formulation of the design of experiments problem for the estimation of dynamical systems {#chap-eden_formalisation}

<div class="epigraph">

*"An approximate answer to the right question is worth far more than an exact answer to the wrong question."*

John Tukey

</div>

## 5.1 Motivation {#sec-motivation}

We are interested in the sequential design of experiments with the aim of solving the problem of identifying biological networks from observations in the form of time series. To highlight the characteristics of the problem, we introduce the example of a gene regulatory network and of its identification. We follow the rules of the DREAM 6 and 7 competitions for the description of this problem (see details in [Section 7.3](chapter-7-illustration.md#sec-dream)). The structure of the network is assumed to be known and given in the form of a directed graph representing the set of genes and their interactions (activation or inhibition). [Figure 5.1](#fig-toypb) provides a simple example. In this system, gene 1 corresponds to an orphan node of the graph: it is said to be autonomous because it is not influenced by any other gene. It activates the expression of genes 2 and 3. Gene 2 activates itself and inhibits the expression of gene 3.

<figure id="fig-toypb">

![Diagram of a gene regulatory network with 3 genes](images/toypb.svg)

<figcaption>

**Figure 5.1.** Diagram of a gene regulatory network with 3 genes. The blue arrows represent the activation relations; the red lines represent the inhibition relations ([Llamosi et al., 2014](bibliography.md#ref-llamosi2014)).

</figcaption>
</figure>

The evolution of the system is described by a system of ordinary differential equations involving the expression levels of the genes, represented by the variables $`r_{i}`$, and the protein concentration levels, represented by the variables $`p_{i}`$. By applying the Hill formalism (see [Section B.2](appendix-b-kinetic-equations.md#sec-hill_formalism)) and with the help of the regulation graph of [Figure 5.1](#fig-toypb), we deduce the following model for the products of the 3 genes involved in the system:

<div class="equation" id="eq-toypb">

```math
\left\{
  \begin{array}{rcl}
        \dot{r_{1}} & = & \gamma_{1} - k_{r_{1}} \cdot r_{1}\\
        \dot{r_{2}} & = & \gamma_{2} \cdot \left[{\color{#2F6B9A}
        \frac{p_{2}^{h_{{2}{2}}}}{{K_{{2}{2}}}^{h_{{2}{2}}}+p_{2}^{h_{{2}{2}}}}}
    \right] \cdot \left[{\color{#2F6B9A}
        \frac{p_{1}^{h_{{1}{2}}}}{{K_{{1}{2}}}^{h_{{1}{2}}}+p_{1}^{h_{{1}{2}}}}}
    \right] - k_{r_{2}} \cdot r_{2} \\
        \dot{r_{3}} & = & \gamma_{3} \cdot \left[{\color{#2F6B9A}
        \frac{p_{1}^{h_{{1}{3}}}}{{K_{{1}{3}}}^{h_{{1}{3}}}+p_{1}^{h_{{1}{3}}}}}
    \right] \cdot \left[{\color{#B0483A}
        \frac{{K_{{2}{3}}}^{h_{{2}{3}}}}{{K_{{2}{3}}}^{h_{{2}{3}}}+p_{2}^{h_{{2}{3}}}}}
    \right] - k_{r_{3}} \cdot r_{3} \\
        \dot{p_{1}} & = & \rho_{1} \cdot r_{1} - k_{p_{1}} \cdot p_{1}\\
        \dot{p_{2}} & = & \rho_{2} \cdot r_{2} - k_{p_{2}} \cdot p_{2}\\
        \dot{p_{3}} & = & \rho_{3} \cdot r_{3} - k_{p_{3}} \cdot p_{3}
    \end{array}
    \right.
\tag{5.1}
```

</div>

<div class="correction" id="corr-3a">

> **Erratum**
>
> **Correction 3 (not in the original).**
> In the equation of $`\dot{r_3}`$, the inhibition term (in red) of the original is $`\frac{K_{13}^{h_{13}}}{K_{13}^{h_{13}}+p_{1}^{h_{13}}}`$, which makes gene 1 the inhibitor of gene 3. It is now $`\frac{K_{23}^{h_{23}}}{K_{23}^{h_{23}}+p_{2}^{h_{23}}}`$, because the text and [Figure 5.1](#fig-toypb) both state that gene 2 inhibits gene 3.
>
> See the [list of corrections](corrections.md#c3).

</div>

Or, in general form:

<div class="equation" id="eq-ode">

```math
\left\{
  \begin{array}{rcl}
        \dot{\mathbf{x}}(t) & = & f(\mathbf{x},\boldsymbol{\theta},t)\\
        \mathbf{x}(t_0)     & = & \mathbf{x}_0
    \end{array}
    \right.
\tag{5.2}
```

</div>

where $`\mathbf{x}= [r_{1},\ldots,r_{d},p_{1},\ldots,p_{d}]^\mathsf{T}`$ is the state vector of the system, of size $`2 d`$, with $`d`$ representing the number of genes, and $`\boldsymbol{\theta}^\mathsf{T}=[\boldsymbol{\theta}_{i=1\dots p}]`$ is the vector of parameters to be estimated. The initial state $`\mathbf{x}_0 = \mathbf{x}(t=t_0)`$ is assumed to be known. As in the work of Quach et al. ([2007](bibliography.md#ref-quach2007)) presented in [Chapter 2](chapter-2-parametric-identification.md#chap-Identification), it is preferable to consider the continuous model in its integral form, so as to obtain the states at each observation time $`t_k`$, with $`k`$ varying from 0 to $`K`$:

<div class="equation" id="eq-espace_etats">

```math
\mathbf{x}(t_k) = \mathbf{x}(t_{k-1})+ \int_{t_{k-1}}^{t_{k}} f(\mathbf{x},\boldsymbol{\theta}, \tau)d\tau
\tag{5.3}
```

</div>

The state of the system is partially observed at these $`K+1`$ times $`t_0,\dots, t_{K}`$: typically, unless otherwise stated, only the expression levels of the genes are measured. We denote by $`\mathbf{y}`$ the observation vector, which is defined according to the following observation model:

<div class="equation" id="eq-observation">

```math
\mathbf{y}(t_k) = h(\mathbf{x}, t_k) + \boldsymbol{\epsilon}_k\text{, } \forall k=0\dots K
\tag{5.4}
```

</div>

where $`h:\mathbb{R}^{2d} \times \mathbb{R} \mapsto\mathbb{R}^m`$ is the observation function (here, a projection) and $`\boldsymbol{\epsilon}_k`$ is a realization of a zero-mean Gaussian noise of known variance $`\mathcal{N}(\mathbf{0}_m,(\mathbf{I}_m\cdot\boldsymbol{\sigma}_k)^2)`$. We denote by $`\boldsymbol{\sigma}_{0:K}\in\mathbb{R}^{m}`$ the set of the $`K+1`$ vectors containing the standard deviations of the noise along each direction and at each time $`t_k`$. Finally, we denote by $`\mathbf{\Sigma}_k^\mathcal{Y} = (\mathbf{I}_m\cdot\boldsymbol{\sigma}_k)^2`$ the covariance matrix of the measurement noise at time $`t_k`$.

As we saw in [Chapter 2](chapter-2-parametric-identification.md#chap-Identification), estimating the parameters of this model and its hidden states with satisfactory precision is a difficult problem, because of non-identifiability issues. To solve such a problem, additional observations can be acquired that make it possible to remove the uncertainties linked to this non-identifiability. Perturbing the biological system, for example by inactivating a gene, yields very informative data that tell us about the behavior of the network in the absence of the potentially regulatory activity of the targeted gene. Such a perturbation is common in genetics and is called a *knock-out*. It is also possible to observe the behavior of the network under the influence of many other types of perturbations (see [Section C.1](appendix-c-biological-experimentation.md#sec-techniques) and [Section C.2](appendix-c-biological-experimentation.md#sec-perturbations)). Choosing the perturbations that lead to the best estimates of the parameters of a gene regulatory network model is the primary motivation of this thesis and of the international DREAM 6 and 7 competitions.

To take advantage of the data observed under the influence of the chosen perturbations, we need to modify the model [(5.2)](#eq-ode) so that it can account for these perturbations. The new model will allow us not only to simulate the behavior of the perturbed system but also to exploit several sets of observations, each corresponding to a basal condition or to a perturbation. As is usual, we model a perturbation by introducing a control variable, $`\mathbf{u}(t)`$. We give here an example for a *knock-out* perturbation which, when applied to the target gene $`i`$, consists in canceling its expression and the production of the corresponding protein. We define the control variable $`\mathbf{u}^{ko}(t)`$ at time $`t \geq 0`$ associated with the *knock-out* perturbations. To target $`i`$, we impose $`\mathbf{u}^{ko}(t) = \mathbf{u}^{ko,i}(t)`$, with, for all $`t \geq 0`$: $`u^{ko,i}_i(t) = 0`$ and $`u^{ko,i}_j(t) =1,\forall j \neq i`$. We thus have $`d`$ control variables dedicated to each of the possible *knock-outs*, each being associated with a target gene. When no gene is targeted by the knock-out, we set: $`\forall t \geq 0, \mathbf{u}^{ko}(t) = \mathbf{1} \in \mathbb{R}^d`$. Returning to the system of differential equations [(5.1)](#eq-toypb), we obtain:

<div class="equation">

```math
\left\{
  \begin{array}{rcl}
        \dot{r_{1}} & = & u_1^{ko}.\gamma_{1} - k_{r_{1}}.r_{1}\\
        \dot{p_{1}} & = & u_1^{ko}.\rho_{1}.r_{1} - k_{p_{1}}.p_{1}\\
        \dot{r_{2}} & = & u_2^{ko}.\gamma_{2}.\left[{\color{#2F6B9A}
        \frac{p_{2}^{h_{{2}{2}}}}{{K_{{2}{2}}}^{h_{{2}{2}}}+p_{2}^{h_{{2}{2}}}}}
    \right].\left[{\color{#2F6B9A}
        \frac{p_{1}^{h_{{1}{2}}}}{{K_{{1}{2}}}^{h_{{1}{2}}}+p_{1}^{h_{{1}{2}}}}}
    \right] - k_{r_{2}}.r_{2} \\
        \dot{p_{2}} & = & u_2^{ko}.\rho_{2}.r_{2} - k_{p_{2}}.p_{2}\\
        \dot{r_{3}} & = & u_3^{ko}.\gamma_{3}.\left[{\color{#2F6B9A}
        \frac{p_{1}^{h_{{1}{3}}}}{{K_{{1}{3}}}^{h_{{1}{3}}}+p_{1}^{h_{{1}{3}}}}}
    \right].\left[{\color{#B0483A}
        \frac{{K_{{2}{3}}}^{h_{{2}{3}}}}{{K_{{2}{3}}}^{h_{{2}{3}}}+p_{2}^{h_{{2}{3}}}}}
    \right] - k_{r_{3}}.r_{3}\\
        \dot{p_{3}} & = & u_3^{ko}.\rho_{3}.r_{3} - k_{p_{3}}.p_{3}\\
    \end{array}
    \right.
\tag{5.5}
```

</div>

<div class="correction" id="corr-3b">

> **Erratum**
>
> **Correction 3 (not in the original).**
> As in [(5.1)](#eq-toypb), the inhibition term of $`\dot{r_3}`$ now depends on $`p_2`$, $`K_{23}`$ and $`h_{23}`$. The original has $`p_1`$, $`K_{13}`$ and $`h_{13}`$.
>
> See the [list of corrections](corrections.md#c3).

</div>

<div class="correction" id="corr-8">

> **Erratum**
>
> **Correction 8 (not in the original).**
> In the paragraph before (5.5), for the case where no gene is targeted, the original sets $`\mathbf{u}^{ko}(t) = 0`$. It is now $`\mathbf{u}^{ko}(t) = \mathbf{1}`$ (all the components equal to 1): in (5.5), the value 0 would knock out every gene. [Section 6.2.1](chapter-6-eden.md#eq-system_fusion) also uses the value 1.
>
> See the [list of corrections](corrections.md#c8).

</div>

Or, more generally:

<div class="equation">

```math
\left\{
  \begin{array}{rcl}
        \dot{\mathbf{x}}(t) & = & f(\mathbf{x}(t), \mathbf{u}^{ko}(t), \boldsymbol{\theta},t)\\
        \mathbf{x}(t_0) & = & \mathbf{x}_0
    \end{array}
    \right.
\tag{5.6}
```

</div>

Other types of perturbations and experiments are considered in [Chapter 7](chapter-7-illustration.md#sec-resultats). In particular, we can mention the possibility of choosing the observation model by indicating which type of variable to measure and with which sampling step. Nevertheless, to simplify the presentation of the *experimental design* problem and without loss of generality, we simply consider in what follows that we have a set of $`n_{pert}`$ perturbations that we know how to model by a control variable $`\mathbf{u}`$ that can take $`n_{pert}`$ values $`\mathbf{u}^{i}, i=1, \ldots, n_{pert}`$.

## 5.2 Formalization of the sequential design of experiments problem {#sec-formalisation}

### 5.2.1 Optimal set of experiments with respect to a given budget

From this section onward, we consider more generally a dynamical system [(5.7)](#eq-dynamical_system) whose behavior can be fully characterized by the knowledge of the model $`f`$, the control variable $`\mathbf{u}`$ and its $`n_{pert}`$ possible values, the parameter vector $`\boldsymbol{\theta} \in \mathbb{R}^d`$ and the initial state $`\mathbf{x}_0`$, to be estimated.

<div class="equation" id="eq-dynamical_system">

```math
\mathbf{x}(t)=\mathbf{x}(t_0) + \int_{t_0}^{t} f(\mathbf{x}(\tau), \mathbf{u}(\tau), \boldsymbol{\theta}, \tau) d\tau
\tag{5.7}
```

</div>

Let $`e`$ be a perturbation experiment defined by a control variable $`\mathbf{u}^e`$, $`T_K^e=(t_{i}^e)_{i=0\dots K^e}`$ an increasing sequence of measurement times, $`h`$ an observation model characterized by the function, and $`\boldsymbol{\epsilon}_k`$ a random variable representing the noise. The multivariate time series $`\left[\mathbf{y}^{e}[0], \ldots, \mathbf{y}^{e}[K^e]\right]`$ results from the noisy observation of the system under the influence of the perturbation $`e`$.

<div class="equation" id="eq-experiment_model">

```math
\left\lbrace
\begin{aligned}
\mathbf{x}^e(t_k) &= \mathbf{x}^e(t_0) + \int_{t_0}^{t_k}f(\mathbf{x}^e(\tau), \mathbf{u}^e(\tau), \boldsymbol{\theta}, \tau) d\tau\\
\mathbf{y}^{e}[t_k] &= h(\mathbf{x}^e(t_k))+\boldsymbol{\epsilon}^e_k \text{, } \forall k\in T_K^e
\end{aligned}
\right.
\tag{5.8}
```

</div>

with $`Y_e=Y(e)`$ the random process resulting from the observation of the system during the experiment $`e`$ and $`\mathbf{Y}_e`$ a realization of this same process. Let $`\mathcal{E}`$ be a set of $`n`$ experiments represented by their indices. We are given an estimator of $`\boldsymbol{\theta}`$ described by the function $`\mathcal{T}:\mathbb{R}^{n(K+1)}\rightarrow\mathbb{R}^d`$ that depends on the random processes $`(Y_e)_{e=1\dots n}`$. We denote the estimate by $`\tau`$.

<div class="equation" id="eq-estimator">

```math
\hat{\boldsymbol{\theta}} = \mathcal{T}(Y_1, \dots, Y_n)
\tag{5.9}
```

</div>

The problem of conducting experiments under a budget constraint for the estimation of $`\boldsymbol{\theta}`$ can be described as follows.

**Given**:

- A set $`\mathcal{E}`$ of feasible experiments.
- A cost function $`b:\mathcal{E} \rightarrow\mathbb{N}^*`$ associating a cost with each experiment.
- A budget $`B\in \mathbb{N}`$ dedicated to carrying out these experiments.
- A *utility* function $`u`$ that measures the benefit of performing a combination $`\mathbf{c}\in \mathcal{P}(\mathcal{E})`$ of $`n_{\mathbf{c}}`$ experiments $`\mathbf{c}=\cup_{i=1}^{n_{\mathbf{c}}} \{e_{i}\}`$ for the estimation of $`\boldsymbol{\theta}`$. This function may or may not depend on $`\boldsymbol{\theta}`$ itself (this is for example the case if the utility depends on the bias of the estimator): $`u(\mathcal{T}(\mathbf{Y}_{(\mathbf{c})}),\boldsymbol{\theta})`$.
- A *general utility* function $`U`$, which is the expectation of $`u`$ according to the conditional distribution of $`\mathbf{Y}_{\mathbf{c}}`$ given $`\boldsymbol{\theta}`$.

<div class="equation">

```math
U(\mathbf{c},\boldsymbol{\theta}) = \mathbb{E} [u(\mathcal{T}(\mathbf{Y}_{\mathbf{c}}),\boldsymbol{\theta}) | \boldsymbol{\theta}],
\tag{5.10}
```

</div>

where $`\mathbf{Y}_{(\mathbf{c})}=\left(\mathbf{Y}_i\right)_{i=1, \ldots, n_{\mathbf{c}}}`$ is the set of random processes resulting from the observation of the dynamical system of parameter $`\boldsymbol{\theta}`$ for the $`n_{\mathbf{c}}`$ experiments of the combination $`\mathbf{c}`$.

If we knew $`\boldsymbol{\theta}`$, we would seek to construct a set of experiments $`\mathbf{c}^*`$ that respects the budget $`B`$ and maximizes this general utility:

<div class="equation" id="eq-oed">

```math
\begin{aligned}
\mathbf{c}^* &= \operatorname*{argmax}_{\mathbf{c}\in \mathcal{P}(\mathcal{E})} U(\mathbf{c},\boldsymbol{\theta})\\
\text{s.t. }b(\mathbf{c}^*) &\leq B
\end{aligned}
\tag{5.11}
```

</div>

Since the value of $`\boldsymbol{\theta}`$ is of course unknown, we adopt a Bayesian view: $`\boldsymbol{\theta}`$ is a random vector whose probability distribution is assumed to be known. We then seek to find the subset $`\mathbf{c}^*`$ of the experiments that maximizes the expectation of the utility (or *expected utility*), computed with respect to the joint distribution of $`\boldsymbol{\theta}`$ and the processes $`Y_i`$. The expression then becomes:

<div class="equation" id="eq-oed_theta">

```math
\begin{aligned}
\mathbf{c}^* &= \operatorname*{argmax}_{\mathbf{c}\in \mathcal{P}_{B}(\mathcal{E})} \mathbb{E}_{\boldsymbol{\theta}} [U(\mathbf{c},\boldsymbol{\theta})]\\
\end{aligned}
\tag{5.12}
```

</div>

In [(5.12)](#eq-oed_theta) we introduced the notation $`\mathcal{P}_{B}(\mathcal{E}) = \{\mathbf{c}\in\mathcal{P}(\mathcal{E})\text{ / } b(\mathbf{c}) \leq B\}`$, which represents the combinations of experiments whose cost does not exceed the budget $`B`$. It is therefore no longer necessary to show the constraint of the optimization problem explicitly.

### 5.2.2 Formulation of the sequential problem

Since perturbation experiments are costly, it is relevant to consider the problem of sequential design of experiments, which aims to allow an experiment to be performed and exploited as soon as it is recommended. This makes it possible in particular to choose the following experiments better. This is the framework that was proposed by the DREAM consortium and that we propose to solve. Starting from an initially empty sequence $`\mathbf{s}_0=\{\}`$ and from the set of experiments $`\mathcal{E}_0=\mathcal{E}`$, we construct the following sequences $`\mathbf{s}_n`$ iteratively, at each *round*. Let $`B_n= B-b(\mathbf{s}_{n-1})`$ be the budget available at step $`n`$, and $`\mathcal{E}_n=\mathcal{E}_{n-1}/{\{e_{n-1}\}}`$ the set of experiments updated by removing $`e_{n-1}`$, the last experiment performed[^ch5-replicates]. Equation [(5.12)](#eq-oed_theta) can then be rewritten by showing, in the arguments of the utility function, the first $`n-1`$ variables corresponding to the data already obtained in the previous rounds: the expectation is therefore computed over the remaining random variables, ranging from $`n`$ to $`n+n_{\mathbf{c}}`$. The best combination of experiments on average, $`\mathbf{c}^*_n`$, is thus written as the solution of the following optimization problem:

[^ch5-replicates]: Without loss of generality, we choose here to present a formulation of the problem in the case where the chosen experiments are not repeated. In practice, one may choose to replicate an experiment that has already been performed ($`\mathcal{E}_{n}=\mathcal{E}_{n-1}`$) without this affecting our formulation. One may also consider completely renewing the proposed set of experiments according to the results of the previous experiments.

<div class="equation" id="eq-best_sequence">

```math
\begin{aligned}
\mathbf{c}^*_n &= \operatorname*{argmax}_{\mathbf{c}\in\mathcal{P}_{B_n}(\mathcal{E}_n)}\mathbb{E}_{\boldsymbol{\theta}|\mathbf{Y}_{1:n-1}} \mathbb{E}_{Y_{n:n+n_{\mathbf{c}}}}\left[u(\mathcal{T}(\mathbf{Y}_{1:n-1}, Y_{n:n+n_{\mathbf{c}}}),\boldsymbol{\theta})\right]\\
\end{aligned}
\tag{5.13}
```

</div>

In this expression, the second expectation is computed according to the distribution of the random processes resulting from the observation of the dynamical system of given parameter $`\boldsymbol{\theta}`$, while the first is computed according to the distribution of the random variable $`\boldsymbol{\theta}`$ conditionally on the data already acquired $`\mathbf{Y}_{1:n-1}`$.

However, even though we do wish to anticipate the subsequent experiments that may be performed, our objective here is to recommend only a single experiment to be performed in this round, and not a combination of experiments, so as to benefit from the new data for the recommendations in the following rounds. The complete formulation of the sequential problem that we will seek to solve is therefore finally the following, given the observations $`\mathbf{Y}_{1:n-1}`$ obtained by means of the previously chosen experiments:

<div class="equation" id="eq-best_first_experiment">

```math
\begin{aligned}
e^*_n&= \operatorname*{argmax}_{e\in \mathcal{E}_n}\displaystyle \sum_{\{\mathbf{c}\in \mathcal{P}_{B_n}(\mathcal{E}_n)\text{ / } e\in \mathbf{c}\}}\frac{\mathbb{E}_{\boldsymbol{\theta}|\mathbf{Y}_{1:n-1}}\mathbb{E}_{Y_{n:n+n_{\mathbf{c}}}}\left[ u(\mathcal{T}(\mathbf{Y}_{1:n-1}, Y_{n:n+n_{\mathbf{c}}}),\boldsymbol{\theta})\right]}{\lvert \{\mathbf{c}\in \mathcal{P}_{B_n}(\mathcal{E}_n)\text{ / } e\in \mathbf{c} \}\rvert}
\\
\end{aligned}
\tag{5.14}
```

</div>

This optimization problem [(5.14)](#eq-best_first_experiment) consists in determining within $`\mathcal{E}`$ the experiment $`e^*_n`$ which, combined with other experiments, maximizes the expected utility. The aim is thus to find the experiment that maximizes the empirical mean of this expected utility over the set of combinations that contain it and that respect the budget $`B_n`$. It is necessary to normalize by the cardinality of this set $`\{\mathbf{c}\in \mathcal{P}_{B_n}(\mathcal{E}_n) \text{ / } e\in \mathbf{c} \}`$ because this number may differ depending on the experiment $`e`$ considered: for example, for an experiment with a high cost, the combinations of experiments that contain it while respecting the budget will on average be shorter, and consequently less numerous.

Once this experiment has been obtained, all that remains is to add it to the current sequence.

<div class="equation" id="eq-doe_sec">

```math
\begin{aligned}
\mathbf{s}_{n} &= \mathbf{s}_{n-1}\cup e^*_n
\end{aligned}
\tag{5.15}
```

</div>

## 5.3 Approximate solution of the design of experiments problem

### 5.3.1 Approximation of the expected utility

Given the problem [(5.14)](#eq-best_first_experiment) introduced above, we denote here by $`U(e,B_n,\mathcal{E}_n)`$ the expected utility of the experiment $`e`$ given the budget $`B_n`$ and the set of experiments $`\mathcal{E}_n`$.

<div class="equation">

```math
U(e,B_n,\mathcal{E}_n) = \displaystyle \sum_{\{\mathbf{c}\in \mathcal{P}_{B_n}(\mathcal{E}_n) \text{ / } e\in c\}}\frac{\mathbb{E}_{\boldsymbol{\theta}|\mathbf{Y}_{1:n-1}}\mathbb{E}_{Y_{n:n+n_{\mathbf{c}}}}\left[u(\mathcal{T}(\mathbf{Y}_{1:n-1},Y_{n:n+n_{\mathbf{c}}},\boldsymbol{\theta}))\right]}{\lvert \{\mathbf{c}\in \mathcal{P}_{B_n}(\mathcal{E}_n) \text{ / } e\in \mathbf{c} \}\rvert}
\tag{5.16}
```

</div>

We introduced the notion of version space in [Section 3.2.3](chapter-3-machine-learning.md#sec-version_space). It is denoted here by $`\mathcal{V}(\mathbf{Y}_{1:n-1})`$ and is the set of hypotheses that are consistent with the available data. We will return to this notion of consistency in [Section 6.3.1](chapter-6-eden.md#sec-coherence_criterion). A first approximation in the computation of the utility consists in expressing the expectation term by traversing the parameters not over the entire set of hypotheses but over the version space. The argument put forward is that it is better to neglect the influence of inconsistent hypotheses in the computation of the maximum expected utility. The expectation over $`\boldsymbol{\theta}`$ is therefore approximated using a representative subset of this version space, which we denote by $`\mathcal{V}(\mathbf{Y}_{1:n-1})`$.

Regarding the computation of the expectation over the processes $`Y`$, we denote by $`j(\mathbf{c})`$ the number of realizations of the observation noise for each combination $`\mathbf{c}`$. We then obtain the following approximation:

<div class="equation" id="eq-approximated_expected_utility">

```math
U(e,B_n,\mathcal{E}_n) \approx
    \sum_{\substack{\mathbf{c} \in \mathcal{P}_{B_n}(\mathcal{E}_n) \\ e\in \mathbf{c}}}\sum_{\boldsymbol{\theta}\in \mathcal{V}(\mathbf{Y}_{1:n-1})} \sum_{j=1}^{j(\mathbf{c})} \frac{
 u(\tau(\mathbf{Y}_{1:n-1},\mathbf{Y}_{n:n+n_{\mathbf{c}}}^{j}), \boldsymbol{\theta})}{\lvert \{\mathbf{c}\in \mathcal{P}_{B_n}(\mathcal{E}_n) \text{ / } e\in \mathbf{c}\}\rvert\cdot{\lvert \mathcal{V}(\mathbf{Y}_{1:n-1})\rvert}\cdot j(\mathbf{c})}
\tag{5.17}
```

</div>

### 5.3.2 Formalization in the framework of MDPs and one-player game {#sec-formalisation_markov}

We can represent our problem in the form of a finite-horizon Markov decision process (MDP, see [Section 3.3.1](chapter-3-machine-learning.md#sec-mdp)). This formalization will allow us to propose a suitable approximation method. We therefore represent our problem in the form of an MDP $`\mu = \{\mathcal{S}, \mathcal{A}, T, R\}`$, where:

- The set of states $`\mathcal{S} = \mathcal{P}_{B}(\mathcal{E})`$ contains the set of combinations of experiments that are feasible from the set of experiments $`\mathcal{E}`$ given the budget $`B`$.
- The set of actions $`\mathcal{A}=\mathcal{E}`$ is represented by the set of experiments. More precisely, an action $`a_{e}`$ implies performing the experiment $`e`$, for which the data $`\mathbf{Y}_e`$ are observed.
- The transition function $`T`$ is not made explicit. A simulator is therefore used.
- The reward $`R`$ is minimal (equal to 0) for all the non-terminal states; otherwise the reward corresponds to the utility associated with a realization of the data of the sequence of experiments considered.

<div class="equation" id="eq-reward_mdp">

```math
R(\mathbf{s},e) =
\left\lbrace
\begin{aligned}
&u(\tau(\mathbf{Y}_\mathbf{s},\boldsymbol{\theta})) \text{ if } \mathcal{P}_{B-b(\mathbf{s})-b(e)}(\mathcal{E})=\{\} \\
&  \inf_{\mathbf{s}\in \mathcal{S}} R(\mathbf{s},e) \text{ otherwise.}
\end{aligned}
\right.
\tag{5.18}
```

</div>

This way of defining the reward, by assigning the minimal reward to the non-terminal states, that is, the states in which the budget is not yet exhausted, is quite classical in game theory ([Browne et al., 2012](bibliography.md#ref-browne2012)) and is more specifically inspired by the work of Rolet ([2011](bibliography.md#ref-RoletThese)) in active learning for classification, with a utility corresponding to the generalization error (see [Section 3.3.4](chapter-3-machine-learning.md#sec-baal)). The authors show that in this case the optimal policy of the MDP in Bellman's sense provides an optimal strategy for the active learning problem. Moreover, as they also do, it can be shown that our problem can be seen as a **one-player game** in which, at each round, an oracle provides information (a label in the case of the classification problem) that makes it possible to judge the quality of the experiment selected during the learning phase.

In our case, the one-player game is formulated as follows:

- at each round of the game, given the current budget and the set of possible experiments as well as the experimental data already acquired, the player must choose an experiment to perform;
- in return, the laboratory performs this experiment, provides the corresponding experimental data, decreases the budget and updates the set of experiments.

Solving this MDP by dynamic programming is not feasible in practice because of its combinatorial nature. Indeed, dynamic programming requires enumerating all the possible transitions, which is not realistic when the size of the state space $`\mathcal{S}`$ is exponential in the number of experiments. On the other hand, the search for an **approximate** solution is feasible using Monte Carlo tree search (MCTS). The strategy adopted to solve this MDP is therefore to combine the efficient exploration of the set of sequences of experiments, by means of an algorithm of the MCTS family, with a uniform exploration of the candidate parameter spaces and of the output space of the experiments.

## Summary

In this chapter, we described the general form of the target problem of this thesis and illustrated it with the concrete example of a gene regulatory network whose dynamics are governed by a system of differential equations, for which we described a set of experiments (perturbations and measurements) applicable to this system. We proposed a sequential formulation of the design of experiments problem for the estimation of biological dynamical systems. Relying on the theory of Bayesian experimental design, we proposed an extension of the expression of the expected utility criterion that takes into consideration the budget, the cost of the different experiments and the utility of combinations of experiments. With the help of the formalism of Markov decision models, we placed the problem within the framework of reinforcement learning. This approach gives us access to the approximate solution methods specific to this type of model.
