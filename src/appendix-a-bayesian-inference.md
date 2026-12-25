# Appendix A. Bayesian inference {#chap-bayesian_inference}

<div class="epigraph">

*"True genius resides in the capacity for evaluation of uncertain, hazardous, and conflicting information."*

Winston Churchill

</div>

In contrast to the frequentist approach, in which only the data are modeled as realizations of random variables, in a Bayesian approach the unknown parameter is also seen as a random variable whose distribution we wish to characterize.

As its name suggests, the Bayesian approach uses Bayes' formula to link these different quantities. Introduced by the Reverend Thomas Bayes ([Bayes and Price, 1763](bibliography.md#ref-bayes1763)) and independently by Pierre Simon de Laplace, Bayes' formula serves as the foundation of Bayesian inference for updating the probability distribution over the parameter.

<div class="definition">

**Theorem A.1** (Bayes' theorem).
Given an observation $`y`$ and a value $`\theta`$ that the parameter can take, Bayes' theorem expresses the *a posteriori* probability as a function of the *a priori* probability via Bayes' formula [(A.1)](#eq-bayes). Assuming that the probability distribution of each random variable has a probability density, we express this theorem here through the probability densities:

<div class="equation" id="eq-bayes">

```math
\begin{align}
p(\theta|y) &=  \frac{p(y|\theta)p(\theta)}{p(y)} \tag{A.1} \\
&=  \frac{p(y|\theta)p(\theta)}{\int_{\theta} p(y|\theta)p(\theta)d\theta}\text{,} \tag{A.2}
\end{align}
```

</div>
</div>

<div class="correction" id="corr-5">

> **Erratum**
>
> **Correction 5 (not in the original).**
> In (A.2), the denominator of the original is $`\int_{\theta} p(y|\theta)d\theta`$. The factor $`p(\theta)`$ was missing: the denominator is $`p(y)`$, the integral over $`\theta`$ of the joint density $`p(y|\theta)p(\theta)`$.
>
> See the [list of corrections](corrections.md#c5).

</div>

where $`p(\theta)`$ is the probability density of the random variable $`\boldsymbol{\theta}`$ without taking into account the observation of $`\mathbf{y}`$, called the *a priori* probability density, and $`p(\theta|y)`$ is the probability density of $`\boldsymbol{\theta}`$ having observed $`y`$. The probability density $`p(\theta)`$ summarizes the information available on $`\boldsymbol{\theta}`$ before the data $`y`$ are taken into account. Bayes' theorem states that the *a posteriori* probability density $`p(\theta | y)`$ is proportional to the product of the *a priori* probability density and the likelihood.

<div class="equation">

```math
\begin{aligned}
        p(\theta|y) &\propto p(y|\theta) \times p(\theta)\\
        \text{(posterior density)} &\propto \text{(likelihood)} \times \text{(prior density)}
    \end{aligned}
\tag{A.3}
```

</div>

When one wishes to estimate $`\boldsymbol{\theta}`$, one of the main advantages of the Bayesian approach is the possibility of incorporating *a priori* knowledge about this parameter. A more or less informative *a priori* can indeed be provided ([Box and Tiao, 2011](bibliography.md#ref-box2011)) by relying on the knowledge of experts, the literature or the results of past experiments, as illustrated by the figure below. Another advantage offered by this type of approach is the ability to handle cases in which the data are partially observable or missing ([Kong et al., 1994](bibliography.md#ref-kong1994); [Gelman and Rubin, 1996](bibliography.md#ref-gelman1996)). [Figure A.1](#fig-bayesian_updating) shows the influence that the *a priori* can have on the Bayesian updating of the *a posteriori*. On the other hand, a major drawback of Bayesian inference is linked to the computational aspects, especially when the approximation of the integrals requires a very large number of simulations.

<figure id="fig-bayesian_updating">

![Influence of the a priori distribution on the parameters estimated a posteriori ](images/bayesian_updating.svg)

<figcaption>

**Figure A.1.** Influence of the *a priori* distribution on the parameters estimated *a posteriori* ([Van De Schoot et al., 2013](bibliography.md#ref-van2013)). The illustration is made from Gaussian distributions; the likelihood is identical in each case.

</figcaption>
</figure>

For a more in-depth view of the Bayesian approach, the books by Congdon ([2007](bibliography.md#ref-congdon2007)) and Parent and Bernier ([2007](bibliography.md#ref-parent2007)) should satisfy the curiosity of readers, notably with regard to implementations via Markov chain Monte Carlo methods.
