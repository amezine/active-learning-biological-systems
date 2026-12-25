# Symbols {#chap-symbols}

## General notation

| Symbol | Meaning |
|---|---|
| $`\mathcal{X},\mathcal{Y},\mathcal{Z}`$ | sets or vector spaces |
| $`X,Y,Z`$ | real random variables |
| $`\mathbf{X},\mathbf{Y},\mathbf{Z}`$ | realizations of matrix-valued random variables |
| $`\mathbf{x},\mathbf{y},\mathbf{z}`$ | realizations of vector-valued random variables |
| $`x,y,z`$ | realizations of scalar random variables |
| $`\inf_{x\in\mathcal{X}}{f(x)}`$ | infimum of $`f`$ over $`\mathcal{X}`$ |
| $`\sup_{x\in\mathcal{X}}{f(x)}`$ | supremum of $`f`$ over $`\mathcal{X}`$ |
| $`\det{\mathbf{M}}`$ | determinant of a square matrix $`\mathbf{M}`$ |
| $`\operatorname{Tr}(\mathbf{M})`$ | trace of a square matrix $`\mathbf{M}`$ |
| $`\Lambda(\mathbf{M})`$ | spectrum of a square matrix $`\mathbf{M}`$ |
| $`\operatorname{diag}(\mathbf{v})`$ | diagonal matrix formed from the elements of the vector $`\mathbf{v}`$ |
| $`\mathbf{M}^{-1}`$ | inverse of a square matrix $`\mathbf{M}`$ |
| $`\mathbf{M}^\mathsf{T}`$, $`\mathbf{v}^\mathsf{T}`$ | transpose of any matrix $`\mathbf{M}`$ or of a vector $`\mathbf{v}`$ |
| $`\hat{\mathbf{x}}`$ | estimate of $`\mathbf{x}`$ |
| $`\dot{x}`$ | first derivative of $`x`$ with respect to time |
| $`\lvert x\rvert`$ | absolute value of a scalar, or modulus of a complex number |
| $`\lvert \mathcal{X}\rvert`$ | cardinality of a set |
| $`\lVert\mathbf{v}\rVert`$ | norm of the vector $`\mathbf{v}`$ |
| $`\lVert\mathbf{v}\rVert_2`$ | Euclidean norm of the vector $`\mathbf{v}`$ |
| $`\mathbf{x}_{0:K}`$ | sequence of the $`\mathbf{x}_i`$, for $`i`$ varying from 0 to $`K`$ |

## Sets, distributions and models

| Symbol | Meaning |
|---|---|
| $`\mathcal{A}`$ | the space of actions |
| $`\mathcal{N}(\mu,\sigma^2)`$ | normal distribution of mean $`\mu`$ and variance $`\sigma^2`$ |
| $`\mathcal{N}(\boldsymbol{\mu},\mathbf{\Sigma})`$ | multivariate normal distribution of mean $`\boldsymbol{\mu}`$ and covariance $`\mathbf{\Sigma}`$ |
| $`\mathbf{Y}`$ | data set |
| $`\mathbf{Y}_e`$ | data set associated with an experiment $`e`$ |
| $`\mathbf{Y}_{\mathbf{s}_n}`$ | data set associated with a sequence of experiments of length $`n`$ |
| $`\mathcal{E}`$ | the space of experiments |
| $`\mathcal{E}_n`$ | the space of experiments at the $`n`$-th iteration of EDEN |
| $`\mathcal{H}`$ | the hypothesis space |
| $`\boldsymbol{\mathcal{I}}`$ | the Fisher information matrix |
| $`\mathcal{M}`$ | a model |
| $`\mathcal{M}_e`$ | the model associated with the experiment $`e`$ |
| $`\mathcal{M}_{\mathbf{s}_n}`$ | the merged model associated with a sequence of experiments of length $`n`$ |
| $`\mathcal{P}(\mathcal{E})`$ | set of the combinations of experiments |
| $`\mathcal{P}_{B}(\mathcal{E})`$ | set of the combinations of experiments with a cost lower than $`B`$ |
| $`\mathcal{S}`$ | state space |
| $`\mathcal{U}(a,b)`$ | uniform distribution over the interval $`[a,b]`$ |
| $`\mathcal{U}`$ | set of unlabeled examples |
| $`\mathcal{L}`$ | set of labeled examples |
| $`\mathcal{T}`$ | an estimator |
| $`\mathcal{V}(\mathbf{Y})`$ | version space associated with a set of observations $`\mathbf{Y}`$ |
| $`\chi^2`$ | *chi-squared* statistic |

## Upper-case letters

| Symbol | Meaning |
|---|---|
| $`B`$ | budget |
| $`F`$ | cumulative distribution function of the normal distribution |
| $`F_n`$ | empirical cumulative distribution function of a sample of size $`n`$ |
| $`L`$ | horizon of an MDP |
| $`K`$ | number of time steps |
| $`K_{i,j}`$ | dissociation constant |
| $`I`$ | chosen arm or action of a bandit |
| $`N`$ | number of tree traversals |
| $`P`$ | probability distribution |
| $`R`$ | reward function of an MDP |
| $`R_{\text{real}}`$ | true risk |
| $`\hat{R}`$ | empirical risk |
| $`S`$ | sample of a random variable |
| $`T`$ | transition function of an MDP |
| $`U(c,\boldsymbol{\theta})`$ | general utility of a combination of experiments $`c`$ given $`\boldsymbol{\theta}`$ |
| $`V_{\pi}(s)`$ | value function associated with a policy $`\pi`$ and a state $`s`$ |

## Lower-case letters

| Symbol | Meaning |
|---|---|
| $`a`$ | action or arm of a bandit problem |
| $`b`$ | cost of an experiment |
| $`d`$ | number of genes |
| $`e`$ | experiment |
| $`f`$ | evolution function |
| $`g^+`$ | Hill activation function |
| $`g^-`$ | Hill inhibition function |
| $`h`$ | observation function or decision function |
| $`h_{i,j}`$ | Hill constant |
| $`\ell`$ | loss function |
| $`m`$ | dimension of the observation vector |
| $`p`$ | density of $`P`$ |
| $`u`$ | utility function |
| $`\tau(\mathbf{y}_{1:n})`$ | estimate of the parameter $`\boldsymbol{\theta}`$ from $`\mathbf{y}_{1}\dots\mathbf{y}_n`$ |
| $`p_{i}`$ | concentration of the protein associated with gene $`i`$ |
| $`r_{i}`$ | concentration of the messenger RNA transcribed from gene $`i`$ |

## Vectors

| Symbol | Meaning |
|---|---|
| $`\mathbf{c}`$ | a combination of experiments |
| $`\mathbf{x}`$ | vector of latent states |
| $`\mathbf{y}`$ | vector of observable states |
| $`\mathbf{u}`$ | vector of the control variables |
| $`\mathbf{Y}_{1:n}`$ | multivariate time series of length $`n`$ |

## Greek letters

| Symbol | Meaning |
|---|---|
| $`\alpha`$ | confidence level in the Kolmogorov-Smirnov test |
| $`\beta`$ | intermediate budget |
| $`\epsilon`$ | realization of a noise |
| $`\boldsymbol{\epsilon}`$ | vector of the noise realizations |
| $`\gamma_i`$ | messenger RNA transcription rate associated with the expression of gene $`i`$ |
| $`\mu`$ | mean of a reward distribution |
| $`\hat{\mu}_{\Theta}`$ | mean of an *a priori* distribution over the parameters |
| $`\sigma`$ | standard deviation |
| $`\sigma^2`$ | variance |
| $`\boldsymbol{\theta}`$ | parameter vector |
| $`\pi`$ | action selection policy |
| $`\psi`$ | recommendation strategy |
| $`\rho_i`$ | protein translation rate associated with the expression of gene $`i`$ |
| $`\xi`$ | experimental design |
| $`\mathcal{K}`$ | Kalman gain |
| $`\mathbf{\Sigma}`$ | covariance matrix |
| $`\hat{\mathbf{\Sigma}}^{\Theta}`$ | estimate of the covariance matrix of the parameters $`\boldsymbol{\theta}`$ |
| $`\hat{\mathbf{\Sigma}}^{\mathcal{Y}}_k`$ | covariance matrix of the observation vector at time $`t_k`$ |
| $`\Theta`$ | hypothesis space of the parameter vectors $`\boldsymbol{\theta}`$ |
