# Conclusion and perspectives {#chap-conclusion}

<div class="epigraph">

*"Now this is not the end. It is not even the beginning of the end. But it is, perhaps, the end of the beginning."*

Winston Churchill

</div>

## Summary

### The main contributions

This thesis arose from our participation in the DREAM[^conclusion-dream] competitions, which offer the international community a task to be solved that stems from the issues raised by systems biology. Our motivation was to assist in the design of experiments for the identification of dynamical models of regulatory networks.

[^conclusion-dream]: <http://dreamchallenges.org/>

Our first contribution consists in formulating this problem as a one-player problem, which opens the way to the use of Monte Carlo tree search (MCTS) methods developed in artificial intelligence. The MCTS tool offers great flexibility, allowing us to handle a wide diversity of design of experiments problems by taking into account the constraints linked to the costs of the experiments and to the limited budget, and by taking into account the variety of feasible experiments, whether in terms of perturbations (*knock-out*, *knock-down*, etc.) or in terms of measurements (gel-shift assay, protein fluorescence, DNA microarrays, etc.). Substantial efforts were made to automate the recommendation process as well as the overall EDEN approach in the case of the *in silico* problems on which we tested the meta-algorithm.

We proposed novel reward definitions that integrate the notions of A-, D- and E-optimality from optimal design theory.

Through the estimation module of EDEN, we also made an important contribution to the identification of dynamical systems by UKF from data resulting from several perturbation experiments, by proposing an algorithm for estimation by model merging that makes it possible to update the knowledge of the parameters by corrections that take several simultaneous experiments into account.

The tests that we carried out on the DREAM problem allowed us to highlight the benefit of exploiting the topology of a regulatory network to simplify the structure of the search trees by reducing their branching factor, taking into account the causal link between the perturbation of a system and the measurement of its effects.

We have mainly discussed parameter estimation here, but the aim may also be to estimate the hidden states or to make precise predictions, as shown by our results on the DREAM challenge.

### The limitations

A few limitations of our work can be mentioned. First, even though some *ad hoc* optimizations made it possible to reduce it, the computation time for large networks remains one of the main issues. The computation of the rewards is the most time-consuming part, because it requires a large number of simulations intended to estimate the utility of the candidate combinations of experiments.

Second, the application of this method to the case of the parametric estimation of regulatory networks relies on the hypothesis that the parameters of the model remain unchanged when the network is perturbed: this is a strong hypothesis whose validity may be called into question depending on the biological systems considered.

Finally, the algorithm contains a few hyperparameters that need to be calibrated: $`\lambda`$, C, etc. Their values must be set for each type of problem. The parameter $`\lambda`$ determines the quality of the version space and also its size. We chose it in a purely arbitrary manner, knowing that if $`\lambda`$ is too large the version space may include almost implausible behaviors, whereas a $`\lambda`$ that is too small may exclude hypotheses that are potentially very close to the truth, or even the truth itself. One solution that could be considered would be to stratify the version space and assign weights to each stratum. Even though this introduces new hyperparameters, such as the number of strata and the weights, it seems to be an interesting starting point.

### Possible extensions

#### Design of experiments for network inference

In this thesis, we deliberately placed ourselves in the ideal framework in which the structure of the model is given. This allowed us to focus on the tasks of parameter estimation and experiment recommendation. In practice, however, biological dynamical systems are rarely mastered to the point where their underlying structure is completely known. We gave EDEN a sufficiently modular and generic structure for it to be immediate to modify the learning algorithm and the utility and consistency functions in order to apply it to a network inference problem. We were able to identify a number of methods that seem eligible to us, such as the tree-based network inference methods of Irrthum et al. ([2010](bibliography.md#ref-irrthum2010)), those based on the notion of mutual information with entropy reduction of Villaverde et al. ([2014](bibliography.md#ref-villaverde2014mider)), or the operator-valued kernel methods developed by Lim ([2015](bibliography.md#ref-lim2015)).

#### Real-time control of experiments

Several measurements can be made over the duration of an experiment. From the very first measurements, new information becomes available that may call into question the utility of the next measurements. Until now, we have focused on the offline design of experiments. An online design algorithm would make it possible to interrupt or revise the next measurements. This perspective is however less conceivable for certain problems in which the duration of the experiments can extend over a large time interval (circadian clock, plant growth). For other problems, the challenge will be to perform computations in a time significantly shorter than the total duration of the experiment. For a robot scientist such as Adam ([King et al., 2004](bibliography.md#ref-king2004)), real-time design of experiments would be entirely relevant. Moreover, combining the inductive logic programming approaches of Adam with bandit approaches could be interesting.

#### Proposing a constructive approach

Two types of approaches are distinguished in active learning: the selective approach and the constructive approach (see [Section 3.2.2](chapter-3-machine-learning.md#sec-constructive)). As a reminder, in the case of a selective approach, the learner selects the training examples to be submitted to the oracle from a predefined unlabeled database. In a constructive approach, on the contrary, it is the learner that builds the training examples, which gives it greater room for maneuver. In this thesis, we placed ourselves in the framework of a selective approach, since the training examples are chosen by EDEN from a collection of experiments imposed by the user (human expert). For example, in the DREAM challenge, the participants can apply the different perturbations to a single gene only, **independently** from one experiment to another. With a constructive approach, the aim would be to extrapolate the search to new experiments, for example by combining or modifying experiments suggested by a human expert, which in our application would amount, for instance, to perturbing two or more genes **simultaneously**. The main obstacle to the development of such a constructive approach remains the difficulty of artificially building experiments that are feasible in practice. This would require being able to devise the constraints to be imposed on the algorithm so that it can propose only realistic experiments.

#### Exploration of continuous domains of experiments

The current implementation of the EDEN algorithm only allows sequences of experiments to be explored in a discrete domain. However, exploring a continuous domain would be very advantageous for finely adjusting the values of certain control variables. EDEN could decide not only on the perturbation to be performed (Knock-Down, Knock-Out, etc.) but also on the intensity of the perturbation. To achieve this objective, one solution consists in combining MCTS with the $`\chi`$-armed bandit ([Bubeck et al., 2011](bibliography.md#ref-bubeck2011)). The $`\chi`$-armed bandits indeed make it possible to consider a continuous space of arms.

## Perspectives

### Methodological perspectives

The computation time of the recommendation module remains one of the important issues for the practical implementation of our results. We have identified many promising avenues that deserve to be explored. There are indeed several ways of optimizing this computation time, for example by acting on the implementation of the reward computation or on the selection policy.

#### Utility estimation using the notion of similarity

During the reward computation phase that takes place at each simulation of the MCTS algorithm, an estimation procedure is systematically applied in order to measure the utility of each realization of data associated with the selected sequence of experiments. The drawback is that this operation is relatively costly, although it is repeated a very large number of times (each time a sequence of experiments is traversed). To get around this problem, we considered another way of estimating the utility of a combination of simulated experiments. The key idea relies on exploiting the similarities between the dynamic behaviors of the different candidate models for the experiments tested. By using the similarity as a weight assigned to each candidate, one is then able to approximate most of the utilities defined in this thesis.

Consider two candidate parameter vectors $`\boldsymbol{\theta}_p`$ and $`\boldsymbol{\theta}_q`$ and an experiment $`e`$. For the sake of clarity, we introduce the notations $`\mathbf{y}_{k,p}^e = h^e(f(\mathbf{x}^e_0,\mathbf{u}^e,\boldsymbol{\theta}_p,t_k^e),t_k^e)`$ and $`\mathbf{y}_{k,q}^e = h^e(f(\mathbf{x}^e_0,\mathbf{u}^e,\boldsymbol{\theta}_q,t_k^e),t_k^e)`$ to express the predictions, under the hypotheses $`\boldsymbol{\theta}_p`$ and $`\boldsymbol{\theta}_q`$, of the behavior of the system at time $`t_k^e`$ in the experimental conditions determined by $`e`$. We propose to define the following similarity function:

<div class="equation">

```math
\omega(\boldsymbol{\theta}_p,\boldsymbol{\theta}_q, e) = \prod_{i=1}^{m_e}1 - \text{ks2test}\left(\left\lbrace\mathbf{y}_{k,p}^e[i]\right\rbrace_{k=0:K^e},\left\lbrace\mathbf{y}_{k,q}^e[i]\right\rbrace_{k=0:K^e}\right)
\tag{7.9}
```

</div>

We assume here a binary similarity function that returns the result of the Kolmogorov-Smirnov test given by the function ks2test, which returns 0 if the test determines that the two samples come from the same distribution; otherwise the test returns 1. The advantage of defining a similarity measure in this way is that the similarities of any combination of experiments can be deduced simply by multiplying the similarities of the predictions of individual experiments. Given a combination of experiments $`\mathbf{c}`$, we then have the relation:

<div class="equation">

```math
\omega(\boldsymbol{\theta}_p,\boldsymbol{\theta}_q,\mathbf{c}) = \prod_{e\in\mathbf{c}}\omega(\boldsymbol{\theta}_p,\boldsymbol{\theta}_q,e)
\tag{7.10}
```

</div>

We propose to exploit this similarity measure in the utility computation. Let us recall the formula of the utility $`u_A`$, which evaluates the benefit of a combination of experiments according to the A-optimality criterion:

<div class="equation">

```math
u_A(\mathbf{c},\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}) = -\text{trace}\left(\text{Var}\left[\hat{\boldsymbol{\theta}}|\mathbf{Y}_{\mathbf{s}_n \cup \mathbf{c}}\right]\right)
\tag{7.11}
```

</div>

As we saw previously, the current strategy for computing this utility requires the estimation of the *a posteriori* distribution $`\boldsymbol{\theta}|_{\mathbf{Y}_{\mathbf{s}_n\cup\mathbf{c}}}`$. Rather than performing this costly operation, the candidate parameter vectors can be weighted in order to approximate the utility without having to estimate the *a posteriori* knowledge.

<div class="equation">

```math
u_A(\mathbf{c},\boldsymbol{\theta}^*,\mathbf{Y}_{\mathbf{s}_n\cup\mathbf{c}}) \approx - \frac{\sum_{\boldsymbol{\theta}\in\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})} \omega(\boldsymbol{\theta},\boldsymbol{\theta}^*,\mathbf{c})\cdot\|\boldsymbol{\theta} - \overline{\boldsymbol{\theta}}\|_2^2}{\sum_{\boldsymbol{\theta}\in\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})} \omega(\boldsymbol{\theta},\boldsymbol{\theta}^*,\mathbf{c})}
\tag{7.12}
```

</div>

In this expression, we see the version space $`\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})`$, which, we recall, is the set of hypotheses consistent with the data collected up to the current iteration. The trace of the covariance is computed approximately by assigning to each term a weight corresponding to the similarity $`\omega(\boldsymbol{\theta}, \boldsymbol{\theta}^*,\mathbf{c})`$ between the dynamics generated respectively by the parameter vectors $`\boldsymbol{\theta}^*`$ and $`\boldsymbol{\theta}`$. Thus, the utility of a combination of experiments will be low if, with the data it generates, one obtains a large number of parameter vectors of the version space which, although far from $`\boldsymbol{\theta}^*`$ (i.e. a high value of the term $`\|\boldsymbol{\theta} - \boldsymbol{\theta}^*\|_2`$), produce indistinguishable model dynamics ($`\omega=1`$): this is indeed what typically happens in the situations of non-identifiability that we seek to avoid. In other words, we seek to reduce as much as possible the dispersion, around $`\boldsymbol{\theta}^*`$, of the points generating trajectories similar to those that it generates itself. We then normalize by the sum of all the weights, on the one hand, and by the unweighted dispersion, on the other hand, in order to obtain a value between 0 and 1. In this way, we dispense with the estimations from the simulated data. Indeed, only the current version space $`\mathcal{V}(\mathbf{Y}_{\mathbf{s}_n})`$ and the similarity relations between the members of the version space and the parameter $`\boldsymbol{\theta}^*`$ are needed to compute the utility of a combination of experiments $`\mathbf{c}`$ associated with the data set $`\mathbf{Y}_\mathbf{c}`$ given $`\boldsymbol{\theta}^*`$.

Note that the approach developed by Pauwels ([2013](bibliography.md#ref-pauwels2013)) (described in [Section 4.4.2](chapter-4-design-of-experiments.md#sec-next_experiment)) uses a fairly similar weighting strategy in order to compute approximately the utility of an experiment for reducing the empirical risk, with the difference that our definition of the weight applies easily to a combination of experiments. However, one of the obstacles that we still have to overcome in order to apply this methodology under good conditions is linked to the quality of the representation of the version space. Indeed, the version space must be correctly represented, if possible taking into account the sensitivity of the model in the experimental conditions explored.

#### Adaptive selection policy

The selection policy must make it possible to resolve the trade-off between exploration and exploitation. When we apply an algorithm such as UCB, this trade-off is achieved by means of a hyperparameter fixed from the start. Intuitively, one may think that an adaptive selection method would make it possible to allocate the computational resources more efficiently and thus to find a solution more quickly. In ([Tokic, 2010](bibliography.md#ref-tokic2010); [Tokic and Palm, 2011](bibliography.md#ref-tokic2011)), the authors describe an adaptive algorithm that can be applied in the framework of MDPs. This is the VDBE (*Value-Difference Based Exploration*) algorithm, which relies on the fluctuations of the value function that we described in the section on Markov decision processes ([Section 3.3.1](chapter-3-machine-learning.md#sec-mdp)).

#### Use of meta-models to accelerate the simulation phases

Computing a reward requires simulating the behavior for the experiment tested. The complexity of certain models can then weigh on the simulation time. To get around this problem, it is possible to use a meta-model that approximates the behavior of the true system while requiring fewer resources. One can then consider returning to the true model to decide between a smaller number of experiments.

### Application perspectives

#### Chronobiology and chronotherapeutics

Chronobiology is a discipline that consists in studying the biological rhythms that characterize the regulation of biological functions. For example, certain biological functions do not operate constantly over the course of the day, but fluctuate at a rhythm orchestrated by the circadian clock ([Figure 7.16](#fig-chronobiologie)).

<figure id="fig-chronobiologie" style="--w: 90%">

![Illustration of the circadian rhythm in humans (source: Wikipedia)](images/chronobiologie.png)

<figcaption>

**Figure 7.16.** Illustration of the circadian rhythm in humans (source: [Wikipedia](https://fr.wikipedia.org/wiki/Rythme_circadien))[^conclusion-chronofig].

</figcaption>
</figure>

Understanding the mechanisms underlying these rhythms can make it possible to provide better drug treatments (chronotherapeutics, Reinberg ([1974](bibliography.md#ref-reinberg1974))): by prescribing the appropriate dose of a drug at the ideal moment, its efficacy can be increased while reducing its side effects. The influence of biological rhythms on the effect of medical treatments is well established, as attested by the work of Touitou and Haus ([2012](bibliography.md#ref-touitou2012)).

The experiments already carried out on plants and mammals have made it possible to identify about fifteen genes involved in the circadian clock mechanism as well as a number of regulations. But work remains to be done to uncover the full complexity of this system. The modeling of the circadian clock by systems of ordinary or stochastic differential equations has already contributed to improving our understanding of these systems. The challenge of chronotherapeutics is to link these models to the predictive models associated with drug treatments. The design of experiments can certainly play an important role in the selection of the best rhythm at which drugs should be administered.

#### Synthetic biology

In this thesis, we focused on applications in systems biology. In this field of study, we use reverse-engineering methods to build mathematical models that are representative of the observed biological dynamical systems. Yet the opposite approach is perfectly conceivable, that is, designing mathematical models with the aim of artificially producing biological systems that meet particular needs: in engineering, this is called bioengineering or, more precisely, synthetic biology ([Andrianantoandro et al., 2006](bibliography.md#ref-andrianantoandro2006)). Synthetic biology fulfills two objectives: on the one hand, to improve our understanding of the principles inherent in biology through an approach complementary to systems biology and, on the other hand, to develop organisms that are genetically reprogrammed to perform very specific biological functions, with the aim of addressing industrial issues (energy, medicine, cosmetics, etc.). Beyond the ethical aspects, which are a matter of debate, synthetic biology arouses the interest of the largest players in the industrial world and benefits from substantial investments. In this context, it becomes essential to make the production process of these synthetic organisms cost-effective by optimally calibrating the genetic interactions of the designed systems ([Batt et al., 2007](bibliography.md#ref-batt2007); [Batt, 2014](bibliography.md#ref-batt2014)). The design of experiments by active learning could be adapted to increase the productivity of the organisms used and the quality of the synthesized products.

#### Personalized medicine, virtual avatar and *in silico* clinical trials

The progress of molecular biology and genetics is opening the way to personalized medicine[^conclusion-4p]. Unlike conventional medicine, personalized medicine takes into account the genetic profile of individuals to determine the appropriate treatment and dosage so as to promote the healing process. In this context, the improvement of quantitative models of biological dynamical systems gives a glimpse, in what is probably a relatively distant future, of the development of the virtualization of living systems for application in the medical field. Ultimately, one could envisage that treatments presenting risks for the patient would first be administered to a virtual avatar of the patient before being applied to the patients themselves.

[^conclusion-4p]: Also called precision medicine or 4**P** medicine (**P**rediction, **P**ersonalization, **P**reemption, **P**lanning (anticipation)).

In another vein, our approach to the design of experiments by active learning could also contribute to the development of *in silico* clinical trials. Indeed, although conventional clinical trials are essential to the progress of medicine, they present certain risks for the volunteers who take part in them. *In silico* clinical trials aim to anticipate the complications linked to these trials by using different types of models ([Boissel et al., 2013](bibliography.md#ref-boissel2013)) intended to predict the harmful effects of new treatments and the potential risks for a given population.

#### Adam and Eve in the garden of EDEN

Advances in the fields of robotics and logical inference approaches have made it possible to develop Adam and Eve ([King et al., 2004](bibliography.md#ref-king2004); [King et al., 2009b](bibliography.md#ref-king2009)) (shown in [Figure 7.17](#fig-Adam-Eve)), two robots capable of performing certain tasks usually carried out by a scientist, such as modeling a biological phenomenon, planning and performing experiments, and interpreting the results. In addition to being totally autonomous, these robots are able to perform experiments that require manipulations impossible for a human to reproduce.

<figure id="fig-Adam-Eve">

![Adam & Eve, the robot scientists ](images/Adam.jpg) ![Adam & Eve, the robot scientists ](images/Eve.jpg)

<figcaption>

**Figure 7.17.** Adam & Eve, the robot scientists ([King et al., 2004](bibliography.md#ref-king2004)). (a) Adam. (b) Eve.

</figcaption>
</figure>

Adam applies the classical tools of optimal experimental design in order to determine the experiments that discriminate between the largest number of hypotheses at the lowest cost. As in our problem, Adam has to build a series of experiments sequentially by taking into account the cost of the experiments. Under these conditions, it seems entirely feasible to reproduce a scheme equivalent to EDEN, allowing a robot such as Adam to choose the experiments more efficiently while retaining its autonomy.

With the advent of machines such as Adam and Eve, an interesting perspective of this thesis could be the development of an interface between humans and artificial intelligence that would allow them to interact more efficiently with the aim of going beyond our respective limits.

<figure id="fig-Paradis_Terrestre">

![Adam and Eve in the garden of Eden](images/Paradis_Terrestre.jpg)

<figcaption>

**Figure 7.18.** Adam and Eve in the garden of Eden[^conclusion-paradisfig].

</figcaption>
</figure>

<div class="epigraph">

*"Science has made us gods even before we deserved to be men."*

Jean Rostand

</div>

[^conclusion-chronofig]: Author: Lamiot, from a work by YassineMrabet based on information taken from Smolensky and Lamberg ([2015](bibliography.md#ref-smolensky2015)). License: CC BY-SA. The labels were translated into English.

[^conclusion-paradisfig]: Author: Johann Wenzel Peter. License: public domain.
