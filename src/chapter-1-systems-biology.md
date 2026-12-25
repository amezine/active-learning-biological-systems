# Chapter 1. Systems biology {#chap-Biologie}

<div class="epigraph">

*"One cannot make a scientific theory of an individual, since each one is unique, but one can make a scientific theory of the universal conditions of existence of individuals."*

Alain Prochiantz

</div>

In this thesis, we are particularly interested in the problem of identifying biological dynamical systems. This section presents some elements of systems biology in order to introduce the notion of *gene regulatory network* and its representation as a biological dynamical system.

## 1.1 The living cell {#sec-biology}

Cells are the constituent units of every living being. They contain a carrier of genetic information, DNA (deoxyribonucleic acid), and a cytoplasm, an aqueous solution comprising various biomolecules. They are divided into two broad categories, *prokaryotes* ([Figure 1.1](#fig-prokaryote)) and *eukaryotes*[^ch1-eucaryote] ([Figure 1.2](#fig-eukaryote)), which are distinguished by the presence or absence of a nucleus delimited by a nuclear envelope. In prokaryotes, which include bacteria, this envelope is absent and the DNA circulates freely inside the cytoplasm. In eukaryotes, the DNA is contained within the nuclear membrane that surrounds the nucleus. Eukaryotes make up a large part of living organisms, including several categories of single-celled and multicellular organisms: animals, fungi, plants and protozoa.

[^ch1-eucaryote]: The term eukaryote comes from the Greek *Eukaryota*, "which literally means 'those that possess a true nucleus'" (*Wikipedia*).

<figure id="fig-prokaryote" style="--w: 70%">

![Structure of a typical prokaryotic cell](images/prokaryote.svg)

<figcaption>

**Figure 1.1.** Structure of a typical prokaryotic cell.

</figcaption>
</figure>

<figure id="fig-eukaryote" style="--w: 70%">

![Structure of an animal-type eukaryotic cell](images/eukaryote.svg)

<figcaption>

**Figure 1.2.** Structure of an animal-type eukaryotic cell.

</figcaption>
</figure>

## 1.2 Gene expression

DNA ([Figure 1.3](#fig-dna)) is a macromolecule, present in every cell and structured into chromosomes, which serves as a vector for the *genetic information* necessary for the cell to function. The basic units of this genetic information are the genes, which are segments (or loci) of DNA. In a given individual, every cell contains this same information. It is the interaction with the environment that causes a gene to be *expressed*, inducing a different behavior of the cells.

<figure id="fig-dna" style="--w: 70%">

![Diagram of DNA](images/dna.svg)

<figcaption>

**Figure 1.3.** Diagram of DNA.

</figcaption>
</figure>

The central dogma of molecular biology ([Crick, 1970](bibliography.md#ref-crick)) states the principle according to which genetic information is conserved and used: DNA is transcribed into RNA, which may or may not be translated into an assembly of amino acids constituting the protein ([Figure 1.4](#fig-central_dogma)). The set of these operations constitutes *gene expression*, which involves two fundamental mechanisms, *transcription* and *translation*.

<figure id="fig-central_dogma" style="--w: 80%">

![The central dogma of molecular biology](images/central_dogma.svg)

<figcaption>

**Figure 1.4.** The central dogma of molecular biology.

</figcaption>
</figure>

Transcription can produce two types of RNA (ribonucleic acid): *coding* and *non-coding* RNAs. Also called messenger RNAs (mRNAs), coding RNAs are intended to be translated into proteins by the ribosomes. Non-coding RNAs, for their part, are not translated into proteins but can fulfill other functions. There are different types of RNA, for example transfer RNAs (tRNA, [Figure 1.5](#fig-traduction)), which are involved in the translation process, or ribosomal RNAs (rRNA) which, combined with proteins, form ribosomes. The importance of non-coding RNAs was long underestimated, but recent studies aim to identify them and predict their structures ([Fariza, 2014](bibliography.md#ref-tahi2014)). We will nevertheless focus here exclusively on the role played by coding RNAs.

<figure id="fig-traduction" style="--w: 75%">

![Diagram of the mechanism of translation of messenger RNA into proteins](images/traduction.svg)

<figcaption>

**Figure 1.5.** Diagram of the mechanism of translation of messenger RNA into proteins.

</figcaption>
</figure>

## 1.3 Gene regulatory network {#sec-grn}

Proteins can play different roles within the cell. They can act as receptors in cell signaling, serve in the construction of ribosomes, or act as catalysts (enzymes), thereby accelerating certain chemical reactions. Proteins also play an important role in the mechanism that regulates gene expression. Indeed, a protein can act as a *transcription factor*. This means that the protein can influence positively (activator) or negatively (inhibitor) the transcription of one or more genes. Transcription factors act by binding to the regulatory sequences (promoter and operon) of the genes to be transcribed. The set of interactions existing between the different genes and their products forms what is called a gene regulatory network ([Brazhnik et al., 2002](bibliography.md#ref-brazhnik2002)). A gene $`i`$ is said to inhibit (or negatively regulate) another gene $`j`$ if the product of the expression of gene $`i`$ prevents gene $`j`$ from being expressed. And a gene $`i`$ is said to activate (or positively regulate) another gene $`j`$ if, on the contrary, the expression of gene $`i`$ promotes that of gene $`j`$. By forming a directed graph $`G=(V,A)`$ whose vertices $`V`$ represent the different genes and whose arcs $`A`$ represent the regulations that may occur, we can build a qualitative model representative of the regulatory network.

<div class="equation">

```math
G=\left(
    \begin{array}{ccc}
        0 & 0 & \textcolor{#2F6B9A}{1} \\
        \textcolor{#B0483A}{-1} & 0 & \textcolor{#2F6B9A}{1} \\
        0 & \textcolor{#2F6B9A}{1} & 0
    \end{array}
\right)
```

</div>

<figure id="fig-regulatory_network">

![Example of a gene regulatory network](images/regulatory_network.svg)

<figcaption>

**Figure 1.6.** Example of a gene regulatory network. The blue (resp. red) arrows represent activations (resp. inhibitions). The incidence matrix $`G`$ provides a mathematical representation of the graph.

</figcaption>
</figure>

This mode of representation ([Figure 1.6](#fig-regulatory_network)) is a simplification that only shows the influences of the genes on one another. In reality, regulations between genes do not necessarily occur so directly ([Figure 1.7](#fig-omics)). These regulations can involve proteins, protein complexes (one protein transporting another) or metabolites (sugar, nucleotide, amino acid or lipid).

<figure id="fig-omics">

![Example of a biological regulatory network](images/omics.svg)

<figcaption>

**Figure 1.7.** Example of a biological regulatory network. The dotted arrows represent indirect regulations.

</figcaption>
</figure>

Gene regulatory network inference consists in identifying the structure of the network of influences between the genes involved in a regulation process. Ristevski ([2013](bibliography.md#ref-ristevski2013)) presents a state of the art of the most commonly used inference methods. Once the structure is known, we can turn to the dynamics of variation of the mRNA and protein concentrations. Various formalisms, continuous or discrete, have been used to model these dynamics and have given rise to a very rich literature (see, for example, the review by De Jong ([2002](bibliography.md#ref-dejong2002))). In this thesis, we have used that of ordinary differential equations, first introduced by Chen et al. ([1999](bibliography.md#ref-chen1999)).

## 1.4 Dynamical modeling of gene regulation

### 1.4.1 Components of a biological dynamical system

A dynamical system is a system that evolves over time. It can be described by the following components:

- state variables $`\mathbf{x}`$, which represent the values taken by certain characteristic quantities of the system,
- control variables $`\mathbf{u}`$, which represent the external stimuli by which the system is influenced: among them, we distinguish those that the observer can manipulate to control the behavior of the system,
- an evolution rule $`f`$, which describes the relations between the variables of the system and makes it possible to determine the evolution of the system over time,
- observation functions giving access to observable variables $`\mathbf{y}`$,
- parameters $`\boldsymbol{\theta}`$, which are constants that may appear in the evolution or observation functions.

We distinguish discrete-time dynamical systems, which can be described by a system of transition equations, and continuous-time dynamical systems, which can be described by a system of ordinary differential equations.

### 1.4.2 Modeling gene regulatory networks

The first models of regulatory networks relied on a logical formalism, that of René Thomas's networks. As presented by Hidde de Jong ([De Jong, 2002](bibliography.md#ref-dejong2002)), this discrete formalism sheds light on the logic of the regulations at work, but does not allow the fine-grained modeling of the system's behavior that may be desired, for example, for prediction. Quantitative models offer this possibility. Although they involve difficult modeling choices, they have attracted a great deal of interest, notably because the methods for estimating their parameters, which are also numerical, were numerous. Among these models, systems of ordinary differential equations (ODEs) are the most widely used.

### 1.4.3 Ordinary differential equations

Most ODE models follow the construction proposed by Chen and colleagues ([Chen et al., 1999](bibliography.md#ref-chen1999)):

<figure id="fig-simple_grn">

![Simplified dynamical system of a gene regulatory network ](images/simple_grn.svg)

<figcaption>

**Figure 1.8.** Simplified dynamical system of a gene regulatory network ([Chen et al., 1999](bibliography.md#ref-chen1999)).

</figcaption>
</figure>

A gene regulatory network associated with $`d`$ genes is seen as a dynamical system whose states are the concentrations of the messenger RNAs associated with the $`d`$ genes and the concentrations of the $`d`$ proteins[^ch1-oneprotein] produced by these $`d`$ genes. We denote by $`\mathbf{x}_r(t)`$ the state vector of size $`d`$ of the messenger RNA concentrations measured at time $`t`$, and by $`\mathbf{x}_p(t)`$ the state vector of size $`d`$ of the protein concentrations measured at time $`t`$. The vector $`\mathbf{x}(t)= [\mathbf{x}_r(t),\mathbf{x}_p(t)]=[r_{1}, \ldots, r_{d},p_{1}, \ldots, p_{d}]`$ of size $`2d`$ describes the complete state of the system. Chen et al. ([1999](bibliography.md#ref-chen1999)) propose the following model:

<div class="equation">

```math
\begin{aligned}
\frac{d\mathbf{x}_{r}}{dt} &= f(\mathbf{x}_{p}) - \mathbf{V}\cdot\mathbf{x}_r,\\
\frac{d\mathbf{x}_{p}}{dt} &= \mathbf{L}\cdot\mathbf{x}_{r} - \mathbf{U}\cdot\mathbf{x}_p,
\end{aligned}
\tag{1.1}
```

</div>

where $`\mathbf{L}`$ is a diagonal matrix containing the translation rates of each protein, $`\mathbf{V}`$ is a diagonal matrix containing the degradation rates of the messenger RNAs, and $`\mathbf{U}`$ is a diagonal matrix containing the degradation rates of the proteins. Early work proposed a function $`f`$ that is linear in $`\mathbf{x}_p`$ (that is, $`f(\mathbf{x}_p) = \mathbf{C} \mathbf{x}_p`$), which is not very realistic; various nonlinear models were then studied, such as the inertial model of Perrin et al. ([2003](bibliography.md#ref-perrin2003)). The model that has been used the most so far is certainly that of the nonlinear Michaelis-Menten equations with Hill kinetics, designed and widely used for modeling enzymatic reactions.

[^ch1-oneprotein]: Under the restrictive assumption that each gene corresponds to a single protein resulting from its transcription and then translation.

The Michaelis-Menten equations were proposed to model enzyme kinetics in biochemical reactions (detailed in [Section B.1](appendix-b-kinetic-equations.md#sec-michaelis-menten)). However, they are also used to model gene regulatory networks in the following way: the linear differential equations proposed by Chen et al. ([2010](bibliography.md#ref-chen2010)) describing the evolution of the protein concentrations are kept, but nonlinearities are introduced in the action of the regulators. Consider the case where the expression of gene $`i`$ is "activated" by the transcription factor $`j`$. The following differential equation:

<div class="equation">

```math
\frac{dr_{i}}{dt}= \dot{r_{i}} = \gamma_{i} \cdot g^{+}(p_{j};K_{ji,}h) - k_r r_{i},
\tag{1.2}
```

</div>

is composed of two terms on the right-hand side. The first involves the image under the Hill function $`g^{+}`$, defined below, of the concentration $`p_{j}`$ of protein $`j`$, and the factor $`\gamma_{i}`$, the transcription rate of gene $`i`$ measured in $`nmol.s^{-1}`$. The other term, which is linear, $`- k_r r_{i}`$, expresses the degradation of the messenger RNAs with a degradation rate $`k_r`$ that is generally chosen to be identical for the different messenger RNAs of a given organism.

Hill functions express the "inducing" action of a transcription factor $`j`$, present at concentration $`p_{j}>0`$, on a target gene $`i`$. They are given, for activation ($`g^{+}`$) and inhibition ($`g^{-}`$) respectively, by the following expressions:

<div class="equation" id="eq-hill_activation">

```math
g^{+}_{j,i}(p_{j}) = \frac{p_{j}^{h_{j,i}}}{p_{j}^{h_{j,i}} + K_{j,i}^{h_{j,i}}}
\tag{1.3}
```

</div>

<div class="equation" id="eq-hill_inhibition">

```math
g^{-}_{j,i}(p_{j})=\frac{K_{j,i}^{h_{j,i}}}{p_{j}^{h_{j,i}} + K_{j,i}^{h_{j,i}}} =  1 - g^{+}_{j,i}(p_{j})
\tag{1.4}
```

</div>

These functions take their values in the interval $`\left[0,1\right]`$. The parameter $`h`$, which is unitless, is defined as the degree of cooperation between genes $`i`$ and $`j`$. The larger $`h`$ is, the more abrupt the activation. The parameters denoted $`K`$ are the dissociation constants. When the concentration $`p_{j}`$ reaches the value $`K`$, the regulated gene is half activated (that is, the concentration of its mRNA is 1/2). The shapes of these curves for different values of $`h`$ are presented in [Figure 1.9](#fig-hill).

<figure id="fig-hill">

![Shapes of the Hill functions](images/hill.svg)

<figcaption>

**Figure 1.9.** Shapes of the Hill functions. On the left, the behavior of the Hill activation function as a function of the concentration of the activator. On the right, the behavior of the Hill inhibition function as a function of the concentration of the inhibitor.

</figcaption>
</figure>

A transcriptional regulatory network of $`d`$ genes is subject to the cross-influences of the other genes via the transcription factors. In the remainder of this thesis, we choose a model in which the effects of the activating regulations add up to increase the activity of the targeted gene and the effects of the inhibiting regulations are multiplied. We thus obtain the following general form for the evolution equation of the messenger RNAs related to a target gene $`i`$: $`\forall i=1,\dots,d`$,

<div class="equation" id="eq-hill">

```math
\dot{r_{i}}(t) = \sum_{j} \gamma_{i}\cdot g^{+}(p_{j}(t); K_{ji},h).\prod_{j} \gamma_{i}\cdot g^{-}(p_{j}(t); K_{ji},h) - k_r\cdot r_{i}(t),
\tag{1.5}
```

</div>

with the assumption that a transcription factor $`j`$ cannot be simultaneously an activator and an inhibitor of the same gene.

An example of such a model is detailed in [Section 7.3](chapter-7-illustration.md#sec-dream), which describes the application of our approach to one of the problems of the DREAM challenge. In that application framework, different experimental techniques will also be mentioned, both those that make it possible to measure certain variables and those that perturb the regulatory network. Their description also gives a better grasp of what is at stake in the experimental design problem that we seek to solve, by highlighting the experimental constraints related to the acquisition of this type of data, which are scarce and costly.

## Summary

In this chapter, we introduced certain notions from systems biology, focusing in particular on the definition of gene expression and of gene regulatory network. Through the Michaelis-Menten and Hill formalisms, we showed how the dynamics of biological interaction networks can be modeled in the form of a system of ordinary differential equations.

In what follows, we introduce some fundamental theoretical concepts for the analysis of these models, notably through the notion of *identifiability*. We also present the parametric identification tools from the literature that will be useful in the rest of this manuscript.
