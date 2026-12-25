# Appendix B. Origin of the Michaelis-Menten and Hill kinetic equations {#chap-cinetik}

<div class="epigraph">

*"Politics is for the moment, but an equation is for eternity."*

Albert Einstein

</div>

The Michaelis-Menten and Hill equations were first proposed to model enzymatic reactions in biochemistry. An enzymatic reaction is a chemical reaction catalyzed by an *enzyme* (a particular protein), that is, the presence of the enzyme triggers or accelerates the reaction by which a reactant called the *substrate* $`S`$ is transformed into a *product* $`P`$. This reaction is broken down into two reactions ([Figure B.1](#fig-michaelis-menten)): the formation of an enzyme-substrate complex $`ES`$, and the catalysis that transforms the substrate into the product $`P`$.

<figure id="fig-michaelis-menten" style="--w: 60%">

![Diagram of an enzymatic reaction ](images/michaelis-menten.svg)

<figcaption>

**Figure B.1.** Diagram of an enzymatic reaction ([Guy-Bart, 2015](bibliography.md#ref-guybart2015)).

</figcaption>
</figure>

## B.1 Michaelis-Menten model {#sec-michaelis-menten}

The canonical form of an enzymatic reaction is given by the following equation ([Chen et al., 2010](bibliography.md#ref-chen2010)):

<div class="equation" id="eq-enzymatic">

```math
E + S \overset{k_f}{\underset{k_r}{\rightleftharpoons}}  ES \overset{k_{cat}}{\rightarrow} E + P
\tag{B.1}
```

</div>

The law of mass action makes it possible to model all these reactions in the form of a system of differential equations. The law of mass action states that, in a reaction involving at least two reactants, the reaction rate at a given temperature is proportional to the product of the concentrations of the reactants. Applying this principle to the enzymatic reaction [(B.1)](#eq-enzymatic), we obtain the following system of ordinary differential equations:

<div class="equation" id="eq-ode_enzymatic">

```math
\begin{aligned}
        \frac{d\left[ES\right]}{dt} &= k_f\left[E\right]\left[S\right] - k_r\left[ES\right] - k_{cat} \left[ES\right]\\
        \frac{d\left[E\right]}{dt} &= -k_f\left[E\right]\left[S\right] + k_r\left[ES\right] + k_{cat} \left[ES\right]\\
        \frac{d\left[S\right]}{dt} &= -k_f\left[E\right]\left[S\right] + k_r\left[ES\right] \\
        \frac{d\left[P\right]}{dt} &= k_{cat} \left[ES\right]
    \end{aligned}
\tag{B.2}
```

</div>

In practice, one rather works with the Michaelis-Menten model [(B.3)](#eq-michaelis_mentent), obtained by reducing the number of equations of the system [(B.2)](#eq-ode_enzymatic). This reduction is obtained by using two arguments: the law of conservation of mass and the quasi-steady-state approximation ([Michaelis and Menten, 1913](bibliography.md#ref-michaelis1913)). The classical Michaelis-Menten equation is written in the form:

<div class="equation" id="eq-michaelis_mentent">

```math
\frac{d\left[P\right]}{dt} \simeq -\frac{d\left[S\right]}{dt} \simeq V_{max}\frac{\left[S\right]}{\left[S\right]+K_M}
\tag{B.3}
```

</div>

where $`K_M`$ is the Michaelis constant specific to the enzyme and $`V_{max}`$ is the maximum initial rate:

<div class="equation">

```math
K_M \equiv \frac{k_r+k_{cat}}{k_f} \text{ and } V_{max} = k_{cat} E(0)
```

</div>

## B.2 Hill formalism {#sec-hill_formalism}

The Michaelis-Menten model is not general enough to cover all enzymatic reactions. For more complex reactions such as cooperative enzymatic reactions ([Figure B.2](#fig-hill_kinetik)), a richer model is used, provided by the Hill equations.

<figure id="fig-hill_kinetik" style="--w: 60%">

![Diagram of an enzymatic reaction with cooperativity ](images/hill_kinetik.svg)

<figcaption>

**Figure B.2.** Diagram of an enzymatic reaction with cooperativity ([Guy-Bart, 2015](bibliography.md#ref-guybart2015)).

</figcaption>
</figure>

In this type of reaction, several substrates cooperate to initiate the reaction. The number $`h`$ of substrates that must cooperate is called the *degree of cooperativity* or Hill coefficient. The following equation presents the canonical form of a cooperative enzymatic reaction.

<div class="equation" id="eq-hill_kinetik">

```math
E + h.S \overset{k_f}{\underset{k_r}{\rightleftharpoons}}  ES \overset{k_{cat}}{\rightarrow} E + P
\tag{B.4}
```

</div>

The law of mass action then allows us to write the following system of ordinary differential equations:

<div class="equation" id="eq-ode_hill_kinetik">

```math
\begin{aligned}
        \frac{d\left[ES\right]}{dt} &= k_f\left[E\right]\left[S\right]^h - k_r\left[ES\right] - k_{cat} \left[ES\right]\\
        \frac{d\left[E\right]}{dt} &= -k_f\left[E\right]\left[S\right]^h + k_r\left[ES\right] + k_{cat} \left[ES\right]\\
        \frac{d\left[S\right]}{dt} &= h.(-k_f\left[E\right]\left[S\right]^h + k_r\left[ES\right]) \\
        \frac{d\left[P\right]}{dt} &= k_{cat} \left[ES\right]
    \end{aligned}
\tag{B.5}
```

</div>

Using the same arguments as for the construction of the Michaelis-Menten model, we obtain the following Hill model:

<div class="equation" id="eq-hill_model">

```math
\frac{d\left[P\right]}{dt} \simeq -\frac{d\left[S\right]}{dt} \simeq V_{max}\frac{\left[S\right]^h}{\left[S\right]^h+K_M}
\tag{B.6}
```

</div>

Here again we find $`K_M`$, the Michaelis constant specific to the enzyme, and $`V_{max}`$, the maximum initial rate:

<div class="equation">

```math
K_M \equiv \frac{k_r+k_{cat}}{k_f} \text{ and } V_{max} = h.k_{cat} E(0)
```

</div>
