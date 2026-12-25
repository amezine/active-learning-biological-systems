# Chapter 4. Design of experiments for the parametric estimation of models {#chap-StateOfArt}

<div class="epigraph">

*"It is theory which decides what can be observed."*

Albert Einstein

</div>

We are interested here in design of experiments in the framework of a parametric model estimation problem. The definition of an experiment is to be understood in the broad sense, since it can include the mode of observation, the variables to be observed, the temporal resolution, as well as the experimental conditions and the type of perturbations to be applied to the system under study.

## 4.1 Design of experiments

### 4.1.1 Classical and model-based experimental design

In the field of design of experiments, two types of approaches can be distinguished.

1. **The *Black-Box Design of Experiment* approach.** The classical approach, introduced by Ronald Fisher in 1935, is referred to as **Black-box Design of Experiment** by Franceschini and Macchietto ([2008](bibliography.md#ref-franceschini2008)). This approach relies on *behavioral models* ([Walter and Pronzato, 1997](bibliography.md#ref-Walter1997)) that link the *factors* (control variables of a system) and the responses (outputs of the system) during an experiment. In this approach, designing an experiment consists in deciding on the combination of factors that produces the most informative response about the characteristics of the system. In contrast to so-called mechanistic or phenomenological models, the main objective of a behavioral model is to produce a behavior equivalent to that of the real system without seeking to reproduce all the causal chains of the various processes that compose it. In practice, these models are chosen arbitrarily from a family of models, generally linear or quadratic. This approach is mainly suited to static problems in which the factors and responses do not vary over time. It makes use of factorial designs (full factorial, fractional factorial, simplex, or Plackett-Burman designs) described by Tinsson ([2010](bibliography.md#ref-tinsson2010)). Since this type of approach is poorly suited to dynamical systems, we will focus here on the second type of approach, that of *model-based* experimental designs.
2. **The *Model-Based Design of Experiment* approach.** Model-based design of experiment (**MBDOE**) ([Galvanin et al., 2007](bibliography.md#ref-galvanin2007); [Franceschini and Macchietto, 2008](bibliography.md#ref-franceschini2008); [Galvanin et al., 2010](bibliography.md#ref-galvanin2010)) relies on *phenomenological models* ([Walter and Pronzato, 1997](bibliography.md#ref-Walter1997)) that aim to identify the mechanisms underlying the operation of a system. These models derive from knowledge of the fundamental principles of the science involved (physics, chemistry or biology, for example) and exploit all the available knowledge, more or less complete, of the structure of the system. A major advantage of this type of approach is that it offers an appropriate framework for the design of experiments for dynamical systems ([Shirt et al., 1994](bibliography.md#ref-shirt1994)).

### 4.1.2 General approach for model selection and parametric estimation

Franceschini and Macchietto ([2008](bibliography.md#ref-franceschini2008)) present a general approach for the design of experiments applied to parameter estimation (see [Figure 4.1](#fig-mbdoe)). It is broken down into three steps.

1. **Identifiability and sensitivity analysis.** This first step does not require processing experimental data but consists of a mathematical analysis of the proposed candidate models. During this phase, we first determine whether the models are structurally identifiable (see [Section 2.3](chapter-2-parametric-identification.md#sec-identifiability)). A sensitivity analysis is then carried out. Sensitivity analysis can, among other things, help identify the relevant experiments to consider for the next step. The reader is referred to the thesis of Dobre ([2010](bibliography.md#ref-dobre2010)), which deals in detail with these notions of identifiability and of local or global sensitivity.
2. **Model discrimination.** Once the sensitivity analyses are completed, we obtain a number of identifiable and eligible models from which the most adequate model (or models) must be selected. The next step then consists in choosing the most discriminating experiments possible. We then enter a cycle in which experiments are planned and then performed, after which the parameters of the models are estimated from the new data, progressively eliminating the non-conforming models until, ideally, a single final model is obtained.
3. **Parameter precision.** The last step consists in estimating as precisely as possible the parameters of the model selected during the previous steps. Two types of approaches can be considered: the sequential approach and the parallel approach. The sequential approach consists in identifying an experiment, performing it, and iterating this process using the information acquired in this way. This approach is classically favored when the experiments have a high cost, which implies that their number will be limited and their choice crucial, or when the equipment does not allow several experiments to be performed simultaneously. The experiments must also be short enough for it to be possible to run them one by one in a reasonable total time. In the parallel approach, several experiments are performed simultaneously: the user must therefore define these experiments using only the previously accumulated data, if any. In this case, the data collected are thus not exploited immediately but only once the whole series of simultaneous experiments is finished, as described in [Figure 4.1](#fig-mbdoe). One can guess that the sequential approach will be safer, because in this case the decisions are made using the most recent information. Nevertheless, the parallel approach may have practical advantages, notably if it is linked to technical constraints. A hybrid approach that alternates between the two types of approaches can also be imagined.

<figure id="fig-mbdoe">

![General approach for model-based design of experiments ](images/mbdoe.svg)

<figcaption>

**Figure 4.1.** General approach for model-based design of experiments ([Franceschini and Macchietto, 2008](bibliography.md#ref-franceschini2008)).

</figcaption>
</figure>

## 4.2 Optimal experimental design {#sec-oed}

This section is largely based on the book by Atkinson et al. ([2007](bibliography.md#ref-atkinson2007)). The framework of "optimum" experimental design was first introduced in Kiefer ([1959](bibliography.md#ref-kiefer1959)). While this work did not meet with great success at the time[^ch4-kiefer], it was not until later work ([Atkinson, 1996](bibliography.md#ref-atkinson1996)) that the contribution of Jack Kiefer's theory to the design of experiments and the verification of their optimality was brought to the fore.

[^ch4-kiefer]: Kiefer presented this work, carried out during a sabbatical year, to the Royal Society. A discussion followed which, to Kiefer's surprise, turned out to be rather negative. At the end, Kiefer was thanked "sarcastically" ([Atkinson, 1996](bibliography.md#ref-atkinson1996); [Lehmann, 2007](bibliography.md#ref-lehmann2007)).

We consider the parametric model [(4.1)](#eq-parametric_model) describing an observed phenomenon $`\mathbf{y}=(y_1,y_2,\cdots,y_n)`$ that depends on *factors* $`\mathbf{u} = (u_1, u_2, \cdots,u_m)`$ with unknown parameters $`\boldsymbol{\theta}\in\mathbb{R}^d`$. We assume an additive, homoscedastic and unbiased observation error $`\boldsymbol{\epsilon} =(\epsilon_1,\epsilon_2,\cdots,\epsilon_n)`$, each component of which is independent of the others. In this context, defining an experimental design amounts to selecting and modifying the values of the appropriate factors. [Figure 4.2](#fig-experiment) shows the diagram of the experiment model considered.

<figure id="fig-experiment">

![Diagram of the experiment model](images/experiment.svg)

<figcaption>

**Figure 4.2.** Diagram of the experiment model. The experimenter acts on the different factors $`(u_i)_{i=1\dots m}`$ and observes the response of the system $`\mathbf{y}`$ with an error $`\boldsymbol{\epsilon}_i`$.

</figcaption>
</figure>

<div class="equation" id="eq-parametric_model">

```math
\begin{aligned}
\mathbf{y}_i &=f(\mathbf{u}, \boldsymbol{\theta})+\epsilon_i\\
\text{where }\forall i\text{, }\epsilon_i &\sim \mathcal{N}(0,\sigma^2)\\
\text{and }\forall i&\neq j\text{, cov}(\epsilon_i,\epsilon_j) = 0.
\end{aligned}
\tag{4.1}
```

</div>

In this case, the estimate of the parameter vector $`\hat{\boldsymbol{\theta}}`$ according to the least-squares criterion is given by the following optimization problem:

<div class="equation">

```math
\hat{\boldsymbol{\theta}} = \operatorname*{argmin}_{\boldsymbol{\theta}\in\mathbb{R}^d} \left(\mathbf{y} - f(\mathbf{u},\boldsymbol{\theta})\right)^\mathsf{T}\left(\mathbf{y} - f(\mathbf{u},\boldsymbol{\theta})\right)
\tag{4.2}
```

</div>

If $`f`$ is linear, there is an explicit formulation of the estimate $`\hat{\boldsymbol{\theta}}`$. On the other hand, if $`f`$ is even only partially nonlinear with respect to the parameter $`\boldsymbol{\theta}`$, its estimate $`\hat{\boldsymbol{\theta}}`$ can only be found iteratively.

### 4.2.1 Linear case

We first consider the case of a linear model, before extending to the nonlinear case. In this case, the model is expressed in the form $`f(\boldsymbol{\theta}) = \mathbf{F}\boldsymbol{\theta}`$, where $`\mathbf{F}`$ is a matrix of size ($`n\times d`$). The optimization problem then becomes the following linear regression problem:

<div class="equation" id="eq-lsq1">

```math
\hat{\boldsymbol{\theta}} = \operatorname*{argmin}_{\boldsymbol{\theta}\in\mathbb{R}^d} (\mathbf{y}-\mathbf{F}\boldsymbol{\theta})^\mathsf{T}(\mathbf{y}-\mathbf{F}\boldsymbol{\theta})
\tag{4.3}
```

</div>

Assuming that the matrix $`\mathbf{F}^\mathsf{T}\mathbf{F}`$ is invertible, it follows that problem [(4.3)](#eq-lsq1) has a unique solution [(4.4)](#eq-lsq2), obtained by setting the gradient of the objective function to zero.

<div class="equation" id="eq-lsq2">

```math
\hat{\boldsymbol{\theta}} = (\mathbf{F}^\mathsf{T} \mathbf{F})^{-1}\mathbf{F}^\mathsf{T}\mathbf{y}
\tag{4.4}
```

</div>

According to [(4.4)](#eq-lsq2), the estimate $`\hat{\boldsymbol{\theta}}`$ is expressed as a linear combination of observations drawn from a normal distribution: we can therefore deduce that $`\hat{\boldsymbol{\theta}}`$ is normally distributed. Its covariance matrix is written:

<div class="equation">

```math
var[\hat{\boldsymbol{\theta}}] = \sigma^2 (\mathbf{F}^\mathsf{T} \mathbf{F})^{-1}
\tag{4.5}
```

</div>

This expression involves the *Fisher information matrix* (FIM), which is expressed in the present case as $`\boldsymbol{\mathcal{I}}=\mathbf{F}^\mathsf{T} \mathbf{F}`$. This quantity is decisive in the choice of the experiments to be performed to obtain the data: the "larger" the FIM (in a sense that will be defined in the following paragraph), the smaller the terms of the covariance matrix of $`\hat{\boldsymbol{\theta}}`$, and the associated experiment can be considered informative.

### 4.2.2 Optimality criteria {#sec-optimalite}

The optimality criteria presented below are based on the interpretation, by means of a scalar value, of the minimization of the inverse of the FIM $`\mathbf{M}`$ (or, equivalently, the minimization of the covariance matrix $`\mathbf{\Sigma}`$) relative to the estimated parameter vector $`\hat{\boldsymbol{\theta}}`$. Only the most commonly used criteria are presented here, namely the *A*-, *D*- and *E*-optimality criteria. For an experiment $`e`$, we denote by $`\boldsymbol{\mathcal{I}}(e)`$ its FIM, and by $`e^*`$ the optimal experiment. $`\boldsymbol{\mathcal{I}}(e)`$ is always assumed to be invertible.

<div class="definition">

**Definition 4.1** (A-optimality).
An experimental design is said to be *A*-optimal (*A* stands for *Average*) if it minimizes the average of the variances of the estimators or, equivalently, if it minimizes the trace of the inverse of the FIM.

<div class="equation">

```math
e^* = \operatorname*{argmin}_{e\in\mathcal{E}}\left(\operatorname{Tr}(\boldsymbol{\mathcal{I}}(e)^{-1})\right)
```

</div>
</div>

<div class="definition">

**Definition 4.2** (D-optimality).
An experimental design is said to be *D*-optimal (*D* for *Determinant*) if it minimizes the determinant of the inverse of the FIM.

<div class="equation">

```math
e^* = \operatorname*{argmin}_{e\in\mathcal{E}}\left(\text{det}(\boldsymbol{\mathcal{I}}(e)^{-1})\right)
```

</div>
</div>

<div class="definition">

**Definition 4.3** (E-optimality).
An experimental design is said to be *E*-optimal (*E* for *Eigenvalue*) if it minimizes the largest eigenvalue of the inverse of the FIM.

<div class="equation">

```math
e^* = \operatorname*{argmin}_{e\in\mathcal{E}}\left(\max(\{\lambda\in\Lambda(\boldsymbol{\mathcal{I}}(e)^{-1})\}\right)
```

</div>
</div>

[Figure 4.3](#fig-optimality) illustrates these different notions of optimality with reference to the confidence regions for a parameter vector in $`\mathbb{R}^2`$:

- The E-optimality criterion, aimed at reducing the largest eigenvalue of $`\boldsymbol{\mathcal{I}}^{-1}`$, tends to reduce the size of the confidence region of the parameters in the direction of the eigenvector associated with the largest eigenvalue.
- Since the trace of a matrix is also equal to the sum of its eigenvalues, and since the axes of the ellipsoid delimiting the confidence region are directed along the associated eigenvectors, A-optimality tends to reduce the average length of the axes of the ellipsoid.
- Finally, since the determinant is equal to the product of the eigenvalues, D-optimality reduces the volume (the area in 2D) of the confidence region.

Because of these properties, the D-optimality criterion is often preferred to the other two ([Walter and Pronzato, 1997](bibliography.md#ref-Walter1997)).

<figure id="fig-optimality">

![Geometric interpretation in dimension of the A-, D- and E-optimality criteria](images/optimality.svg)

<figcaption>

**Figure 4.3.** Geometric interpretation in dimension $`d=2`$ of the A-, D- and E-optimality criteria. The pink region is the $`\alpha\%`$ confidence ellipsoid (generally 95%) of the parameters. The diameter of the dotted circle is exactly equal to the mean of the major axis and the minor axis of the ellipse ([Franceschini and Macchietto, 2008](bibliography.md#ref-franceschini2008); [Mazur, 2012](bibliography.md#ref-mazur2012)).

</figcaption>
</figure>

Later, Kiefer ([1975](bibliography.md#ref-kiefer1975)) introduced the notion of universal optimality, a definition of which is as follows:

<div class="definition">

**Definition 4.4** (Universal optimality).
An experimental design $`e^*`$ is said to be universally optimal if $`e^*`$ minimizes $`\phi(\boldsymbol{\mathcal{I}}(e))`$, where $`\phi`$ is a scalar function with the following properties:

1. $`\phi`$ is convex.
2. $`\phi(\alpha \boldsymbol{\mathcal{I}}(e))`$ is non-increasing as a function of $`\alpha>0`$.
3. $`\phi`$ is invariant under permutation of the rows and columns of $`\boldsymbol{\mathcal{I}}(e)`$.
</div>

A-, D- and E-optimality are particular cases of universal optimality ([Tinsson, 2010](bibliography.md#ref-tinsson2010)).

### 4.2.3 Nonlinear case

In the nonlinear case, the estimate $`\hat{\boldsymbol{\theta}}`$ is generally not available in analytical form, and its value must be approximated using iterative algorithms. The optimality criteria described above can be adapted by resorting to the Taylor approximation, as suggested by Box and Wilson ([1951](bibliography.md#ref-box1951)).

**Taylor's formula** (for a multivariate function). Let $`f:\mathbb{R}^n\mapsto\mathbb{R}`$ be a function that is $`k`$ times differentiable at the point $`\mathbf{a}\in \mathbb{R}^n`$. Then there exists $`h_\alpha:\mathbb{R}^n\mapsto\mathbb{R}`$ such that:

<div class="equation">

```math
\begin{aligned}
f(x) &= \sum_{|\alpha| \leq k}\frac{D^{\alpha}f(\mathbf{a})}{\alpha !}(\mathbf{x}-\mathbf{a})^\alpha + \sum_{|\alpha| = k}h_\alpha(\mathbf{x})(\mathbf{x}-\mathbf{a})^\alpha\\
\lim\limits_{\mathbf{x} \to \mathbf{a}}h_{_\alpha}(\mathbf{x}) &= 0 \\
\text{where we write }D^{\alpha}f &= \frac{\partial^{|\alpha|}f}{\partial x_{1}^{\alpha_1}\dots \partial x_{n}^{\alpha_n}}
\end{aligned}
\tag{4.6}
```

</div>

To illustrate the linearization method, consider the simple case of a model with a univariate response, as is done by Mazur ([2012](bibliography.md#ref-mazur2012)). In this case we can write:

<div class="equation">

```math
E(\mathbf{y}) = \left(
\begin{array}{c}
 f(u_1, \boldsymbol{\theta}) \\
 \vdots           \\
 f(u_m, \boldsymbol{\theta})
\end{array}
\right)
\tag{4.7}
```

</div>

Applying a first-order approximation to $`f`$ at $`\boldsymbol{\theta} = \hat{\boldsymbol{\theta}}`$, we obtain:

<div class="equation">

```math
E(\mathbf{y}) \approx \left(
\begin{array}{c}
f(u_1,\hat{\boldsymbol{\theta}}) + \sum_{k=1}^{d}{\frac{\partial f(u_1,\boldsymbol{\theta})}{\partial \theta_k}\left|_{\boldsymbol{\theta} = \hat{\boldsymbol{\theta}} }\right.\cdot (\theta_k-\hat{\theta_k})}\\
\vdots\\
f(u_m,\hat{\boldsymbol{\theta}}) + \sum_{k=1}^{d}{\frac{\partial f(u_m,\boldsymbol{\theta})}{\partial \theta_k}\left|_{\boldsymbol{\theta} = \hat{\boldsymbol{\theta}} }\right.\cdot (\theta_k-\hat{\theta_k})}
\end{array}
\right)
\tag{4.8}
```

</div>

<div class="correction" id="corr-7">

> **Erratum**
>
> **Correction 7 (not in the original).**
> The sums run over $`k`$, but the original multiplies each derivative by $`(\theta_i-\hat{\theta_i})`$. It is now $`(\theta_k-\hat{\theta_k})`$. In the last line, $`f(u_n,\hat{\boldsymbol{\theta}})`$ is now $`f(u_m,\hat{\boldsymbol{\theta}})`$, as in (4.7). An extra closing parenthesis was removed from both lines.
>
> See the [list of corrections](corrections.md#c7).

</div>

From this we deduce the following linear equation:

<div class="equation">

```math
E(\mathbf{y}) - \left(
\begin{array}{c}
 f(u_1, \boldsymbol{\theta}) \\
 \vdots           \\
 f(u_m, \boldsymbol{\theta})
\end{array}
\right)
= \mathbf{F}(\boldsymbol{\theta}-\hat{\boldsymbol{\theta}})
\tag{4.9}
```

</div>

where $`\mathbf{F}`$ is the sensitivity matrix of the response $`f`$ with respect to the parameters.

<div class="equation">

```math
\mathbf{F} = \left.\left(
\begin{array}{ccc}
\frac{\partial f(u_1,\boldsymbol{\theta})}{\partial \theta_1} & \dots &\frac{\partial f(u_1,\boldsymbol{\theta})}{\partial \theta_d} \\
 \vdots           & \ddots & \vdots\\
 \frac{\partial f(u_m,\boldsymbol{\theta})}{\partial \theta_1} & \dots & \frac{\partial f(u_m,\boldsymbol{\theta})}{\partial \theta_d}
\end{array}
\right)\right|_{\boldsymbol{\theta} = \hat{\boldsymbol{\theta}}}
\tag{4.10}
```

</div>

The formulas described above are then applied to the matrix $`\mathbf{F}`$.

Other examples of optimality criteria can be found in the review by Kreutz and Timmer ([2009](bibliography.md#ref-kreutz2009)), which also includes criteria for the problem of designing experiments to discriminate between different model structures (the structure being assumed known in our problem).

## 4.3 Bayesian experimental design {#sec-BED}

This section is inspired by the thesis work of Johanna Mazur ([Mazur, 2012](bibliography.md#ref-mazur2012)) devoted to Bayesian experimental design for the inference of gene regulatory networks. For a more in-depth study of the subject, notably in other application settings, the reader may refer to Chaloner and Verdinelli ([1995](bibliography.md#ref-chaloner1995)). Also called BED (for Bayesian Experimental Design), this theory, first introduced in Lindley ([1972](bibliography.md#ref-lindley1972)), relies on elements of the Bayesian approach and of decision theory.

In a Bayesian experimental design, we place ourselves in the framework of the Bayesian estimation (introduced in [Appendix A](appendix-a-bayesian-inference.md#chap-bayesian_inference)) of the parameter $`\boldsymbol{\theta} \in \Theta`$ to be estimated.

A Bayesian experimental design is characterized by the following elements:

1. A distribution over the parameters characterized by a density $`p(\theta)`$.
2. A distribution over the observed response $`\mathbf{y}`$ of the system during an experiment $`e\in \mathcal{E}`$, characterized by the conditional density (called the *likelihood*) $`p(\mathbf{y}\mid \boldsymbol{\theta})`$.
3. A utility function $`u(e, \boldsymbol{\theta}, \mathbf{y})`$ describing the utility of performing the experiment $`e`$ and thus of collecting the data $`\mathbf{y}`$ when the model takes the value $`\boldsymbol{\theta}`$ as parameters.

We then define the expected utility [(4.11)](#eq-EU) of an experiment as the expectation, over all possible parameterizations and all the data that may result from this experiment, of the utility weighted by the likelihood.

<div class="definition">

**Definition 4.5** (Expected utility).
<div class="equation" id="eq-EU">

```math
U(e) = \int_{\mathbf{y}\in \mathcal{Y}}\int_{\boldsymbol{\theta}\in \Theta} u(e, \boldsymbol{\theta}, \mathbf{y})p(\mathbf{y}|e)d\boldsymbol{\theta} d\mathbf{y}
\tag{4.11}
```

</div>
</div>

An optimal Bayesian experimental design consists in choosing the experiment that maximizes the expected utility [(4.12)](#eq-MEU).

<div class="definition">

**Definition 4.6.** Maximum expected utility ([DeGroot, 1970](bibliography.md#ref-degrooth1970))
<div class="equation" id="eq-MEU">

```math
e^* = \operatorname*{argmax}_{e\in\mathcal{E}}\int_{\mathbf{y}\in \mathcal{Y}}\int_{\boldsymbol{\theta}\in \Theta} u(e, \boldsymbol{\theta}, \mathbf{y})p(\mathbf{y}|e)d\boldsymbol{\theta} d\mathbf{y}
\tag{4.12}
```

</div>
</div>

It then remains to construct a utility function suited to the expected objectives of the experiments. Indeed, "an experimental design that is optimal for parametric estimation is not necessarily so for prediction" ([Chaloner and Verdinelli, 1995](bibliography.md#ref-chaloner1995)).

### 4.3.1 Utility functions

Even when focusing solely on the task of parametric estimation, it is possible to construct different utility functions that are more or less appropriate.

**Shannon information.** Lindley ([1956](bibliography.md#ref-lindley1956)) proposes to use the *expected Shannon information*[^ch4-kl] as a suitable utility function:

[^ch4-kl]: Or, equivalently, the *expected Kullback-Leibler divergence*.

<div class="equation" id="eq-shannon">

```math
U(e) = \int_{\mathbf{y}\in\mathcal{Y}}\int_{\boldsymbol{\theta}\in\Theta}\text{log}\left(\frac{p(\boldsymbol{\theta}|\mathbf{y},e)}{p(\theta)}\right) p(\boldsymbol{\theta}|\mathbf{y},e) p(\mathbf{y}|e)d\boldsymbol{\theta} d\mathbf{y}
\tag{4.13}
```

</div>

**Negative expected posterior variance.** When the expected objective is a point estimate of the parameters, the following utility is appropriate:

<div class="equation" id="eq-quadratic_loss">

```math
U(e) = -\int_{\mathbf{y}\in\mathcal{Y}}(\boldsymbol{\theta} - \hat{\boldsymbol{\theta}})^\mathsf{T} A (\boldsymbol{\theta} - \hat{\boldsymbol{\theta}}) p(\boldsymbol{\theta}|\mathbf{y},e) p(\mathbf{y}|e)d\boldsymbol{\theta} d\mathbf{y}
\tag{4.14}
```

</div>

where $`A`$ is a symmetric positive definite matrix.

## 4.4 Sequential experimental design

Sequential design of experiments consists of an alternation between the phases of estimation and of design of experiments (see [Figure 4.4](#fig-sequential)), whereas in non-sequential design of experiments, a single experimental design is proposed and then carried out. This approach arose from the work on sequential analysis by Wald ([1945](bibliography.md#ref-wald1945)) in the framework of statistical hypothesis testing, which was then generalized to the optimal selection of experiments for estimation by Chernoff ([1959](bibliography.md#ref-chernoff1959), [1972](bibliography.md#ref-chernoff1972), [1981](bibliography.md#ref-chernoff1981)). The general idea is based on the fact that the first experiments may provide enough information to avoid needlessly performing other costly experiments. We therefore seek to identify a subsequence of experiments that is as efficient as possible.

<figure id="fig-sequential">

![Sequential design of experiments](images/sequential.svg)

<figcaption>

**Figure 4.4.** Sequential design of experiments.

</figcaption>
</figure>

At each iteration, new data $`\mathbf{y}_{i}`$ must be taken into account in the current estimate $`\hat{\boldsymbol{\theta}}_i`$. The most naive way to proceed would be to average the estimates obtained from each individual experiment. Denoting by $`\hat{\boldsymbol{\theta}}(i)`$ the estimate from the $`i`$-th observation $`\mathbf{y}_i`$ and by $`\hat{\boldsymbol{\theta}}_k`$ the estimate at step $`k`$ from all the experiments performed up to step $`k`$, we would obtain:

<div class="equation">

```math
\hat{\boldsymbol{\theta}}^k = \frac{1}{k}\sum_{i=1}^{k}\hat{\boldsymbol{\theta}}(i)
\tag{4.15}
```

</div>

However, as Walter and Pronzato ([1997](bibliography.md#ref-Walter1997)) indicate, it is strongly advised not to proceed in this way, because each estimate $`\hat{\boldsymbol{\theta}}(i)`$ is biased ([Box, 1971](bibliography.md#ref-box1971)), which offers no guarantee that $`\hat{\boldsymbol{\theta}}_k`$ converges to the true parameter as the number of experimental data $`k`$ tends to infinity. It is therefore preferable, although computationally more expensive, to estimate $`\hat{\boldsymbol{\theta}}_k`$ from the full data set $`\mathbf{Y}_k=\cup_{i=1}^{k}\{\mathbf{y}_{i}\}`$, and to do so at each iteration.

### 4.4.1 Bayesian sequential experimental design

Bayesian experimental designs lend themselves particularly well to a sequential approach. In a sequential Bayesian approach, at each iteration the *a posteriori* probability over the parameters obtained from the previous experiments serves as the *a priori* density for future estimates, in the spirit of this maxim:

> *Today's posterior is tomorrow's prior*.

Several strategies have been developed in the literature. Berry ([1985](bibliography.md#ref-berry1985)) develops a "bandit" approach (see [Section 3.3.2](chapter-3-machine-learning.md#sec-bandit)). Hybrid approaches (mixing sequential and parallel experimental designs), which make it possible to define groups of experiments sequentially, have also been considered by Zacks ([1977](bibliography.md#ref-zack1977)) and Ridout ([1995](bibliography.md#ref-ridout1995)).

### 4.4.2 Experimental design by active learning {#sec-next_experiment}

The disciplines of active learning and of design of experiments were developed separately by the machine learning and statistics communities. The fact remains that these two disciplines share the same purpose, which is to maximize the utility of the data or of the experiments. It is therefore not surprising that several works combine these two disciplines ([Mary, 2005](bibliography.md#ref-mary2005); [Singh et al., 2005](bibliography.md#ref-singh2005); [Ho et al., 2011](bibliography.md#ref-ho2011); [Pauwels, 2013](bibliography.md#ref-pauwels2013); [Pauwels et al., 2014](bibliography.md#ref-pauwels2014)). Of particular interest is the work of Pauwels ([2013](bibliography.md#ref-pauwels2013)) and Pauwels et al. ([2014](bibliography.md#ref-pauwels2014)), which deals with a problem similar to ours, that of the sequential design of experiments for estimating the parameters of ordinary differential equations. Working in the framework of a sequential Bayesian approach and starting from a utility criterion based on the notion of empirical risk (which we mentioned in [Section 3.1](chapter-3-machine-learning.md#sec-passive_learning)), the authors propose an algorithm that selects the next experiment so as to maximize the reduction in expected risk divided by the cost of that same experiment.

<div class="algorithm" id="alg-next_experiment">

**Algorithm 4.** The *NextExperiment* algorithm ([Pauwels et al., 2014](bibliography.md#ref-pauwels2014))

**Input:**

- Current distribution: $`\pi_k(\boldsymbol{\theta})`$
- Finite set of experiments: $`\mathcal{E}`$
- Sample size of the parameter set: $`N`$
- Sample size of the observation set: $`M`$

**Output:** $`e_{k+1}`$

- <em class="comment">// Sampling of the a priori hypotheses</em>
- $`\boldsymbol{\theta}_1,\dots,\boldsymbol{\theta}_N \sim \pi_k(\boldsymbol{\theta})`$
- **foreach** $`e\in\mathcal{E}`$ **do**
  - **for** $`i=1`$ **to** $`N`$ **do**
    - <em class="comment">// Sampling of the observables</em>
    - $`\mathbf{Y}^i_1,\dots,\mathbf{Y}^i_M \sim P(Y|\boldsymbol{\theta}_i)`$
    - **foreach** $`\mathbf{Y}^i_1,\dots,\mathbf{Y}^i_M`$ **do**
      - <em class="comment">// Computation of the empirical risk</em>
      - $`R^N(e;\pi_k) = \displaystyle\frac{1}{N^2}\sum_{p,q=1}^N \ell(\boldsymbol{\theta}_p,\boldsymbol{\theta}_q)\cdot\omega^M_{pq}(e)`$
- **return** $`e_{k+1}=\displaystyle\operatorname*{argmax}_{e\in\mathcal{E}} \frac{R(\pi_k) - R^N(e;\pi_k)}{b(e)}`$

</div>

The empirical risk is approximated using the weights $`\omega_{ij}^M(e)`$, which express the similarity of the behaviors simulated from the candidate hypotheses $`\boldsymbol{\theta}_i`$ and $`\boldsymbol{\theta}_j`$.

<div class="equation">

```math
\omega^M_{ij}(e) = \displaystyle\frac{1}{M}\sum_{m = 1}^{M} \frac{P(\mathbf{Y}^i_m|\boldsymbol{\theta}_j;e)}{\sum_{n=1}^N P(\mathbf{Y}^i_n|\boldsymbol{\theta}_j;e)}
\tag{4.16}
```

</div>

The strong point of this method is that it takes into account the cost of the experiments and proposes a relevant utility function. The budget, on the other hand, is not taken into consideration, since the approach is too computationally demanding to allow the anticipation of the future experiments achievable with this budget: indeed, [Algorithm 4](#alg-next_experiment) requires the exhaustive traversal of an arbitrary number of samples of parameters and of realizations of observations for each experiment. Under these conditions, it is not realistic to explore combinations of experiments, even for problems of modest size. Later in this manuscript, we will compare this approach with ours on one of the problems of the DREAM competition (see [Section 7.3.4](chapter-7-illustration.md#sec-performance_dream)).

After this necessary chapter on fundamentals and the state of the art, the next chapters detail our approach ([Llamosi et al., 2014](bibliography.md#ref-llamosi2014); [Mezine et al., 2015](bibliography.md#ref-mezine2015)).
