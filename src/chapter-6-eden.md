# Chapter 6. EDEN, an active learning meta-algorithm for the sequential design of experiments {#chap-eden_algo}

<div class="epigraph">

*"Life or nothingness! to choose. Ah! what discipline! - If only there were an Eden between these two factories?"*

Jules Laforgue

</div>

In this chapter, we propose to solve the problem of the sequential design of experiments under a budget constraint for the estimation of a dynamical system by active learning. A global view of the algorithm is presented first, before each component of the solution is described.

## 6.1 General description of the approach adopted in EDEN {#sec-meta_algo}

### 6.1.1 General principle of the approach

To solve our design of experiments problem, we propose an incremental approach named EDEN (for "**E**xperimental **DE**sign for **N**etwork inference", illustrated by [Figure 6.1](#fig-eden)). The figure takes up the general approach of sequential design described in [Figure 4.1](chapter-4-design-of-experiments.md#fig-mbdoe), at step 3, where the model is no longer called into question and where the aim is exclusively to estimate the values of the parameters precisely. Unlike the general approach presented in [Figure 4.1](chapter-4-design-of-experiments.md#fig-mbdoe), our approach takes into account a budget and the cost of each experiment in the design of the experiments and in the stopping criterion.

<figure id="fig-eden">

![General approach adopted by the EDEN meta-algorithm (Experimental DEsign for Network inference)](images/eden.svg)

<figcaption>

**Figure 6.1.** General approach adopted by the EDEN meta-algorithm (**E**xperimental **DE**sign for **N**etwork inference). (\*) In a real problem, this experimentation step is performed by a human operator in a laboratory.

</figcaption>
</figure>

EDEN alternates between the following four steps:

1. recommend one or more experiments based on the results of an efficient exploration of the space of the combinations of experiments that are feasible with the available budget (see [Section 6.3](#EDEN-DOE)),
2. perform the experiments through a human expert or a robot on the basis of the recommendations provided in the previous step,
3. estimate the parameters and the hidden states of the model from the current data (see [Section 6.2](#EDEN-Estimation)),
4. repeat steps 1 to 3 until a stopping condition is met.

The stopping conditions correspond to the following two scenarios:

- the quality of the model is satisfactory without the budget being totally exhausted, in which case the algorithm provides a satisfactory model at a reduced cost. This case can be identified by the fact that the acquisition of new data no longer significantly changes the values of the estimated parameters and that the predictions of the model are in good agreement with all the accumulated data, with a tolerance to be defined (linked in particular to the various uncertainties on the model or on the noise of the data);
- the budget is exhausted, in which case the algorithm provides one of the best possible estimates of the parameters of the model. This is the most common case in the contexts that concern us in this thesis.

Whereas in the first scenario the objective is to spend the minimum of resources, in the second scenario it is to provide the most precise estimate possible. The initial uncertainty on the parameters makes these objectives difficult to achieve with a single experimental design. The sequential approach aims to progressively reduce the uncertainty on the parameters by providing increasingly relevant recommendations, so as to get as close as possible to one of these two objectives.

In order to offer a more general framework, EDEN is formulated as a *meta-algorithm* described by [Algorithm 5](#alg-eden). The term "meta-algorithm" expresses the idea that EDEN calls on different types of algorithms in order to adapt to the specific problem to be handled, while the overall structure is preserved. For example, for the step that consists in estimating the model from the current data, as we will see below, different inference methods are eligible to perform this task. The types of possible experiments can also vary widely depending on the context: as in the problem that concerns us, they may consist in altering a regulatory network, but they could also, more generally, consist in varying the control variables of a dynamical system.

By proposing such a meta-algorithm, that is, a generic algorithm, we facilitate the automation and the implementation of the program, while leaving the human operator some room to adapt EDEN to the type of system considered.

<div class="algorithm" id="alg-eden">

**Algorithm 5.** EDEN: Experimental DEsign for Network inference

**Data:** Total budget: $`B`$; Discrete and finite set of experiments: $`\mathcal{E}`$; Models of each experiment: $`(\mathcal{M}_e)_{e\in\mathcal{E}}`$; Experiments already performed: $`\mathbf{s}_0`$; Initial data: $`\mathbf{Y}_0 = \left\lbrace\mathbf{y}_{0:K^e}^e\right\rbrace_{e\in s_0}`$; *A priori* knowledge: $`\Theta_{0}\gets\Theta|_{\mathbf{Y}_0}`$; Cost function of an experiment: $`b()`$

**Algorithms:** Parameter estimation: $`\mathcal{L}earner`$; Utility computation: $`\mathcal{R}eward`$

**Input:** Initial model: $`\mathcal{M}_{\mathbf{s}_0} = \cup_{e\in{\mathbf{s}_0}}(\mathcal{M}_e)`$; Loss function: $`\ell()`$; Intermediate budget: $`\beta\leq B`$; Number of tree traversals: $`N`$; Horizon: $`L`$; Size of the version space: $`N_{\mathcal{V}}`$; Selection policy: $`\phi`$; Recommendation strategy: $`\psi`$

**Output:** *A posteriori* distribution: $`\hat{\Theta}|_{\mathbf{Y}_{\mathbf{s}_n}}`$

- <em class="comment">// Initialization</em>
- $`n \gets 0`$; $`\mathcal{E}_n \gets \mathcal{E}`$; $`B_n \gets B`$; $`\mathbf{Y}_{\mathbf{s}_n} \gets \mathbf{Y}_0`$; $`\mathcal{M}_{\mathbf{s}_n} \gets \mathcal{M}_0`$
- **while** $`\inf_{e\in \mathcal{E}_n}b(e) \leq B`$ $`\vee`$ $`\neg`$(sufficiently precise model) **do**
  - <em class="comment">// Discrete representation of the version space</em>
  - $`\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n}) \gets \left \lbrace (\boldsymbol{\theta}_i)_{i =1:N_{\mathcal{V}}} \overset{iid}{\sim} \Theta_{0} \text{ / } \forall i=1\dots N_{\mathcal{V}}, \boldsymbol{\theta}_i \text{ is consistent with } \mathbf{Y}_{\mathbf{s}_n} \right\rbrace`$
  - <em class="comment">// Exploration by Monte Carlo tree search</em>
  - $`tree \gets \text{MCTS}(\phi, N, \mathcal{E}, \mathcal{V}(\mathbf{Y}_{\mathbf{s}_n}), min(\beta,B), L, \mathcal{L}earner, \mathcal{R}eward)`$
  - $`e_n \gets \psi(tree)`$ <em class="comment">// Recommendation of experiment(s)</em>
  - $`\mathbf{Y}_n \gets Experimentation(e_n)`$ <em class="comment">// Experiment in the real world</em>
  - <em class="comment">// Update of the data of the problem</em>
  - $`\mathcal{E}_n \gets \mathcal{E}_n\backslash\lbrace{e_n}\rbrace`$ <em class="comment">// Update of the set of experiments</em>
  - $`B_n \gets B_n - b(e_n)`$ <em class="comment">// Update of the budget</em>
  - $`\mathbf{Y}_{\mathbf{s}_n} \gets \mathbf{Y}_{\mathbf{s}_n} \cup \{\mathbf{Y}_{e_n}\}`$ <em class="comment">// Concatenation of the data</em>
  - $`\mathcal{M}_{\mathbf{s}_n} \gets merge(\mathcal{M}_{\mathbf{s}_n}, \mathcal{M}_{e_n})`$ <em class="comment">// Model merging</em>
  - <em class="comment">// A posteriori estimation</em>
  - $`\hat{\Theta}|_{\mathbf{Y}_{\mathbf{s}_n}} \gets \mathcal{L}earner(\Theta_{0}, \mathcal{M}_n, \mathbf{Y}_{\mathbf{s}_n}, \ell())`$
  - $`\Theta_{0} \gets \hat{\Theta}|_{\mathbf{Y}_{\mathbf{s}_n}}`$ <em class="comment">// Update of the a priori</em>
  - $`n \gets n + 1`$
- **return** $`\hat{\Theta}|_{\mathbf{Y}_{\mathbf{s}_n}}`$

</div>

### 6.1.2 EDEN meta-algorithm: the sequence of the different modules that make it up

[Algorithm 5](#alg-eden) describes the application of the EDEN meta-algorithm to the estimation of the parameters of a dynamical model. We describe here how its steps follow one another, and then detail each of its constituent modules in the following parts of this chapter.

We are first given an initial data set $`\mathbf{Y}_0`$, which is generally acquired on the unperturbed system (called *wildtype* in the context of our application to regulatory networks). We also have a total budget $`B`$ and a list of experiments defining the design space $`\mathcal{E}`$, which in our application correspond to perturbations to be applied to the *wildtype* network. The *a priori* knowledge $`\Theta_{0}`$ contains the available information on the parameters to be estimated, derived from previous estimates or from expert knowledge. It can be expressed in different forms (population of candidate hypotheses, range of variation, probability distribution). We are also given a function $`b()`$ that assigns its cost to each experiment.

As long as the budget allows it, or as long as the estimates obtained are not yet satisfactory, we repeat a set of steps characterized by an experiment to be performed. In reality, each experiment is performed in the laboratory and corresponds to one of the perturbations included in the design space $`\mathcal{E}`$. Since we do not have access here to real experimentation, these experiments are simulated *in silico*.

This set of steps begins with the constitution of a discrete representation of the version space. This space is made up of candidate parameter vectors, also called *hypotheses* or *oracles*, which generate simulated trajectories that are sufficiently close to the data, in a sense to be defined ([Section 6.3.1](#sec-coherence_criterion)). The next step is to determine which experiment to recommend, taking into account the fact that it will be followed by other experiments, as long as the remaining budget allows it. For this purpose, we use a representation of the different possible sequences of experiments in the form of a tree that is explored by means of an MCTS algorithm ([Section 6.3](#EDEN-DOE)), in order to estimate efficiently the expectation of the utility functions associated with these different sequences of experiments and identify the most interesting one ([Section 6.3.3](#sec-reward)). The experiment $`e_n`$ determined in this way is performed, which produces a new data set $`\mathbf{Y}_{e_n}`$ that is added to the data $`\mathbf{Y}_{s_n}`$. The cost of the experiment $`e_n`$ is subtracted from the budget and, if we do not wish to replicate the experiments (which is often the case unless the noise is very high and requires repetitions), the experiment is removed from the set of possible experiments. We also merge the model $`\mathcal{M}_{e_n}`$ with the current model $`\mathcal{M}_{\mathbf{s}_n}`$ ([Section 6.2.1.a](#sec-fusion)). The estimation step can then be performed; it provides the *a posteriori* distributions, which are used as new *a priori* distributions for the next step (see [Section 6.2](#EDEN-Estimation)).

We now describe in more detail each of the modules that make up EDEN.

## 6.2 Description of the estimation module {#EDEN-Estimation}

Several methods can be considered for the estimation module, and in all cases it is necessary to be able to take into account a set of data that grows with each new acquisition phase.

### 6.2.1 Estimation of merged models {#sec-parameter_estimation}

#### a. Model merging {#sec-fusion}

Performing an estimation from several data sets corresponding to different experiments raises the problem of taking into account each model with different values of the control variables. Hecker et al. ([2009](bibliography.md#ref-hecker2009)) propose to solve the problem of Kalman filtering from several sources by a heuristic strategy based on correlation scores, in order to determine an optimal order in which to feed the Kalman filter.

<figure id="fig-online_ukf">

![Standard method of online estimation with UKF from several experiments](images/online_ukf.svg)

<figcaption>

**Figure 6.2.** Standard method of online estimation with UKF from several experiments.

</figcaption>
</figure>

Originally, the Kalman filter was designed to solve real-time problems, in which the data are processed on the fly in the order in which they are generated. However, in the configuration we consider, which is similar to that of the work of Quach et al. ([2007](bibliography.md#ref-quach2007)), Hecker et al. ([2009](bibliography.md#ref-hecker2009)) and Baker et al. ([2011](bibliography.md#ref-baker2011)), the data are processed downstream: the order in which the observations are given to the filter can therefore perfectly well be adapted. However, as the authors point out, the choice of the order is an $`NP`$-hard problem, since the search space is the set of simple permutations (of size $`n!`$, where $`n`$ represents the total number of experiments). The experimental designs that we will present in [Chapter 7](chapter-7-illustration.md#sec-resultats) comprise up to 13 experiments, i.e. more than 6 billion possible permutations. Even if we accept the existence of an optimal order for processing the data, and of an algorithm capable of approximating this order, the fact remains that the estimation is still performed online. Yet an offline method, which takes all the data into account at once, generally gives much better results than an online method. Satz ([2001](bibliography.md#ref-satz2001)) carries out a comparative analysis between the Kalman filter and the BLS (Batch Least Square) method, highlighting the fact that an offline method converges more quickly and more accurately than an online method.

In this thesis we also propose a solution that makes it possible to apply the Kalman filter offline with respect to the experiments, but this solution is of a different nature. It consists in artificially building a merged super-model that combines the states and the control variables of each experiment but shares the same parameter vector. [Figure 6.3](#fig-batch_ukf) shows how the parameters are estimated from the merged model.

<figure id="fig-batch_ukf">

![Offline estimation with UKF using a merged model](images/batch_ukf.svg)

<figcaption>

**Figure 6.3.** Offline estimation with UKF using a merged model.

</figcaption>
</figure>

From the point of view of the Kalman filter, this is a classical filtering; however, at each step of the filtering, all the experimental data are indeed taken into account simultaneously.

To build this merged model, we consider as the new state vector the concatenation of the state vectors associated with each of the experiments performed up to the current step: $`\mathbf{x} \leftarrow (\mathbf{x}, \mathbf{x}^i) \in \mathbb{R}^{d\ \times \ i}`$, where the state vectors of the different models are assumed to be of identical size $`d`$ ($`d/2`$ thus being the number of genes of the network in the example presented in [Section 5.1](chapter-5-sequential-formulation.md#sec-motivation)). The merged model $`\mathcal{M}`$ is written, using the notations of [Equation (5.8)](chapter-5-sequential-formulation.md#eq-experiment_model):

<div class="equation" id="eq-experiment_model_fusion">

```math
\left\lbrace
\begin{aligned}
\mathbf{x}(t_0) &= \mathbf{x}_0 \\
\mathbf{x}(t_k) &= \mathbf{x}(t_0) + \int_{t_0}^{t_k}F(\mathbf{x}(\tau), \mathbf{u}(\tau), \tau, \boldsymbol{\theta}) d\tau\\
\mathbf{y}(t_k) &= h(\mathbf{x}(t_k), t_k)+\boldsymbol{\epsilon}_k \text{, } \forall k=0\dots K^e
\end{aligned}
\right.
\tag{6.1}
```

</div>

where $`\mathbf{u}(t) = \left[\mathbf{u}^1(t), \mathbf{u}^2(t),\dots, \mathbf{u}^k(t)\right]^\mathsf{T}`$ is the vector formed by the concatenation of the vectors of control variables of the different models $`\mathcal{M}_{e},\ e=1,..,n`$ corresponding to the $`n`$ experiments performed. The evolution function $`F`$ gives the evolution of the merged state vector. Finally, the vector of the observation errors is written $`\boldsymbol{\epsilon}_k = \left[\boldsymbol{\epsilon}_k^1, \boldsymbol{\epsilon}_k^2, ..., \boldsymbol{\epsilon}_k^n\right]^\mathsf{T}`$, where the index $`k`$ denotes the acquisition time of the observed data and the superscript from 1 to $`n`$ denotes the number of the associated perturbation. The parameter vector $`\boldsymbol{\theta}`$, for its part, is assumed to be common to all the sets of equations that make up the merged model. [Figure 6.4](#fig-model_fusion) shows a diagram of the state-space model associated with model merging.

<figure id="fig-model_fusion">

![Diagram of the merged state-space model](images/model_fusion.svg)

<figcaption>

**Figure 6.4.** Diagram of the merged state-space model. The block on the left represents the evolution model of the merged model, which, from the state vectors $`\mathbf{x}_{0}`$, the control vectors $`\mathbf{u}`$ and the shared parameters $`\boldsymbol{\theta}`$, propagates the projected states $`\mathbf{x}^1_{0},\dots, \mathbf{x}^n_{0}`$ from time $`t_{0}`$ to $`t_k`$ and then concatenates them into $`\mathbf{x}_k`$. On the right, the observation model of the merged model computes, from $`\mathbf{x}_k`$ and the additive noise $`\boldsymbol{\epsilon}_k`$, the observed states of each independent experiment and then concatenates them into $`\mathbf{y}_k`$.

</figcaption>
</figure>

To give an idea of the form that a merged model can take, let us return to the system that we mentioned previously [(5.1)](chapter-5-sequential-formulation.md#eq-toypb). Consider a scenario in which observations from two experiments are available: the first experiment comprises measurements made on the *wildtype* system ($`\forall t\geq 0,\forall i, u^{ko}_{i}(t) = 1`$), and the second experiment observes the behavior of the system after a *knock-out* perturbation on gene 1, obtained by assigning the value 0 to the appropriate control variable ($`\forall t\geq 0, u^{ko}_{1}(t) = 0`$). We introduce the state variable of the merged model $`\mathbf{x} = \left[r_{1}^{1},p_{1}^{1},\dots,r_{3}^{1},p_{3}^{1},r_{1}^{2},p_{1}^{2},\dots,r_{3}^{2},p_{3}^{2}\right]`$, whose dimension is twice the initial dimension. The resulting model therefore contains twice as many scalar state variables but has the same number of unknown parameters as before the merging, since it still represents the same system observed under two different perturbation conditions.

<div class="equation" id="eq-system_fusion">

```math
\left\{
  \begin{array}{rcl}
        \dot{r}_{1}^{1} & = & \gamma_{1} - k_{r_{1}}.r^{1}_{1}\\
        \dot{p}_{1}^{1} & = & \rho_{1}.r^{1}_{1} - k_{p_{1}}.p_{1}^{1}\\
        \dot{r}_{2}^{1} & = & \gamma_{2}.{g^{+}_{2,2}}(p_{2}^{1}).{g^{+}_{2,1}}(p_{1}^{1}) - k_{r_{2}}.r^{1}_{2} \\
        \dot{p}_{2}^{1} & = & \rho_{2}.r^{1}_{2} - k_{p_{2}}.p_{2}^{1}\\
        \dot{r}_{3}^{1} & = & \gamma_{3}.{g^{+}_{3,1}}(p_{1}^{1}).{g^{-}_{3,2}}(p_{2}^{1}) - k_{r_{3}}.r^{1}_{3}\\
        \dot{p}_{3}^{1} & = & \rho_{3}.r^{1}_{3} - k_{p_{3}}.p_{3}^{1}\\
        \dot{r}_{1}^{2} & = & 0 - k_{r_{1}}.r^{2}_{1}\\
        \dot{p}_{1}^{2} & = & 0 - k_{p_{1}}.p_{1}^{2}\\
        \dot{r}_{2}^{2} & = & \gamma_{2}.{g^{+}_{2,2}}(p_{2}^{2}).{g^{+}_{2,1}}(p_{1}^{2}) - k_{r_{2}}.r^{2}_{2} \\
        \dot{p}_{2}^{2} & = & \rho_{2}.r^{2}_{2} - k_{p_{2}}.p_{2}^{2}\\
        \dot{r}_{3}^{2} & = & \gamma_{3}.{g^{+}_{3,1}}(p_{1}^{2}).{g^{-}_{3,2}}(p_{2}^{2}) - k_{r_{3}}.r^{2}_{3}\\
        \dot{p}_{3}^{2} & = & \rho_{3}.r^{2}_{3} - k_{p_{3}}.p_{3}^{2}
    \end{array}
    \right.
\tag{6.2}
```

</div>

<div class="correction" id="corr-3c">

> **Erratum**
>
> **Correction 3 (not in the original).**
> This system is built from [(5.1)](chapter-5-sequential-formulation.md#eq-toypb) and contained the same error. In the equations of $`\dot{r}_{3}^{1}`$ and $`\dot{r}_{3}^{2}`$, the inhibition term $`g^{-}_{3,1}`$ of the original is now $`g^{-}_{3,2}`$ (gene 3 inhibited by gene 2).
>
> See the [list of corrections](corrections.md#c3).

</div>

<div class="correction" id="corr-9a">

> **Erratum**
>
> **Correction 9 (not in the original).**
> In $`g_{i,j}`$, gene $`i`$ is regulated by gene $`j`$. The original applies these functions to the protein of the regulated gene, $`g_{i,j}(p_i)`$. They now apply to the protein of the regulator, $`g_{i,j}(p_j)`$, as in the definition of the Hill functions ([Equation (1.3)](chapter-1-systems-biology.md#eq-hill_activation)) and in [(5.1)](chapter-5-sequential-formulation.md#eq-toypb).
>
> See the [list of corrections](corrections.md#c9).

</div>

#### b. Estimation algorithm based on the UKF algorithm with several initializations

Since the UKF algorithm is sensitive to the initial conditions, the presence of local minima can lead to convergence towards different solutions for different given initial conditions. To solve this problem, we apply a procedure that consists in restarting several estimations from different initializations (see [Figure 6.5](#fig-multi_start_ukf)). From the version space associated with the data acquired during the previous experiments, $`\mathcal{V}(\mathbf{Y}_{0:n-1})`$, we define lower and upper bounds on the values of the parameters. These bounds make it possible to reduce the parameter search space to the hypercube containing the version space and also to initialize the expectation associated with the *a priori* distribution over the parameters. The covariance matrix, for its part, is always initialized to the identity matrix.

<figure id="fig-multi_start_ukf">

![Procedure of estimation by Kalman filtering with several re-initializations](images/multi_start_ukf.svg)

<figcaption>

**Figure 6.5.** Procedure of estimation by Kalman filtering with several re-initializations.

</figcaption>
</figure>

#### c. Estimation algorithm based on the ESS algorithm

Since the classical ESS algorithm ([Section 2.2.2.b](chapter-2-parametric-identification.md#sec-ess)) is above all a global optimization algorithm, it returns only the optimal solution among the points explored, which therefore corresponds to one of the local minima found. In our case, however, the problem is not really to exhibit a single solution but rather to identify the set of points that generate trajectories consistent with the available data. Because of the non-identifiability problems, this set can potentially contain a large number of points. Since we explore the search space in a discrete manner, the aim is thus to have the algorithm return a population of points that satisfy the consistency criterion defined in [Section 6.3.1](#sec-coherence_criterion). Care must also be taken to keep sufficient diversity so that this population is not entirely concentrated in a single area of this space, which is what happens when one runs a heuristic algorithm containing a mechanism that exploits the areas containing the local optima found. To solve this problem, we apply the classical version of the ESS algorithm and build the sample of the version space in parallel. To do this, at each evaluation of the objective function by the ESS algorithm, we evaluate the consistency of the associated parameter vector in order to determine whether it belongs to the version space. If so, it is added to the sample. The algorithm is stopped as soon as a sufficient sample size has been reached.

#### d. Objective functions

**$`\chi^2`$ test.** We tested two different types of objective functions. One relies on the $`\chi^2`$ statistic and the other on the Kolmogorov-Smirnov statistic. We present here a formulation in the framework of estimation from multiple experiments. The $`\chi^2`$ test defined in [Equation (6.3)](#eq-chi2) is the most commonly used. The UKF algorithm tends to minimize this criterion.

<div class="equation" id="eq-chi2">

```math
\ell_{\chi^2}(\mathcal{M},\mathbf{Y},\boldsymbol{\theta}) = \sum_{\mathbf{Y}_e\in \mathbf{Y}}\sum_{\mathbf{y}_k^e\in\mathbf{Y}_e} \left(\mathbf{y}^e_k -
h^e(\mathbf{x}^e_k(\boldsymbol{\theta}),t_k)\right)^\mathsf{T}(\mathbf{\Sigma}_k^e)^{-1}\left(\mathbf{y}^e_k -
h^e(\mathbf{x}^e(\boldsymbol{\theta}),t_k)\right)
\tag{6.3}
```

</div>

<div class="equation">

```math
\text{where } \mathbf{\Sigma}_k^e = \operatorname{diag}(\boldsymbol{\sigma}^e_k)^2
```

</div>

where we have reused the notations of [Section 5.2](chapter-5-sequential-formulation.md#sec-formalisation): $`\mathbf{Y}_e`$ ranges over the set of available data vectors, denoted by $`\mathbf{Y}`$, which gathers, for each experiment performed under the control variables $`\mathbf{u}^e`$, the set of $`m_e`$ variables observed at the different associated dates $`k=0,\dots,K^e`$. The term $`\mathbf{y}_k^e`$ therefore represents the vector of the measurements made during the experiment $`e`$ at time $`t_k`$. The term $`\mathbf{\Sigma}_k^e`$ is the covariance matrix of the measurement noise of the experiment $`e`$ at the measurement time $`t_k`$. In the results part, we will give a concrete example of the form that this term $`\boldsymbol{\sigma}^e_k`$ can take in the case of a combination of multiplicative and additive noises in the context of the DREAM challenge. However, unlike the mean squared criterion minimized by the Kalman filter, this criterion does not take into account the Gaussian nature of the noise model, which is one of our hypotheses.

**Kolmogorov-Smirnov test.** The Kolmogorov-Smirnov statistic is an appropriate choice for building an objective function that takes into account the Gaussian nature of the observation noise: it will of course be the most interesting one only if this information is available, as is the case in one of our applications. The Kolmogorov-Smirnov test makes it possible to determine, with a certain level of confidence, whether a sample comes from a normal distribution. The test is based on a comparison between the theoretical cumulative distribution function of a normal distribution and the empirical cumulative distribution function of the tested sample. We denote by $`S_{\mathcal{M},\mathbf{Y},\boldsymbol{\theta}}`$ the normalized sample of the residuals between the data set $`\mathbf{Y}`$ and the response of the merged model $`\mathcal{M}`$ for the hypothesis $`\boldsymbol{\theta}`$:

<div class="equation">

```math
S_{\mathcal{M},\mathbf{Y},\boldsymbol{\theta}}=\left\lbrace\frac{\mathbf{y}^e_k[j] - h^e_j(\mathbf{x}_k^e(\boldsymbol{\theta}),t_k))}{\boldsymbol{\sigma}^e_k[j]}\right\rbrace_{j=\{1,\dots,m_e\},\mathbf{y}_k^e\in\mathbf{Y}_e,\mathbf{Y}_e\in\mathbf{Y}}
```

</div>

where $`\mathbf{y}^e_k [j]`$ and $`h_j^e(\mathbf{x}_k^e(\boldsymbol{\theta}))`$ are respectively the observed value and the response of the model at time $`t_k`$ of the experiment $`e`$ along the $`j`$-th coordinate, and $`\boldsymbol{\sigma}_k^e[j]`$ is the standard deviation of the measurement noise associated with them.

Denoting by $`F`$ the cumulative distribution function of the Gaussian distribution and by $`F_{S_{\mathcal{M},\mathbf{Y},\boldsymbol{\theta}}}`$ the empirical cumulative distribution function associated with the sample $`S_{\mathcal{M},\mathbf{Y},\boldsymbol{\theta}}`$, the objective function of the optimization problem based on the Kolmogorov-Smirnov statistic is written:

<div class="equation" id="eq-kolmogorov">

```math
\ell_{ks}(\mathcal{M},\mathbf{Y},\boldsymbol{\theta}) = \sup_{x}(F(x)-F_{S_{\mathcal{M},\mathbf{Y},\boldsymbol{\theta}}}(x))
\tag{6.4}
```

</div>

## 6.3 Description of the experiment recommendation module {#EDEN-DOE}

### 6.3.1 Construction of the discretized version space {#sec-coherence_criterion}

At the end of the estimation module, we obtain a set of potential solutions that can be represented by an *a posteriori* distribution (with UKF) or in the form of a reference population (with ESS). In order to evaluate the utility of future experiments, the recommendation module relies on this set of solutions to simulate only the most plausible trajectories. To achieve this, the recommendation module begins by constituting a discrete and finite set of solutions representative of the version space.

We introduced the notion of version space in the section on active learning ([Section 3.2](chapter-3-machine-learning.md#sec-active_learning)). As a reminder, the version space $`\mathcal{V}(\mathbf{Y})`$ associated with a data set $`\mathbf{Y}`$ is by definition the set of parameter values that are consistent with all the observations. The strategy that we described in [Section 5.2](chapter-5-sequential-formulation.md#sec-formalisation) requires this set to be sampled uniformly. In this section, we specify the notion of consistency by means of quantitative criteria, and then propose a sampling method suited to our problem.

#### a. Consistency criteria

For a classical noise-free supervised classification problem, it is easy to define a notion of consistency. Indeed, in this case a hypothesis can be said to be consistent with the set of observations if the parametric model associated with this hypothesis assigns to the training examples the same classes as the oracle. On the other hand, for our problem of estimation from noisy time series, the consistency of a hypothesis with the observations is more delicate to define. One way to approach this problem would be to rely on the notion of confidence region, as we mentioned in [Section 4.2.2](chapter-4-design-of-experiments.md#sec-optimalite). These confidence regions, represented by ellipsoids deduced from the covariance matrix or from the Fisher information matrix, can be used to delimit the version space. The version space would then have to be covered with ellipsoids, as is done by Zamora-Sillero et al. ([2011](bibliography.md#ref-zamora2011)). Nevertheless, given the complex (potentially non-convex) shape of the version space, this type of method is not feasible in high dimension. Moreover, most of the strategies that we described (see [Section 4.2](chapter-4-design-of-experiments.md#sec-oed)) to build these ellipsoids rely on a single-objective criterion (based on the likelihood), whereas a multi-objective criterion taking into consideration all the data sets would be more judicious. In this thesis, the approach we propose consists in building a population of candidate solutions that satisfy a certain number of constraints of consistency with the observed time series. These constraints are formulated as statistical tests applied to the vectors of residuals of the time series of each observation.

Within the estimation module, we use an error function to build a likelihood function over the whole data set. In the recommendation module, we use this same error function on each of the observed time series independently. Relying on these error functions, we propose the following definition of the notion of consistency:

<div class="definition">

**Definition 6.1** (Criterion of consistency with the observations).
Consider a data set $`\mathbf{Y}_\mathbf{c}=\left(\mathbf{Y}_e\right)_{e\in \mathbf{c}}`$ corresponding to measurements made for a combination of experiments $`\mathbf{c}\in\mathcal{P}(\mathcal{E})`$, with which a set of models $`\mathcal{M}_\mathbf{c}=\left(\mathcal{M}_e\right)_{e\in \mathbf{c}}`$ is associated. A hypothesis $`\boldsymbol{\theta}`$ is said to be consistent with this data set if, for each time series relating to each experiment, the difference between the error of the hypothesis trajectory and the error of the ideal trajectory does not exceed a certain tolerance threshold.

<div class="equation">

```math
\forall (\mathcal{M}_e,\mathbf{Y}_e)\in \mathcal{M}_\mathbf{c}\times\mathbf{Y}_\mathbf{c}, \forall j\in\{1,\dots,m_e\}, \ell^j(\mathcal{M}_e,\mathbf{Y}_e,\boldsymbol{\theta}) \leq \lambda.\ell^j_{\text{ideal}}(\mathcal{M}_e,\mathbf{Y}_e)
\tag{6.5}
```

</div>

where $`\ell^j`$ is a loss function that takes into account only the error along the $`j`$-th coordinate of the observables. $`\ell^j_{\text{ideal}}`$ is the value along the $`j`$-th coordinate of the *ideal* solution of the multi-objective problem:

<div class="equation">

```math
\ell^j_{\text{ideal}}(\mathcal{M}_e,\mathbf{Y}_e) = \min_{\boldsymbol{\theta}\in\Theta} \ell^j(\mathcal{M}_e,\mathbf{Y}_e,\boldsymbol{\theta})
```

</div>

and $`\lambda > 1`$ is a hyperparameter that adjusts the tolerance threshold. It is important to respect the strict inequality, since there is no guarantee that there exists a parameter satisfying the ideal trajectory.

Detailing the loss functions along each of the coordinates independently guarantees that there is no inconsistency along any particular trajectory.
</div>

#### b. Construction of the discretized version space {#sec-uniform_sampling}

Uniform sampling of the version space is a necessary condition for correctly approximating the maximum mean expected utility given by equation [(5.17)](chapter-5-sequential-formulation.md#eq-approximated_expected_utility). In practice, we use a discretized version of the version space, which we sample uniformly. This discretized version of the continuous version space must reflect as well as possible the (infinite) set of parameters consistent with the data acquired so far. We could directly choose the local optima obtained by the estimation algorithms. However, the local optima obtained in the previous step are too restrictive and may not include the true solutions. Thus, to better cover the (non-discretized) version space, we propose a method in two steps. First, we apply an unsupervised classification algorithm to the set of local optima resulting from the estimation. After this preliminary step, we obtain a partition into an arbitrary number of classes (or *clusters*), grouping together solutions that are similar to each other. Second, we begin by uniformly sampling the set of partitions. Then, for each selected partition, a solution belonging to it is drawn uniformly. This last procedure is described by [Algorithm 6](#alg-versions), given a number $`N_p`$ of partitions built beforehand.

<div class="algorithm" id="alg-versions">

**Algorithm 6.** Uniform sampling method over the version space

**Data:** Partitioned version space: $`\cup_{j=1:N_p}\left\lbrace(\mathcal{P}_j,\cup_{\boldsymbol{\theta}\in\mathcal{V}}\{\boldsymbol{\theta}\in\mathcal{P}_j\})\right\rbrace`$

**Output:** Uniformly drawn sample: $`\boldsymbol{\theta}^*`$

- <em class="comment">// Uniform draw of a partition</em>
- $`\mathcal{P}^* \sim \left\lbrace\mathcal{P}_1,\dots,\mathcal{P}_{N_p}\right\rbrace`$
- <em class="comment">// Uniform draw of a surrogate oracle in the selected partition</em>
- $`\boldsymbol{\theta}^* \sim \left\lbrace\boldsymbol{\theta}\in\mathcal{P}^*\right\rbrace`$
- **return** $`\boldsymbol{\theta}^*`$

</div>

As regards the unsupervised classification method, we opted for the K-means method ([Steinhaus, 1956](bibliography.md#ref-Steinhaus1956); [MacQueen, 1967](bibliography.md#ref-macqueen1967)) because it is very simple to implement and because it seeks a partition in the form of Voronoi cells that is well suited to our problem, unlike other approaches such as spectral clustering ([Von Luxburg, 2007](bibliography.md#ref-luxburg2007)). The number of classes, denoted by $`N_p`$, is set as a fraction of the size of the set representing the version space.

### 6.3.2 Heuristic search for an experimental design

#### a. Monte Carlo tree search

The UCT algorithm described in [Section 3.3.3.a](chapter-3-machine-learning.md#sec-uct) is adapted here to take into account the nature of our problem, by introducing the notions of cost and budget as well as the specific properties of our problem. We refer to [Section 3.3.3](chapter-3-machine-learning.md#sec-mcts), which describes the algorithms of the MCTS family in general terms. For our problem, the construction and the traversal of trees are defined as follows.

We first place ourselves at the root node of the tree, whose child nodes represent the different possible choices for the first experiment. The tree is traversed and built at the same time. A tree traversal from the root to a leaf node defines a sequence of experiments. During such a traversal, at each node reached, a child node is chosen according to the policy $`\phi`$, such as the one described in [Section 3.3.3.a](chapter-3-machine-learning.md#sec-uct), which is based on the UCB criterion. The choice of this child node constitutes an *action*. If this node does not yet exist in the tree (i.e. if it has never been explored), it is created along the way. When the end of the sequence is reached, that is, when the cost of the sequence exceeds the available budget or when the horizon is reached, the associated utility is evaluated.

<div class="algorithm" id="alg-mcts">

**Algorithm 7.** MCTS: Monte Carlo tree search procedure

**Input:** Number of tree traversals: $`N`$; Set of experiments: $`\mathcal{E}_n`$; Version space: $`\mathcal{V}_n`$; Intermediate budget: $`\beta`$; Horizon: $`L`$; Selection policy: $`\phi`$; $`\mathcal{L}earner`$; $`\mathcal{R}eward`$

**Output:** Explored tree: $`tree`$

- $`tree = \{root\}`$
- **for** $`t \in 0\dots N`$ **do**
  - $`\mathcal{A} \gets \mathcal{E}_n`$
  - $`path = \{root\}`$
  - **while** $`b(path) < \beta \wedge \lvert path\rvert < L`$ **do**
    - $`action \gets \phi(tree, path, \mathcal{A})`$
    - $`node \gets getNode(tree, path, action)`$
    - **if** $`node = \emptyset`$ **then**
      - <em class="comment">// Addition of a child node associated with the selected action</em>
      - $`node \gets tree.addNode(path, action)`$
    - $`\mathcal{A} \gets \mathcal{A}\backslash\lbrace{action}\rbrace`$ <em class="comment">// Sequence of experiments without replicates</em>
    - $`path \gets path \cup node`$
  - $`\mathbf{s} \gets getAction(tree, path, \mathcal{E}_t)`$
  - $`x_{\mathbf{s},t} \gets \mathcal{R}eward(\mathbf{s}, \mathcal{V}_n, \mathcal{L}earner)`$
  - <em class="comment">// Backpropagation of the reward through the traversed path and its permutations</em>
  - **foreach** $`p \in permutation(path)`$ **do**
    - **if** $`p \notin tree`$ **then**
      - $`tree.addPath(p)`$
    - <em class="comment">// Update of the statistics of the visited nodes</em>
    - $`nodes \gets tree.getNode(p)`$
    - **foreach** $`node\in nodes`$ **do**
      - <em class="comment">// Accumulation of the rewards</em>
      - $`tree.reward\{node\} \gets tree.reward\{node\} + x_{\mathbf{s},t}`$
      - <em class="comment">// Increment of the number of visits</em>
      - $`tree.visit\{node\} \gets tree.visit\{node\} + 1`$
- **return** $`tree`$

</div>

A **backpropagation** phase is then carried out by assigning the value of this utility to each node of the sequence. This value can thus be used in the policy function $`\phi`$ for the future traversals in which these nodes may be involved. An important feature of our algorithm is that it exploits the invariance of the utility under permutation of the order of the experiments within a given sequence. The utility found is therefore propagated to all the nodes that belong to a path obtained by permutation of the experiments of the current path. This yields a significant gain in convergence time.

### 6.3.3 Utility computation algorithm {#sec-reward}

During the simulation phase of the MCTS algorithm, the algorithm computes a utility relating to the combination of experiments associated with the path traversed. [Algorithm 8](#alg-reward) computes this utility.

<div class="algorithm" id="alg-reward">

**Algorithm 8.** $`\mathcal{R}eward`$: General utility computation algorithm

**Data:** Currently available data: $`\mathbf{Y}_{\mathbf{s}_n}`$; Version space: $`\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})`$; Set of experiments: $`\mathcal{E}`$; Set of models: $`(\mathcal{M}_e)_{e\in\mathcal{E}}`$

**Input:** Optimality criterion: $`\mathit{criterion}`$; Combination of experiments: $`\mathbf{c}`$

**Output:** Utility of $`\mathbf{c}`$ according to the given criterion, given $`\mathbf{Y}_{\mathbf{s}_n}`$: $`x_\mathbf{c}`$

- <em class="comment">// Initialization</em>
- $`\mathbf{Y}_{\mathbf{c}} \gets \{\}`$
- $`\mathcal{M}_{\mathbf{c}} \gets \{\}`$
- <em class="comment">// Uniform draw from the version space (see</em> [Algorithm 6](#alg-versions)*)*
- $`\boldsymbol{\theta}^* \overset{unif}{\sim} \mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})`$
- <em class="comment">// Simulation of the data of each experiment in</em> $`\mathbf{c}`$
- **foreach** $`e \in \mathbf{c}`$ **do**
  - $`(f, h^e, \mathbf{u}^e, t_{0:K^e}, \mathbf{x}^e_0, \boldsymbol{\sigma}^e_{0:K^e}) \gets \mathcal{M}_e.getInfo()`$
  - $`\mathbf{Y}_e = \{\}`$
  - **foreach** $`k \in 0\dots K^e`$ **do**
    - <em class="comment">// Simulation of an experiment</em>
    - $`\mathbf{x}^e_k \gets f(\mathbf{x}^e_0, \mathbf{u}^e, t_k, \boldsymbol{\theta}^*)`$
    - <em class="comment">// Realization of a Gaussian noise</em>
    - $`\boldsymbol{\epsilon}_k^e \overset{unif}{\sim} \mathcal{N}(\mathbf{0}_{m_e},\operatorname{diag}(\boldsymbol{\sigma}^e_k)^2)`$
    - <em class="comment">// Simulation of the observations</em>
    - $`\mathbf{y}^e_k \gets h^e(\mathbf{x}^e_k,t_k) + \boldsymbol{\epsilon}_k^e`$
    - $`\mathbf{Y}_e \gets \mathbf{Y}_e\cup\{\mathbf{y}^e_k\}`$
  - <em class="comment">// Merging of the simulated data</em>
  - $`\mathbf{Y}_\mathbf{c} \gets \mathbf{Y}_\mathbf{c}\cup\mathbf{Y}_e`$
  - <em class="comment">// Model merging</em>
  - $`\mathcal{M}_\mathbf{c} \gets merge(\mathcal{M}_\mathbf{c}, \mathcal{M}_e)`$
- <em class="comment">// Merging of all the models</em>
- $`\mathcal{M}_{\mathbf{s}_n\cup\mathbf{c}} \gets merge(\mathcal{M}_{\mathbf{s}_n}, \mathcal{M}_\mathbf{c})`$
- <em class="comment">// Merging of the real data and the simulated data</em>
- $`\mathbf{Y}_{\mathbf{s}_n\cup\mathbf{c}} \gets \mathbf{Y}_{\mathbf{s}_n} \cup \mathbf{Y}_\mathbf{c}`$
- $`x_\mathbf{c} \gets utility(\mathcal{M}_{\mathbf{s}_n\cup\mathbf{c}}, \mathbf{Y}_{\mathbf{s}_n\cup\mathbf{c}}, \mathit{criterion})`$
- **return** $`x_\mathbf{c}`$

</div>

The $`\mathcal{R}eward`$ algorithm begins by choosing an "oracle" vector of parameters, $`\boldsymbol{\theta}^*`$, drawn uniformly from the current version space $`\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})`$. Using these values, a realization of each experiment is generated by simulating the model and generating a realization of the measurement noise. The algorithm then combines the simulated data and the real data available at step $`n`$ of EDEN, and creates the merged model in the same way as in the phase of estimation by model merging ([Section 6.2.1.a](#sec-fusion)). Finally, the procedure $`utility()`$, which will be described in the next section, computes the utility associated with the whole data set according to the type of optimality criterion chosen (defined by means of the hyperparameter $`criterion`$).

#### a. Utility for the minimization of uncertainty

In [Section 4.2.2](chapter-4-design-of-experiments.md#sec-optimalite) we presented the optimality criteria from the literature on optimal experimental design. These criteria make it possible to measure the utility of an experiment on the basis of the inverse of the Fisher information matrix or of the covariance matrix. They can be applied to our problem to compute the utility of a realization of a data set during the utility computation. We therefore propose three utility criteria that measure the uncertainty associated with the estimation from the covariance matrix.

Given a combination of experiments $`\mathbf{c}`$, let $`\hat{\boldsymbol{\theta}}|\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}=\tau(\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}})`$ denote the estimate of the parameter $`\boldsymbol{\theta}`$ from the merging of the data available at the $`n`$-th iteration of EDEN and the simulated data resulting from the combination of experiments $`\mathbf{c}`$. The three utility criteria are then written:

<div class="equation" id="eq-u_A">

```math
u_A(\mathbf{c},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}) = -\text{trace}\left(\text{Var}\left[\hat{\boldsymbol{\theta}}|\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}\right]\right)
\tag{6.6}
```

</div>

<div class="equation" id="eq-u_D">

```math
u_D(\mathbf{c},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}) = -\text{det}\left(\text{Var}\left[\hat{\boldsymbol{\theta}}|\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}\right]\right)
\tag{6.7}
```

</div>

<div class="equation" id="eq-u_E">

```math
u_E(\mathbf{c},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}) = -\max\left(\Lambda(\text{Var}\left[\hat{\boldsymbol{\theta}}|\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}\right])\right)
\tag{6.8}
```

</div>

#### b. Utility for bias reduction

Whereas the previous definitions of utility relied essentially on the properties of the estimate, taking into account the characteristics of the covariance matrix, the utility functions for bias reduction involve the oracle $`\boldsymbol{\theta}^*`$. This is of course only possible in the simulated game, in which we are able to compute these utilities in different scenarios: in the real world, since the true parameter is unknown, the utility value actually obtained cannot be verified.

<div class="equation">

```math
u_{bias}(\mathbf{c},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}},\boldsymbol{\theta}^*) = 1 - \frac{\left\|\boldsymbol{\theta}^* - \mathbb{E}_{\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}}\left[\boldsymbol{\theta}\right]\right\|_2}{\left\|\boldsymbol{\theta}^* - \mathbb{E}_{\mathbf{Y}_{\mathbf{s}_n}}\left[\boldsymbol{\theta}\right]\right\|_2}
\tag{6.9}
```

</div>

#### c. Utility for the reduction of the optimization error

The estimation of parameters from hidden and noisy data can be seen as an ill-posed inverse problem. Indeed, when one seeks to optimize the model with respect to the observations, it can happen that the so-called optimal solution is very far from reality. Although there exist so-called regularization techniques that act on the complexity of the model to mitigate this phenomenon, one can act on the choice of the data by using a utility function that takes this effect into consideration. We therefore propose a utility function that involves the optimal solution, the aim being to favor the experiments that reduce the gap between the true parameters and the optimal parameters.

<div class="equation" id="eq-u_opt">

```math
u_{opt}(\mathbf{c},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}},\boldsymbol{\theta}^*) = 1 - \displaystyle\frac{\left\|\boldsymbol{\theta}^* - \operatorname*{argmin}_{\boldsymbol{\theta}\in\mathcal{V}}\ell(\mathcal{M},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}})\right\|_2}{\left\|\boldsymbol{\theta}^* - \operatorname*{argmin}_{\boldsymbol{\theta}\in \mathcal{V}}\ell(\mathcal{M},\mathbf{Y}_{\mathbf{s}_n})\right\|_2}
\tag{6.10}
```

</div>

**Remark.** In equation [(6.10)](#eq-u_opt), it is assumed that the loss function has only one global optimum. Strictly speaking, nothing guarantees this uniqueness; consequently, in what follows, we will always consider the global optimum that is farthest from the true parameter, so as to have an estimate of the utility in the worst case.

#### d. Utility computed by UKF estimation

The Kalman filter can estimate both the *a posteriori* distribution of the hidden states and the parameters of a state-space model. In the case of a nonlinear model, the UKF estimation can be used to compute the utility by means of one of the optimality criteria based either on uncertainty reduction or on bias reduction. [Algorithm 9](#alg-ukf_utility) implements the utility computation using UKF to measure an optimality criterion relating to the set of parameters. This algorithm can be extended to evaluate a criterion relating to the hidden states, or to a combination of a subset of parameters and hidden states.

As in the phase of estimation from real data (described in [Section 6.2.1.a](#sec-fusion)), the estimation algorithm is applied to the model merged from the experiments already performed and the experiments resulting from the simulation phase of MCTS. To reduce the computation time, a single iteration is applied, which gives us, for each simulation, the immediate effect of the simulated data on the covariance and the expectation. At the end of the UKF estimation, the optimality criterion given by the user is computed from the expectations and covariance matrices calculated by the Kalman filter.

<div class="algorithm" id="alg-ukf_utility">

**Algorithm 9.** $`utility`$: Computation of the utility from the estimates provided by UKF

**Data:** Current estimate of $`\boldsymbol{\theta}`$: $`\left(\hat{\boldsymbol{\mu}}_{\Theta_{0}},\hat{\mathbf{\Sigma}}_{\Theta_0}\right)`$; Optimality criterion: $`\mathit{criterion}`$

**Algorithms:** Parameter estimation: $`\mathcal{UKF}`$

**Input:** Oracle: $`\boldsymbol{\theta}^*`$; Merged model: $`\mathcal{M}`$; Merged data: $`\mathbf{Y}`$

**Output:** Utility: $`u`$

- $`(F, H, \mathbf{x}_0, \mathbf{u}, t_{0:K}, \mathbf{\Sigma}^\mathcal{Y}_{0:K}) \gets getInfo(\mathcal{M})`$
- <em class="comment">// Update of the a priori through one iteration of UKF</em>
- $`\left[\hat{\boldsymbol{\mu}}_{\Theta|_{\mathbf{Y}}}, \hat{\mathbf{\Sigma}}_{\Theta|_{\mathbf{Y}}}\right] \gets \mathcal{UKF}(\mathbf{Y},\hat{\boldsymbol{\mu}}_{\Theta_{0}}, \hat{\mathbf{\Sigma}}_{\Theta_0}, F, H, \mathbf{x}_0, \mathbf{u}, t_{0:K}, \mathbf{\Sigma}^\mathcal{Y}_{0:K})`$
- <em class="comment">// Computation of the optimality criterion</em>
- **switch** $`\mathit{criterion}`$ **do**
  - **case** 'A-optimality' **do**
    - **return** $`u_A=-\operatorname{Tr}(\hat{\mathbf{\Sigma}}_{\Theta|_{\mathbf{Y}}})`$
  - **case** 'D-optimality' **do**
    - **return** $`u_D=-\det(\hat{\mathbf{\Sigma}}_{\Theta|_{\mathbf{Y}}})`$
  - **case** 'E-optimality' **do**
    - **return** $`u_E=-\max(\{\lambda \in \Lambda(\hat{\mathbf{\Sigma}}_{\Theta|_{\mathbf{Y}}})\})`$
  - **case** 'Bias-reduction' **do**
    - <em class="comment">// Computation of the bias of the posterior</em>
    - **return** $`\displaystyle u_{bias}= 1 - \frac{\|\boldsymbol{\theta}^* - \hat{\boldsymbol{\mu}}_{\Theta_{0}}\|_2}{\|\boldsymbol{\theta}^* - \hat{\boldsymbol{\mu}}_{\Theta|_{\mathbf{Y}}}\|_2}`$

</div>

#### e. Utility computed using the Nelder-Mead algorithm

Strictly speaking, the utility $`u_{opt}`$ described above would require the use of a global optimization algorithm in order to determine the solution $`\operatorname*{argmin}_{\boldsymbol{\theta}\in\mathcal{V}}\ell(\mathcal{M},\mathbf{Y}_{1:n+n_c})`$. In practice, however, this approach is far too costly for the utility computation. In order to reduce computation times, the solution we propose consists in first evaluating the objective function on the finite number of candidates of the version space, and then applying a global optimization algorithm starting from the best candidates. The Nelder-Mead algorithm can be initialized with a simplex: we therefore initialize the algorithm with the $`d+1`$ best candidates, where $`d`$ is the dimension of the parameter vector.

<div class="algorithm" id="alg-nelder_mead_utility">

**Algorithm 10.** $`utility`$: Computation of the utility using the Nelder-Mead method

**Data:** Version space: $`\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})`$; Loss function: $`\ell`$

**Input:** Surrogate oracle: $`\boldsymbol{\theta}^*`$; Merged model: $`\mathcal{M}_{\mathbf{s}_n}`$; Merged data: $`\mathbf{Y}_{\mathbf{s}_n}`$

**Output:** Utility: $`u_{opt}`$

- <em class="comment">// Retrieval of the current best solution</em>
- $`\boldsymbol{\theta}_{old}^{opt}\gets\operatorname*{argmin}_{\boldsymbol{\theta}\in\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})}\ell(\mathcal{M}_{\mathbf{s}_n},\mathbf{Y}_{\mathbf{s}_n},\boldsymbol{\theta})`$
- <em class="comment">// Creation of a simplex from a random draw over the version space</em>
- $`\mathbf{\Theta_{init}}\gets \{\mathbf{\Theta}\in\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})^{d+1}\text{ / } \forall \boldsymbol{\theta} \in \mathbf{\Theta},  \boldsymbol{\theta}\sim\mathbf{Y}_{\mathbf{s}_n}\}`$
- <em class="comment">// Apply the Nelder-Mead algorithm</em>
- $`\boldsymbol{\theta}_{new}^{opt}\gets nelderMead(\ell,\mathcal{M},\mathbf{Y},\mathbf{\Theta_{init}})`$
- <em class="comment">// Computation of the reward</em>
- **return** $`u_{opt}=1-\frac{\|\boldsymbol{\theta}^* - \boldsymbol{\theta}^{opt}_{new}\|_2}{\|\boldsymbol{\theta}^* - \boldsymbol{\theta}^{opt}_{old}\|_2}`$

</div>

## 6.4 Discussion

### 6.4.1 Model discrimination

In some works, such as those of Kreutz and Timmer ([2009](bibliography.md#ref-kreutz2009)), different candidate models are compared using classical criteria of the AIC type (Akaike Information Criterion). The authors stress the fact that an experimental design that is optimal for model discrimination will not necessarily be so for parameter estimation, and they raise the problem of defining a combined criterion that integrates these two objectives. This type of problem could perfectly well find its place in our approach too, even though we work here in a framework in which the structure of the model is given.

### 6.4.2 Taking a limited budget into account

This constraint is rarely included in works with objectives similar to ours, such as those of Galvanin et al. ([2007](bibliography.md#ref-galvanin2007)), Asprey and Macchietto ([2000](bibliography.md#ref-asprey2000)), Kreutz and Timmer ([2009](bibliography.md#ref-kreutz2009)) and Franceschini and Macchietto ([2008](bibliography.md#ref-franceschini2008)). In that case, the aim is simply to find which experiments to perform, in a number fixed in advance. In our approach, this corresponds to imposing an identical unit budget for each experiment and to fixing the search horizon during the traversal of the tree. This simplification is valuable for testing the operation of the algorithms, but the introduction of a differential cost per type of experiment seems important with regard to the realism of the approach and to its applicability in helping biologists.

### 6.4.3 Anticipation of future experiments

To our knowledge, there is no approach to the design of experiments in the literature that makes it possible to anticipate future experiments when making a recommendation. Because of the complexity of the utility measures, time constraints make it necessary to adopt a greedy strategy, which consists in choosing one experiment among others without testing their combination. Although anticipating experiments in the short or medium term may be beneficial to the design of experiments, this type of strategy adds too much complexity unless the number of experiments is considerably reduced, at the risk of discarding a combination of experiments that is potentially useful in the long term.

Our approach makes such a strategy conceivable by providing an approximate solution to the problem. The idea is that, instead of precisely computing the utility of all the possible sequences of experiments, one can iteratively approximate these utilities by favoring the most promising scenarios. This type of approach is made possible by tree search algorithms (MCTS) and bandit-type algorithms, which allow an efficient allocation of computational resources.

## Summary

In this chapter, we presented EDEN, a meta-algorithm that automatically solves the problem of sequential design of experiments for the estimation of dynamical systems. To our knowledge, this is the first application of an active learning approach capable of anticipation for the estimation of the parameters of a dynamical system. EDEN essentially relies on the construction, exploration and exploitation of a Monte Carlo search tree at each step of the recommendation of experiments.

The utility of an experiment is evaluated by calling, on the one hand, on simulations of the dynamical system and, on the other hand, on a parameter estimation algorithm capable of processing heterogeneous data resulting from perturbations of different types. By way of example, we proposed two algorithms, one based on UKF and the other on ESS. In the case of the UKF algorithm, we propose an original methodology for best merging the data, which consists in artificially building a merged model. For each of these two algorithms, we defined how to build a sample of the version space that is used in the subsequent recommendation phase.

In the experiment recommendation module, we adapted the MCTS algorithm to take into account the budget and the cost of the different experiments. Since the computation of the utility of a set of experiments associated with a leaf of the tree is invariant under permutation, we reduced the complexity of the utility computation by implementing a transposition mechanism that makes it possible to propagate a utility to an unvisited node.
