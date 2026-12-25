# Chapter 3. Machine learning {#chap-machine_learning}

<div class="epigraph">

*"Learning never exhausts the mind."*

Leonardo da Vinci

</div>

This chapter presents some notions of machine learning. We begin with an introduction to supervised learning before turning to two topics that are essential for this thesis, active learning and reinforcement learning.

Machine learning ([Cornuéjols and Miclet, 2011](bibliography.md#ref-cornuejols2011); [Murphy, 2012](bibliography.md#ref-murphy2012); [Mohri et al., 2012](bibliography.md#ref-mohri2012); [Michalski et al., 2013](bibliography.md#ref-michalski2013)) is a very important branch of artificial intelligence. In its primary definition, this discipline is concerned with the development of programs capable of increasing their performance on a given task by interacting with the environment. Offline learning is the simplest framework of machine learning. It consists in estimating the parameters of a model from a data set provided before learning. When the model is predictive and the data consist of examples of input-output pairs, we speak of *supervised learning*. When the input data are not associated with output data, we speak of *unsupervised learning*. In online learning, the environment regularly provides data, as for example in the case of the observation of a time series. In addition, active learning is distinguished from passive learning. In active learning, the learning algorithm interacts with the environment to request additional data, whereas passive learning uses only the data provided. Reinforcement learning, which we introduce in [Section 3.3](#sec-Reinforcement_learning), is the most general form of online active learning.

## 3.1 Supervised ("passive") learning {#sec-passive_learning}

Consider an input space $`\mathcal{X}`$ and an output space $`\mathcal{Y}`$. Consider a random training sample, i.e. one comprising i.i.d.[^ch3-iid] data, $`\mathcal{L}=\langle(\mathbf{x}_1,y_1),(\mathbf{x}_2,y_2)\dots(\mathbf{x}_n,y_n)\rangle`$, made up of *feature vector*-*output* pairs such that for all $`i`$, $`(x_i,y_i)\in \mathcal{X} \times \mathcal{Y}`$. The goal of supervised learning is to construct, using the data $`\mathcal{L}`$, a function $`h`$ belonging to a family of functions $`\mathcal{H}=\{h:\mathcal{X}\mapsto \mathcal{Y}\}`$ that associates with every $`\mathbf{x}\in\mathcal{X}`$ the output $`y=h(\mathbf{x})`$. A learning problem is said to be a regression problem if the output space is continuous (typically $`\mathcal{Y}\in\mathbb{R}^p`$) and a classification problem if the output space is finite. In the case of supervised classification, the function $`h`$ is called a *decision function*. To evaluate the performance of such a *learner*, we define a local loss function

[^ch3-iid]: Independent and identically distributed.

<div class="equation">

```math
\ell: \mathcal{H} \times \mathcal{X}\times\mathcal{Y} \to \mathbb{R}^+
```

</div>

which measures, for every triplet $`(h,\mathbf{x},y) \in \mathcal{H} \times \mathcal{X}\times\mathcal{Y}`$, how far the prediction $`h(\mathbf{x})`$ is from the true output $`y`$. This loss function can be, for example, a "hinge" function ($`\ell(h,\mathbf{x},y)=\text{max}(1 - y\cdot h(\mathbf{x}),0)`$), classically used in classification, or a least-squares function in regression ($`\ell(h,\mathbf{x},y)= (y - h(\mathbf{x}))^2`$).

<div class="definition">

**Definition 3.1** (True risk or generalization error).
Given $`P_{\mathcal{X}\mathcal{Y}}`$, the joint probability distribution on $`\mathcal{X}\times\mathcal{Y}`$, the true risk $`R(h)`$ evaluates the performance of a function $`h`$ by the expectation of the associated loss function:

<div class="equation">

```math
R(h) = \mathbb{E}_{(X,Y)\sim P_{\mathcal{X}\mathcal{Y}}}\left[\ell(h(X),Y)\right] = \displaystyle\int_{\mathcal{X}\times\mathcal{Y}}\ell(h,\mathbf{x},y)P_{\mathcal{X}\mathcal{Y}}d\mathbf{x} dy
\tag{3.1}
```

</div>
</div>

Solving a supervised learning problem consists in identifying the function $`\hat{h}`$ that minimizes the true risk over the whole space $`\mathcal{H}`$. In practice, however, the distribution $`P_{\mathcal{X}\mathcal{Y}}`$ is unknown. A first idea is to replace the true risk with the empirical risk, relying on the examples of the training set.

<div class="definition">

**Definition 3.2** (Empirical risk).
The performance of a learner $`h`$ on a sample $`\mathcal{L}=\langle(\mathbf{x}_1,y_1),(\mathbf{x}_2,y_2)\dots(\mathbf{x}_n,y_n)\rangle`$ is given by the empirical risk:

<div class="equation">

```math
\hat{R}(h) = \frac{1}{n}\sum_{i=1}^n \ell(h,\mathbf{x}_i, y_i))
\tag{3.2}
```

</div>
</div>

However, statistical learning theory tells us that the *empirical risk minimization principle* is only relevant if a very large data set is available. Over-specializing a model on a small training data set leads to overfitting. For a limited amount of data, it is preferable to minimize the empirical risk penalized by a term that controls the complexity of the model, as indicated by the following formulation:

<div class="equation">

```math
\hat{h} = \arg \min_{h \in \mathcal{H}} \hat{R}(h) + \lambda \Omega(h),
```

</div>

where $`\Omega: \mathcal{H} \rightarrow \mathbb{R}^+`$ is a penalty function that depends on $`h`$ and reflects its complexity. In the probabilistic framework of state-space models, minimizing the negative log-likelihood penalized by an *a priori* corresponds to this formulation.

## 3.2 Active learning {#sec-active_learning}

The active learning framework is a particular case of supervised learning in which the learner is able to influence, to a greater or lesser extent, the choice of the training data. This framework is relevant in situations where data are abundant but where the cost of labeling the information on these data is high. Under these conditions, it is in the learner's interest to select the most informative data, which makes the training set non-i.i.d. Active learning is known to provide better performance than passive learning: for equal generalization performance, active learning requires fewer examples than passive learning, and conversely ([Cohn et al., 1994](bibliography.md#ref-cohn1994)). Steve Hanneke's thesis ([Hanneke, 2009](bibliography.md#ref-Hanneke2009)) studies the convergence rate, in terms of error, of several active learning algorithms. Steve Hanneke shows in particular that under certain well-defined noise conditions, active learning systematically improves the asymptotic convergence rate with respect to passive learning.

### 3.2.1 Toy example

To illustrate the potential benefit of active learning over passive learning, we can consider the following toy problem. Suppose that we want to learn a decision function that predicts whether a real number $`x`$ is a member of the interval $`[w,\infty[`$, where $`w\in\mathbb{R}`$ is a certain threshold value ([Figure 3.1](#fig-threshold_concept)). The hypothesis space is represented by the set of indicator functions $`\mathcal{H}=\{h_{w}(x)=\delta_{w}(x) \text{ | } w \in\mathbb{R}\}`$. An oracle is able to determine without error whether an example $`x`$ belongs to the *positive* ($`x\geqslant w`$) or *negative* ($`x < w`$) class.

<figure id="fig-threshold_concept">

![Learning a threshold on the real line ](images/threshold_concept.svg)

<figcaption>

**Figure 3.1.** Learning a threshold on the real line ([Cornuéjols and Miclet, 2011](bibliography.md#ref-cornuejols2011)).

</figcaption>
</figure>

One way to approach this problem from the point of view of passive learning is to draw values at random from a uniform distribution over a given real interval (*a priori*). The set of these values is then submitted to the oracle to obtain their label ($`+`$ or $`-`$). Denoting by $`w^-`$ the largest negative example and by $`w^+`$ the smallest positive example of the training set, the passive strategy consists in choosing as threshold the midpoint of these two examples, $`\hat{w}=\frac{w^- + w^+}{2}`$. According to PAC (Probably Approximately Correct) learning theory, introduced by Valiant ([1984](bibliography.md#ref-valiant1984)), if there exists a hypothesis $`\theta`$ that perfectly classifies any sample from the underlying data distribution, then a random sample of size $`\mathcal{O}(\frac{1}{\epsilon})`$ is sufficient to obtain an error rate of at most $`\epsilon`$.

If we now approach this problem through active learning, the procedure is sequential. Instead of asking the oracle for all the labels at once, queries are formulated one by one by drawing from the current interval $`]w^-,w^+[`$. In this case, the sample size needed to obtain a learning error rate of at most $`\epsilon`$ becomes $`\mathcal{O}\left(\text{log}(\frac{1}{\epsilon})\right)`$.

### 3.2.2 Constructive and selective approaches {#sec-constructive}

Two types of approaches are distinguished according to how the queries are formulated: *constructive approaches* and *selective approaches*.

In a constructive approach, the learner builds the training examples itself instead of choosing them from a predefined set as in the selective approach. To build these examples, it asks the oracle to label any attribute $`x\in\mathcal{X}`$ that may seem useful for improving its performance. This can cause problems when the attributes must satisfy certain constraints in order to be labeled: there is then a risk of constructing examples that are infeasible in practice, impossible to measure with a measuring instrument, or difficult for a human expert to interpret, as Baum and Lang ([1992](bibliography.md#ref-lang1992)) demonstrate in the context of handwriting recognition by neural networks. Despite these drawbacks, this approach is very promising, as shown by the application of the robot scientist ADAM ([King et al., 2004](bibliography.md#ref-king2004); [King et al., 2009a](bibliography.md#ref-king2009robot); [King et al., 2009b](bibliography.md#ref-king2009)), which uses this type of approach to plan biological experiments autonomously. For the reasons mentioned above, we will nevertheless focus in what follows exclusively on the second approach, that is, the selective approach.

<figure id="fig-pool_based">

![Selective approach in active learning according to the pool-based protocol ](images/pool_based.svg)

<figcaption>

**Figure 3.2.** Selective approach in active learning according to the *pool-based* protocol ([Settles, 2010](bibliography.md#ref-settles2010)).

</figcaption>
</figure>

In a selective approach, the examples are chosen from an unlabeled sample, available either in the form of a database (*pool-based*, [Figure 3.2](#fig-pool_based)) or in the form of a data stream (*stream-based*). The general methodology for query selection consists in requesting the label of the examples that may provide "useful" information, for an appropriate definition of a utility criterion. Cornuéjols and Miclet ([2011](bibliography.md#ref-cornuejols2011)) present a generic algorithm for active learning by selection (see [Algorithm 2](#alg-active_learning)).

<div class="algorithm" id="alg-active_learning">

**Algorithm 2.** Generic active sampling algorithm ([Muslea, 2002](bibliography.md#ref-muslea2002))

**Data:**

- Labeled data: $`\mathcal{L}\subset\mathcal{X}`$
- Unlabeled data: $`\mathcal{U}\subset\mathcal{X}`$

**Input:**

- Maximum sample size: $`n`$
- Function $`U:\mathcal{X}\times\mathcal{H}\to\mathbb{R}`$, evaluating the utility of an example for learning a decision function

**while** $`\lvert \mathcal{L}\rvert \leq n`$ **do**

- A. Supervised learning: explore $`\mathcal{H}`$ using $`\mathcal{L}`$ (or even $`\mathcal{U}`$)
- B. Search for the example $`\mathbf{x}^* = \operatorname*{argmax}_{\mathbf{x}\in\mathcal{X}}U(x,\mathcal{H})`$
- C. Remove the example $`\mathbf{x}^*`$ from $`\mathcal{U}`$ and request the label $`f(\mathbf{x}^*)`$ from the oracle
- D. Add the example $`(\mathbf{x}^*, f(\mathbf{x}^*))`$ to the training set: $`\mathcal{L} \leftarrow \mathcal{L}\cup (\mathbf{x}^*, f(\mathbf{x}^*))`$

**end**

</div>

### 3.2.3 Selective sampling methods {#sec-version_space}

We present here a selection of the main selective sampling methods, most of them drawn from the works ([Settles, 2010](bibliography.md#ref-settles2010); [Settles, 2012](bibliography.md#ref-settles2012)), which present a fairly rich state of the art of the field of active learning. Although the work presented below mainly addresses the classification problem, the notions involved can perfectly well be extended to regression. This work is divided into three categories: version space reduction, uncertainty reduction and the committee-based approach.

#### a. Version space reduction

The notion of *version space* was introduced by Tom Mitchell ([Mitchell, 1982](bibliography.md#ref-mitchell1982)) in the context of supervised concept learning ($`\mathcal{Y}=\{0,1\}`$), where we seek to learn a decision function that determines whether or not an example is a member of a concept.

<div class="definition">

**Definition 3.3** (Version space).
The version space is the subset $`\mathcal{V}(\mathcal{S})\subseteq\mathcal{H}`$ of the hypotheses that are consistent with the training data.

<div class="equation">

```math
\mathcal{V}(\mathcal{S}) = \{h\in\mathcal{H} \text{ / } \text{$h$ is consistent with $\mathcal{S}$}\}.
```

</div>
</div>

Typically in classification, assuming that no error is possible, the version space can be written $`\mathcal{V}(\mathcal{S}) = \{h\in\mathcal{H} \text{ / } \forall (x,y)\in \mathcal{S}^2, h(x_i)=y_i\}`$.

The idea of active learning by version space reduction is to select the examples that most reduce the "size" of the version space. In the Bayesian framework, assuming the existence of a probability distribution on the hypothesis space $`P_{\mathcal{H}}`$, the probability $`P_{\mathcal{H}}(\mathcal{V}(\mathcal{S}))`$ can be used to represent the size of the version space.

#### b. Uncertainty reduction

*Uncertainty sampling*, studied by Lewis and Catlett ([1994](bibliography.md#ref-lewis1994)), consists in selecting examples for which the model has the least confidence in its predictions. This requires a model that, in addition to predicting, provides an estimate of the confidence level of its prediction. Culotta and McCallum ([2005](bibliography.md#ref-culotta2005)) propose to use a *least confidence* criterion obtained using the CRF (*constrained forward-backward*) algorithm.

<div class="equation">

```math
x_{LC}^*=\operatorname*{argmin}_{x\in\mathcal{U}} 1 - P(y|x;\mathcal{L})
\tag{3.3}
```

</div>

Another proposed approach consists in sampling in the *region of uncertainty* ([Cohn et al., 1994](bibliography.md#ref-cohn1994)), a subset of the version space in which the predictions are uncertain.

<div class="definition">

**Definition 3.4** (Region of uncertainty).
Let $`\mathcal{L}\subset\mathcal{X}`$ be a training sample. The region of uncertainty $`\mathcal{I}_\mathcal{L}`$ associated with the sample $`\mathcal{L}`$ is the set of training examples $`x\in\mathcal{X}`$ for which there exist two contradictory hypotheses in the version space $`\mathcal{V}`$.

<div class="equation">

```math
\mathcal{I}_\mathcal{L} = \{x\in\mathcal{X}\text{ / }\exists(h_1, h_2)\in \mathcal{V}(\mathcal{L})^2 , h_1(x)\neq h_2(x)\}
```

</div>
</div>

However, representing and maintaining this space faithfully most often turns out to be computationally unrealistic, which is why Seung et al. ([1992](bibliography.md#ref-seung1992)), Cohn et al. ([1994](bibliography.md#ref-cohn1994)) and Dasgupta et al. ([2007](bibliography.md#ref-dasgupta2007)) present different approaches aimed at simplifying the update of this region of uncertainty. For example, Cohn et al. ([1994](bibliography.md#ref-cohn1994)) propose to replace $`\mathcal{I}_\mathcal{L}`$ with a subset $`\mathcal{I}_\mathcal{L}^-`$ or a superset $`\mathcal{I}_\mathcal{L}^+`$ that is as faithful as possible to the original set while being simple to construct.

#### c. Committee-based approach

The **QBC** (**Q**uery-**b**y-**c**ommittee) algorithm introduced by Seung et al. ([1992](bibliography.md#ref-seung1992)) consists in maintaining a committee of candidate hypotheses trained on the same training set, and then making them compete. The candidate examples are submitted to the committee, with each model voting by labeling the example according to its predictions. The training example most favorable to a query is then the one that puts the committee in the greatest disagreement.

Applying the QBC algorithm requires two conditions to be met:

- (i) First of all, a committee that is representative of the version space must be built.
- (ii) Then, a measure of the level of disagreement of the committee members must be established.

For the first task, Seung et al. ([1992](bibliography.md#ref-seung1992)) form a committee of two hypotheses drawn uniformly from the version space. A single-model approach is used by Lewis and Catlett ([1994](bibliography.md#ref-lewis1994)) for models that use a threshold value to determine the class of an example. The idea is then to choose the examples close to the decision boundary of the model. This approach is nevertheless strongly criticized by Cohn et al. ([1994](bibliography.md#ref-cohn1994)), because a single model is unlikely to be representative of the version space. Abe and Hiroshi ([1998](bibliography.md#ref-abe1998)) form the committees using ensemble methods (*boosting* ([Freund et al., 1997](bibliography.md#ref-freund1997a)), *bagging* ([Breiman, 1996](bibliography.md#ref-breiman1996))). There is no consensus in the literature on the appropriate size of the committee, because it depends on the problem or on the chosen family of models ([Settles, 2010](bibliography.md#ref-settles2010)).

For the second task, Dagan and Engelson ([1995](bibliography.md#ref-dagan1995)) propose to use *vote entropy* to measure the level of disagreement of the committee. Consider a multi-class problem. Given a committee of models $`\mathcal{C}=\{\boldsymbol{\theta}^{(1)},\dots,\boldsymbol{\theta}^{(C)}\}`$:

<div class="equation" id="eq-vote_entropy">

```math
x_{VE}^{*} = \operatorname*{argmax}_{x\in\mathcal{U}} -\sum_{i} \frac{\nu(x,y_i)}{\lvert \mathcal{C}\rvert} \cdot\log\left(\frac{\nu(x,y_i)}{\lvert \mathcal{C}\rvert}\right),
\tag{3.4}
```

</div>

where $`y_i`$ is the label of the $`i`$-th class, and the quantity $`\nu(x,y_i)`$ represents the total number of votes of the committee assigning the class $`y_i`$ to the example $`x`$.

As another possible measure of the disagreement of the committee, McCallum and Nigamy ([1998](bibliography.md#ref-mccallumzy1998)) propose to use the mean of the *Kullback-Leibler divergence*:

<div class="equation">

```math
x_{KL}^*=\operatorname*{argmax}_{x\in\mathcal{U}} \frac{1}{\lvert \mathcal{C}\rvert}\sum_{\boldsymbol{\theta}\in\mathcal{C}}\sum_i P_{\boldsymbol{\theta}}(y_i|x)\cdot\log\left(\frac{P_{\boldsymbol{\theta}}(y_i|x)}{P_{\mathcal{C}}(y_i|x)}\right),
\tag{3.5}
```

</div>

where $`P_{\mathcal{C}}(y_i|x)`$ is defined as the "consensus" probability distribution of the membership of the example $`x`$ in the class $`y_i`$:

<div class="equation">

```math
P_{\mathcal{C}}(y_i|x)=\frac{1}{\lvert \mathcal{C}\rvert}\sum_{\boldsymbol{\theta}\in\mathcal{C}}P_{\boldsymbol{\theta}}(y_i|x)
\tag{3.6}
```

</div>

## 3.3 Reinforcement learning {#sec-Reinforcement_learning}

In the framework of reinforcement learning, the learner no longer merely receives data; it interacts with its environment through a set of actions (see [Figure 3.3](#fig-reinforcement)) in order to acquire experience. The learner is represented by an agent with a state that determines the possible actions, these actions leading to a change of state and the allocation of a reward (positive or negative).

<figure id="fig-reinforcement">

![General scenario of the reinforcement learning problem ](images/reinforcement.svg)

<figcaption>

**Figure 3.3.** General scenario of the reinforcement learning problem ([Mohri et al., 2012](bibliography.md#ref-mohri2012)).

</figcaption>
</figure>

The objective is to construct a policy that determines the action to be performed as a function of the state of the agent, with the aim of maximizing the cumulative rewards over time.

### 3.3.1 Markov decision process {#sec-mdp}

Markov decision processes, or MDPs, offer a probabilistic framework for formalizing sequential decision problems. An MDP models the scenario in which an agent, knowing its state, makes decisions in an environment in which the outcome of its actions is uncertain, which makes it a reference tool for handling reinforcement learning problems ([Figure 3.3](#fig-reinforcement)). The MDP was first introduced by Howard ([1960](bibliography.md#ref-howard1960)), with the idea of combining the Markov chain model with the tools of dynamic programming, building on the work of Bellman ([1952](bibliography.md#ref-bellman1952), [1957](bibliography.md#ref-bellman1957)). As its name indicates, an MDP uses a Markov chain to represent the succession of states in which the agent may find itself. We therefore assume that the state of the process at time $`t`$ depends only on its state at time $`t-1`$.

More formally, an MDP is described by a quadruplet $`\mu = \{\mathcal{S}, \mathcal{A}, T, R\}`$, namely:

- A state space $`\mathcal{S}`$.
- An action space $`\mathcal{A}`$.
- A transition probability density function

<div class="equation">

```math
T:
        \begin{cases}
          \mathcal{S} \times \mathcal{A} \times \mathcal{S} \rightarrow [0,1]\\
          (s,a,s') \mapsto p(s'|s,a)
        \end{cases}
\tag{3.7}
```

</div>

such that $`\displaystyle\int_{s'\in \mathcal{S}} T(s,a,s')ds' = 1`$.

- A reward function

<div class="equation">

```math
R:
        \begin{cases}
          \mathcal{S}\times \mathcal{A} \rightarrow \mathbb{R}\\
          (s,a) \mapsto R(s, a)
        \end{cases}
\tag{3.8}
```

</div>

[Figure 3.4](#fig-mdp) illustrates the operation of an MDP by an example with a finite number of states and transitions. With the state space $`\mathcal{S} = \left\lbrace s_1,s_2,s_3\right\rbrace`$ and the action space $`\mathcal{A} = \left\lbrace a_1,a_2\right\rbrace`$, the set of transitions can be summarized using two transition matrices $`T_1`$ and $`T_2`$ associated with the actions $`a_1`$ and $`a_2`$ respectively.

<figure id="fig-mdp">

![Diagram of a Markov decision process](images/mdp.svg)

<figcaption>

**Figure 3.4.** Diagram of a Markov decision process. The dotted arrows represent the possible transitions, the blue squares are the states and the green circles are the actions. The labels on each arrow express the transition probabilities.

</figcaption>
</figure>

<div class="equation">

```math
T_1=
\begin{pmatrix}
   0.3 & 0.7 & 0   \\
   0.5 & 0.3 & 0.2 \\
   1   &   0 & 0
\end{pmatrix}
,\text{ }
T_2=
\begin{pmatrix}
   0   & 1   & 0   \\
   0   & 0.5 & 0.5 \\
   0.05&   0 & 0.95
\end{pmatrix}
\tag{3.9}
```

</div>

This form of representation is only possible when the numbers of states and transitions are finite.

<div class="definition">

**Definition 3.5** (Deterministic policy).
A deterministic policy is a function that associates an action with a given state.

<div class="equation">

```math
\pi:\mathcal{S} \mapsto \mathcal{A}
```

</div>
</div>

The policy $`\pi`$ therefore determines the behavior of the agent. When the agent is in state $`s`$, it performs the action $`a=\pi(s)`$. An optimal policy aims to maximize the weighted cumulative sum of the random rewards over an infinite horizon.

<div class="equation" id="eq-cumul">

```math
\sum_{t=0}^{\infty} \gamma^t R(s_t, \pi(s_t))
\tag{3.10}
```

</div>

If the reward is bounded, the constant $`\gamma \in [0,1[`$ ensures the convergence of the series by giving a lower weight to rewards obtained later ($`\gamma^t \xrightarrow[t \to +\infty]{} 0`$). In the case of a finite horizon, $`\gamma`$ is simply equal to 1.

Since the quantity [(3.10)](#eq-cumul) is random, we can consider its expectation for a given policy and initial state.

<div class="definition">

**Definition 3.6** (Value function).
The value function is the expectation of the weighted cumulative sum of the rewards obtained for a given policy $`\pi`$ and initial state $`s_0`$.

<div class="equation" id="eq-value_function">

```math
V_{\pi}(s)=\mathbb{E}\left[\left.\sum_{t=0}^{\infty}\gamma^t R(s_t, \pi(s_t))\right| s_0=s;\pi\right]
\tag{3.11}
```

</div>
</div>

<div class="definition">

**Proposition 3.7** (Bellman equation).
The value function $`V_{\pi}(s)`$ associated with a policy $`\pi`$ and with the state $`s\in\mathcal{S}`$ satisfies the following equation:

<div class="equation">

```math
\forall s\in\mathcal{S}, V_{\pi}(s) = R(s,\pi(s)) + \gamma\sum_{s'}P(s'|s,\pi(s))V_{\pi}(s').
\tag{3.12}
```

</div>
</div>

*Proof.* The proof first consists in decomposing the sum of the value function $`(a)`$. By a change of variable on the index of the sum ($`\tau = t-1`$), the value function reappears $`(b)`$. The law of total expectation is then used $`(c)`$.

<div class="equation">

```math
\begin{aligned}
V_{\pi}(s) &= \mathbb{E}\left[\left.\sum_{t=0}^{\infty}\gamma^t R(s_t, \pi(s_t))\right| s_0=s;\pi\right] \\
&\stackrel{(a)}{=} R(s,\pi(s)) + \mathbb{E}\left[\left.\sum_{t=1}^{\infty}\gamma^t R(s_t, \pi(s_t))\right| s_0=s;\pi\right] \\
&\stackrel{(b)}{=} R(s,\pi(s)) + \gamma\mathbb{E}\left[\left.\sum_{\tau=0}^{\infty}\gamma^\tau R(s_\tau, \pi(s_\tau))\right| s_0=s;\pi\right] \\
&\stackrel{(c)}{=} R(s,\pi(s)) + \gamma\sum_{s'}P(s'|s,\pi(s))\mathbb{E}\left[\left.\sum_{\tau=0}^{\infty}\gamma^\tau R(s_\tau, \pi(s_\tau))\right| s_0=s';\pi\right]\\
&= R(s,\pi(s)) + \gamma\sum_{s'}P(s'|s,\pi(s))V_{\pi}(s').
\end{aligned}
\tag{3.13}
```

</div>

∎

<div class="definition">

**Definition 3.8** (Optimal policy).
The solution of an MDP among a given set of policies $`\Pi`$ is an *optimal policy* $`\pi^*`$ such that:

<div class="equation">

```math
\pi^*\in \operatorname*{argmax}_{\pi\in\Pi,s\in\mathcal{S}}V_{\pi}(s)
```

</div>

The value function associated with this optimal policy is then called the *optimal value function*, $`V^*=V^{\pi^*}`$.
</div>

### 3.3.2 Bandit problem {#sec-bandit}

#### a. Description of the K-armed bandit problem

A multi-armed bandit can be seen as a particular case of an MDP with a single state that is not affected by the actions, with a stochastic reward ([Feldman and Domshlak, 2014](bibliography.md#ref-feldman2014)). The bandit problem, introduced by Robbins ([1985](bibliography.md#ref-robbins1985)), models the situation of an agent faced with $`K`$ possible arms (actions) that it must choose to play. At each time $`t`$, the agent chooses an action $`k`$ ($`\in [1,K]`$) and then receives a reward $`x_{k,t}`$ drawn from a distribution $`\nu_k`$ whose law is unknown, assumed to be fixed but dependent on the chosen action. The objective is to accumulate the largest sum of rewards after a given duration. The agent then faces the *exploration-exploitation* trade-off. Indeed, to maximize the cumulative reward, it is in its interest to repeat the best action obtained so far (*exploitation*); however, to determine the best action, it is necessary to try other actions that may turn out to be suboptimal (*exploration*). These exploration steps are all the more important since, because the reward allocated after a given action is drawn from a probability distribution, several iterations are needed to evaluate its real benefit in terms of expected reward. In bandit problems, as well as in many so-called heuristic optimization algorithms (genetic algorithms ([Golberg, 1989](bibliography.md#ref-golberg1989)), particle swarm optimization ([Eberhart and Kennedy, 1995](bibliography.md#ref-eberhart1995)), simulated annealing ([Kirkpatrick et al., 1983](bibliography.md#ref-kirkpatrick1983)), etc.), exploration is generally favored at the beginning of the search and then, once enough information has been gathered, priority is progressively given to exploitation.

**Cumulative regret.** To decide which action to choose at each time $`t`$, the agent uses a policy $`\pi`$. Let $`\mu^*`$ denote the expectation of the reward associated with the best action, and $`x_t`$ the reward received at time $`t`$ regardless of the selected arm. In order to evaluate the performance of a given policy, we introduce the notion of **cumulative regret** after $`n`$ draws, defined by the relation:

<div class="equation" id="eq-cumulative_regret">

```math
R_n = n\cdot\mu^* - \sum_{t=1}^{n} x_t
\tag{3.14}
```

</div>

Auer et al. ([2002](bibliography.md#ref-auer2002)) propose a set of so-called UCB (Upper Confidence Bounds) policies guaranteeing that $`\mathbb{E}_{}\left[R_n\right]`$, the mean cumulative regret, behaves logarithmically in $`n`$. [Algorithm 3](#alg-bandit) shows the resolution of a bandit problem using the UCB1 policy, the best known of the UCB-type policies.

<div class="algorithm" id="alg-bandit">

**Algorithm 3.** Deterministic policy UCB1 ([Auer et al., 2002](bibliography.md#ref-auer2002))

**Input:** Number of draws: $`T`$; $`K`$ arms: $`\{1,\dots,K\}`$

- <em class="comment">// Initialization</em>
- **foreach** $`k\in\{1,\dots,K\}`$ **do**
  - Play arm $`k`$ and receive the reward $`x_{k,0}`$
  - $`\bar{\mu}_{k,0}\gets x_{k,0}`$
  - $`n_{k,0} \gets 1`$
- **for** $`t = 1\dots T`$ **do**
  - $`I\gets \displaystyle\operatorname*{argmax}_{k\in\{1,\dots,K\}} \bar{\mu}_{k,t}+ \sqrt{\frac{2\cdot\text{log} (t)}{n_{k,t}}}`$ <em class="comment">// Selection of the arm according to the UCB criterion</em>
  - $`x_{I,t}\gets`$ play arm $`I`$ <em class="comment">// Collection of the reward</em>
  - $`\bar{\mu}_{I,t}\gets \displaystyle\frac{(n_{I,t-1})\cdot\bar{\mu}_{I,t-1} + x_{I,t}}{n_{I,t-1} + 1}`$ <em class="comment">// Update of the mean reward</em>
  - $`n_{I,t} \gets n_{I,t-1} + 1`$ <em class="comment">// Update of the number of draws</em>

</div>

At each time $`t`$, UCB1 chooses the arm $`I`$ to play by solving:

<div class="equation">

```math
I=\displaystyle\operatorname*{argmax}_{k\in\{1,\dots,K\}} \bar{\mu}_{k,t}+ \sqrt{\frac{2\cdot\text{log} (t)}{n_{k,t}}}
```

</div>

where the term $`n_{k,t}`$ represents the number of times arm $`k`$ has been selected at time $`t`$ and the term $`\bar{\mu}_{k,t} =\displaystyle \frac{1}{n_{k,t}}\sum_{\tau=1}^{n_{k,t}}x_{k,\tau}`$ is the empirical mean of the reward associated with action $`k`$ at time $`t`$. The term $`\bar{\mu}_{k,t}`$ tends to favor the *exploitation* of the most promising arms, while the term $`\sqrt{\frac{2\cdot\text{log} (t)}{n_{k,t}}}`$, proportional to the inverse of the square root of the number of selections of the arm, favors the *exploration* of the least often selected arms.

#### b. A variant, the pure exploration problem {#sec-pure_exploration}

Although the bandit problem is general enough to cover a wide range of applications, there is another category of fairly similar problems for which the classical formulation of the problem is not suitable. These are the *pure exploration* problems ([Bubeck et al., 2009](bibliography.md#ref-bubeck2009); [Bubeck et al., 2011](bibliography.md#ref-bubeck2011)). Unlike the classical framework of bandit problems, in which the exploration and exploitation phases are intertwined, they are quite distinct in a pure exploration problem. A typical scenario of the classical bandit problem is that of clinical trials. In this case, at each trial the agent makes a trade-off between two actions: *treating the largest number of patients (exploitation)* or *finding a better (or the best) treatment (exploration)*. Now consider the scenario presented by Bubeck et al. ([2009](bibliography.md#ref-bubeck2009)) of a cosmetics company that carries out a test phase on its products before putting them on the market. In this scenario, the test phase corresponds to a "pure" exploration phase, whereas the decision on the final product to put on the market constitutes the exploitation phase.

**Recommendation strategies.** To formulate the pure exploration problem, we introduce the notion of recommendation strategy $`\psi`$. Bubeck et al. ([2009](bibliography.md#ref-bubeck2009)) present three types of eligible recommendation functions.

- **EBA - Empirical best arm.** This recommendation strategy aims to select the arm associated with the best empirical mean of the rewards. This strategy may seem sensible; it is nevertheless very risky, the risk being to choose a suboptimal arm that has been visited too rarely for this to be noticed. EBA is a particularly appropriate recommendation method when it is combined with a uniform selection strategy.
- **MPA - Most played arm.** The arm played most often is recommended. This strategy is more cautious than the previous one. It is well suited when combined with a UCB-type exploration strategy, which aims to play the most promising arms more frequently.
- **Empirical distribution of plays.** An arm is chosen at random according to a probability distribution constructed from the empirical means of the rewards of each arm.

**Simple regret.** The notion of cumulative regret is not suited to evaluating the performance of the strategies (exploration and recommendation) for pure exploration problems, because only the final recommendation counts. To overcome this problem, Bubeck et al. ([2009](bibliography.md#ref-bubeck2009)) introduce the notion of **simple regret**. At a time $`t`$, the simple regret is defined as the difference between the expectation of the best known arm $`\mu^*`$ and the expectation of the recommended arm $`\mu_{\psi(t)}`$.

<div class="equation" id="eq-simple_regret">

```math
r_t = \mu^* - \mu_{\psi(t)}
\tag{3.15}
```

</div>

Bubeck et al. ([2009](bibliography.md#ref-bubeck2009)) establish a link between the concepts of cumulative regret and simple regret, which can be summarized as follows: "The smaller the cumulative regret, the larger the simple regret". Indeed, a small cumulative regret implies that more resources have been devoted to exploitation, and therefore that exploration has been neglected; consequently, the simple regret is larger because we are not able to provide the best recommendation.

### 3.3.3 Monte Carlo tree search {#sec-mcts}

As mentioned by Feldman and Domshlak ([2014](bibliography.md#ref-feldman2014)), when an MDP is given explicitly, exact resolution by dynamic programming is applicable; on the other hand, if it is given generatively by means of simulators, Monte Carlo tree search (MCTS) is more appropriate for solving the MDP. MCTS is an algorithm that efficiently approximates the optimal solutions of a decision problem in an uncertain environment. MCTS has notably gained great renown in computer Go ([Brügmann, 1993](bibliography.md#ref-brugmann1993); [Gelly and Silver, 2007](bibliography.md#ref-gelly2007); [Silver et al., 2016](bibliography.md#ref-silver2016)), showing honorable performance where the traditional tree search approaches ($`A^*`$ ([Hart et al., 1968](bibliography.md#ref-hart1968)), *Minimax* or its improvement *Alpha-Beta*[^ch3-deepblue] ([Knuth and Moore, 1976](bibliography.md#ref-knuth1976))) had failed. This algorithm is particularly well suited to decision-making problems whose decision space can be represented by a tree. By combining a search tree with random sampling, MCTS progressively builds and explores a search tree on the basis of the statistics recorded during previous visits. The tree is built by favoring the paths that seem most promising, without however neglecting the exploration of new paths. In its simplest form, MCTS mainly comprises 4 steps (see [Figure 3.5](#fig-mcts)):

[^ch3-deepblue]: As it happens, the *Alpha-Beta* algorithm was used on the *Deep Blue* machine ([Campbell et al., 2002](bibliography.md#ref-campbell2002)) in its confrontation with Garry Kasparov, chess world champion, in 1997.

1. **Selection.** During the selection phase, the algorithm uses a policy to recursively select a path from the root to a terminal node (leaf of the tree). The policy is based on the information acquired during previous explorations to decide the next child node to visit. Child nodes that have never been visited are tested first.
2. **Expansion.** One or more child nodes corresponding to never-explored sequences of actions are added to the current tree.
3. **Simulation.** A random simulation corresponding to the chosen sequence of actions is carried out. This simulation generates an output.
4. **Backpropagation.** The information relating to the last simulation is backpropagated to all the nodes belonging to the path traversed.

<figure id="fig-mcts">

![General approach of Monte Carlo tree search ](images/mcts.svg)

<figcaption>

**Figure 3.5.** General approach of Monte Carlo tree search ([Browne et al., 2012](bibliography.md#ref-browne2012)).

</figcaption>
</figure>

The *selection* and *expansion* phases call on a policy (called the *tree policy*) whose purpose is to resolve the trade-off between exploration (covering the still unexplored regions of the tree) and exploitation (choosing a node that ensures an optimal gain, according to current knowledge). In [Section 3.3.3.a](#sec-uct) we will see the UCT (Upper Confidence bounds for Trees) algorithm ([Kocsis and Szepesvári, 2006](bibliography.md#ref-kocsis2006)), a variant of MCTS using a selection policy based on the algorithms developed for solving the multi-armed bandit problem (see [Section 3.3.2](#sec-bandit)) ([Robbins, 1985](bibliography.md#ref-robbins1985)).

The algorithm is run until a stopping condition is met. This condition can be of various kinds: a time or memory limit, a maximum number of tree traversals, etc. In all cases, the algorithm is designed to return the best decision that could be tested over all the iterations. If the algorithm could be run for an infinite duration, it would examine all the possibilities.

**Final recommendation.** Once the exploration has stopped, the information stored in the tree must be exploited to decide which sequence of actions should be performed. Schadd ([2009](bibliography.md#ref-schadd2009)) lists 4 distinct strategies. Similarities can be noted between the recommendation functions **EBA** and **MPA** introduced by Bubeck et al. ([2009](bibliography.md#ref-bubeck2009)) and the following recommendations:

- **Max child:** Choose the action with the highest mean score. This strategy can be risky, notably if the associated node has been visited very little, in which case the large variance of the score obtained for this node makes its associated gain uncertain. The following, more robust method is preferable.
- **Robust child:** Choose the action associated with the most visited node. This method makes sense insofar as the selection policy used tends to favor the exploration of the paths associated with the most promising sequences of actions, to the detriment of the least promising ones.
- **Max-Robust child:** Choose the action associated with the node having both the highest mean score and the largest number of visits. If no node satisfies these two conditions, it is better to continue running the algorithm.
- **Secure child:** Choose the action that maximizes a lower confidence bound.

In the end, the choice of a suitable strategy depends on the constraints of the problem, on the policy used during the selection phase and also on the type of information stored during the backpropagation phase. This list is therefore not exhaustive.

#### a. UCT {#sec-uct}

Introduced by Kocsis and Szepesvári ([2006](bibliography.md#ref-kocsis2006)), the UCT algorithm (for Upper Confidence bounds for Trees) is the combination of the MCTS algorithm and the UCB algorithm described above. Also called *hierarchical bandits*, UCT consists in associating with each non-terminal node a bandit problem in which the $`K`$ arms correspond to $`K`$ nodes of a tree, among which a choice must be made in order to recursively build a path. In the same way that the solution of UCB converges to the best arm, the solution of UCT converges to the best path. The UCB1 algorithm, suggested as the *tree policy*, introduces a slight modification to take into account the drift of the reward value, which is due to the fact that a node is followed by a progressively explored subtree. This adaptation is characterized by the introduction of a constant $`C_p`$.

**UCT tree policy.**

- Initialization: explore the child nodes once.
- At time $`t`$, choose the child node $`I_t`$ such that:

<div class="equation" id="eq-uct">

```math
I_t = \operatorname*{argmax}_{k\in\{1\dots K\}} \bar{\mu}_{k,t}+ 2C_p\sqrt{\frac{\text{log} (t)}{n_{k,t}}}
\tag{3.16}
```

</div>

The value of the constant $`C_p`$ must be chosen so as to satisfy the tail inequalities [(3.17)](#eq-hoeffding) derived from Hoeffding's inequality, under the assumption that the reward values obtained are independent and identically distributed.

<div class="equation" id="eq-hoeffding">

```math
\begin{aligned}
P\left(\bar{\mu}_{k,t} \geq \mu_k + 2C_p\sqrt{\frac{\text{log} (t)}{n_{k,t}}}\right) &\leq t^{-4}\\
P\left(\bar{\mu}_{k,t} \leq \mu_k - 2C_p\sqrt{\frac{\text{log} (t)}{n_{k,t}}}\right) &\leq t^{-4}\\
\text{where } \mu_k = \lim_{t\rightarrow\inf}\bar{\mu}_{k,t}
\end{aligned}
\tag{3.17}
```

</div>

The rest of the algorithm remains unchanged compared with the classical form of MCTS.

### 3.3.4 BAAL: a bandit algorithm dedicated to active learning {#sec-baal}

Philippe Rolet's thesis ([Rolet, 2011](bibliography.md#ref-RoletThese)) proposes the BAAL algorithm (*BAndit-based Active Learner*) ([Rolet et al., 2009b](bibliography.md#ref-Rolet1997); [Rolet et al., 2009a](bibliography.md#ref-rolet2009)), an algorithm that exploits UCT to solve the classification problem in the framework of active learning.

In the context of this work on classification, the learner plays against an unknown oracle function, which is however assumed to belong to the version space generated from the initial set of labeled data. At each round of the game, certain instances are selected and the oracle provides a label for them. At the end of the game, $`T`$ examples have thus been labeled and form the training set on the basis of which the reward is defined, according to the generalization error associated with the hypothesis learned in this way. Prior to this "real" game, it is possible to train the player, and thus to establish a good strategy before the actual confrontation, by imitating the game presented above using a virtual or *surrogate* oracle drawn uniformly from the version space. The reward is then computed in the same way, according to the generalization error evaluated with respect to the surrogate oracle. It can be shown that by repeating these training rounds many times, the mean empirical reward converges to the expectation of this variable.
