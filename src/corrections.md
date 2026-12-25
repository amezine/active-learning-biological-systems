# Corrections to the original {#corrections}

This translation corrects some errors of the original French manuscript. The original manuscript itself is unchanged. Each correction to an equation or a figure is also marked by a note at the place where it applies.

## Corrected equations and figure

### 1. Reflection step of Nelder-Mead {#c1}

- **Place:** [Section 2.2.2](chapter-2-parametric-identification.md#corr-1), step 3 of the algorithm.
- **Original:** $`\boldsymbol{\theta}_r=\boldsymbol{\theta}_m+\alpha(\boldsymbol{\theta}_m-\boldsymbol{\theta}_r)`$
- **Corrected:** $`\boldsymbol{\theta}_r=\boldsymbol{\theta}_m+\alpha(\boldsymbol{\theta}_m-\boldsymbol{\theta}_h)`$
- **Reason:** the original defines $`\boldsymbol{\theta}_r`$ by itself. The reflected point is $`\boldsymbol{\theta}_h`$, as in Figures 2.2 and 2.3.

### 2. Sigma points of the unscented Kalman filter {#c2}

- **Place:** [Equation (2.9)](chapter-2-parametric-identification.md#corr-2), third line.
- **Original:** $`\mathcal{X}_i = \overline{\mathbf{x}} + \left( \sqrt{(\lambda + L )\mathbf{\Sigma}_\mathcal{X}}\right)_{i-L}`$
- **Corrected:** $`\mathcal{X}_i = \overline{\mathbf{x}} - \left( \sqrt{(\lambda + L )\mathbf{\Sigma}_\mathcal{X}}\right)_{i-L}`$
- **Reason:** with two plus signs, the second half of the points repeats the first half, and the mean of the points is no longer $`\overline{\mathbf{x}}`$. Algorithm 1 already has the $`\pm`$ sign.

### 3. Inhibition of gene 3 in the example network {#c3}

- **Place:** Equations [(5.1)](chapter-5-sequential-formulation.md#corr-3a), [(5.5)](chapter-5-sequential-formulation.md#corr-3b) and [(6.2)](chapter-6-eden.md#corr-3c), equations of $`\dot{r_3}`$.
- **Original:** $`\frac{K_{13}^{h_{13}}}{K_{13}^{h_{13}}+p_{1}^{h_{13}}}`$ in (5.1) and (5.5), $`g^{-}_{3,1}`$ in (6.2)
- **Corrected:** $`\frac{K_{23}^{h_{23}}}{K_{23}^{h_{23}}+p_{2}^{h_{23}}}`$ in (5.1) and (5.5), $`g^{-}_{3,2}`$ in (6.2)
- **Reason:** the text of Section 5.1 and Figure 5.1 state that gene 2 inhibits gene 3. In the original equations, gene 1 both activates and inhibits gene 3, which Section 1.4.3 excludes.

### 4. Action of gene 2 on gene 1 in the DREAM7 model {#c4}

- **Place:** [Equation (7.4)](chapter-7-illustration.md#corr-4), equation of $`\dot{r_1}`$.
- **Original:** activation, $`\frac{p_{2}^{h_{21}}}{K_{21}^{h_{21}}+p_{2}^{h_{21}}}`$
- **Corrected:** inhibition, $`\frac{K_{21}^{h_{21}}}{K_{21}^{h_{21}}+p_{2}^{h_{21}}}`$
- **Reason:** Figure 7.10, Figure 7.14 and Equation (7.5) all show an inhibition. Only (7.4) had an activation.

### 5. Denominator of Bayes' formula {#c5}

- **Place:** [Equation (A.2)](appendix-a-bayesian-inference.md#corr-5).
- **Original:** $`\int_{\theta} p(y|\theta)d\theta`$
- **Corrected:** $`\int_{\theta} p(y|\theta)p(\theta)d\theta`$
- **Reason:** the denominator is the marginal density $`p(y)`$, which is the integral over $`\theta`$ of the joint density $`p(y,\theta)=p(y|\theta)p(\theta)`$.

### 6. Flowchart of Nelder-Mead {#c6}

- **Place:** [Figure 2.3](chapter-2-parametric-identification.md#corr-6), test "$`f_c < f_h`$?".
- **Original:** "Yes" leads to the shrink step, "No" to the replacement of $`\boldsymbol{\theta}_h`$ with $`\boldsymbol{\theta}_c`$
- **Corrected:** "Yes" leads to the replacement of $`\boldsymbol{\theta}_h`$ with $`\boldsymbol{\theta}_c`$, "No" to the shrink step
- **Reason:** a contraction point that improves the objective function must be kept, as step 3.b of the text says.

### 7. First-order approximation {#c7}

- **Place:** [Equation (4.8)](chapter-4-design-of-experiments.md#corr-7).
- **Original:** $`(\theta_i-\hat{\theta_i})`$ in both sums, and $`f(u_n,\hat{\boldsymbol{\theta}})`$ in the last line
- **Corrected:** $`(\theta_k-\hat{\theta_k})`$ in both sums, and $`f(u_m,\hat{\boldsymbol{\theta}})`$ in the last line
- **Reason:** the sums run over $`k`$, and the vector has $`m`$ components in (4.7). An extra closing parenthesis was also removed from both lines.

### 8. Control variable without knock-out {#c8}

- **Place:** [Section 5.1](chapter-5-sequential-formulation.md#corr-8), paragraph before Equation (5.5).
- **Original:** $`\forall t \geq 0, \mathbf{u}^{ko}(t) = 0 \in \mathbb{R}^d`$
- **Corrected:** $`\forall t \geq 0, \mathbf{u}^{ko}(t) = \mathbf{1} \in \mathbb{R}^d`$
- **Reason:** the value 0 knocks a gene out and the value 1 leaves it unchanged, as in the rest of the paragraph and in Section 6.2.1.

### 9. Protein used in the regulation terms {#c9}

- **Place:** Equations [(6.2)](chapter-6-eden.md#corr-9a) and [(7.5)](chapter-7-illustration.md#corr-9b), all the functions $`g^{+}_{i,j}`$ and $`g^{-}_{i,j}`$.
- **Original:** $`g_{i,j}(p_i)`$ in (6.2) and $`g_{i,j}(x_{p_i})`$ in (7.5), the protein of the regulated gene
- **Corrected:** $`g_{i,j}(p_j)`$ in (6.2) and $`g_{i,j}(x_{p_j})`$ in (7.5), the protein of the regulator
- **Reason:** a regulation depends on the concentration of the regulator, as in Equations (1.3), (1.4), (5.1) and (7.4).

## Small slips corrected in the translation

- **[Section 4.2.2](chapter-4-design-of-experiments.md#sec-optimalite):** the sentence that introduces the criteria says "*A*, *B* and *E*-optimality" in the original. It now says *A*, *D* and *E*, the three criteria that the section defines.
- **[Equation (2.14)](chapter-2-parametric-identification.md#sec-optimisation):** the exponent of $`\mathbf{\Sigma}_k^{-1}`$ was misprinted because of a missing brace.
- **[Section 7.3.2](chapter-7-illustration.md#sec-experiment):** for the measurement techniques, the original refers to Section 7.3.2 itself. The link now leads to Section C.1, which describes them.
- **[Equation (6.2)](chapter-6-eden.md#eq-system_fusion):** in the second line, $`r1`$ is now $`r^{1}_{1}`$, the messenger RNA of gene 1 in the first experiment.
