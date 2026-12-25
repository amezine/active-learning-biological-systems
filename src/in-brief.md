# The thesis in brief

<div class="notice">

This page is a summary for readers who are not specialists. It was written for this website in 2026 and is not part of the original thesis.

</div>

## The problem

Inside a living cell, genes switch each other on and off. Biologists describe these networks with mathematical models: equations that predict how the quantity of each molecule changes over time. Such a model is only useful once its parameters are known, for example how strongly one gene acts on another, or how fast a protein disappears.

Most of these numbers cannot be measured directly. They have to be deduced from experiments, and experiments are slow and expensive. A laboratory with a limited budget therefore faces a practical question: **which experiments should be done, and in which order, to learn as much as possible?**

## The idea

The thesis treats this question as a game with a single player. Each move is an experiment, which has a price. The game ends when the budget is spent, and the score is what has been learned about the model.

A good player thinks several moves ahead. An experiment that looks modest on its own may be the best choice because of what it allows next. To explore these sequences of moves, the thesis uses *Monte Carlo tree search*, a family of methods that also contributed to AlphaGo, the program that beat a world champion at the game of Go. The method simulates a very large number of possible sequences of experiments and spends more and more of its time on the most promising ones.

The result is an algorithm called **EDEN** (*Experimental DEsign for Network inference*). It repeats three steps until the budget runs out:

1. **Estimate** the parameters of the model from the data available, and keep a set of candidate models that agree with these data.
2. **Recommend** the next experiment by playing the game on the computer with these candidates.
3. **Do that experiment**, add its results to the data, and start again.

<figure style="--w: 60%">

![The cycle of the EDEN algorithm](images/eden.svg)

<figcaption>

The cycle of the EDEN algorithm, described in [Chapter 6](chapter-6-eden.md).

</figcaption>
</figure>

## The main result

EDEN was tested on a problem from DREAM7, an international competition held in 2012. The task was to find the 45 unknown parameters of a network of 9 genes, with a budget of 10,000 credits to buy simulated experiments.

The author's team took part in the competition before EDEN existed, and finished 5th out of 12. EDEN was then applied to the same problem, under conditions reproduced as closely as possible, since the data of the competition were no longer available. Compared with the 12 teams, it obtained:

- the smallest error when predicting how the network behaves in a new situation;
- the second smallest error on the values of the parameters.

The best team of the competition also planned its experiments with trees of possible moves, but built them by hand, on paper. EDEN builds them automatically. The full comparison is in [Chapter 7](chapter-7-illustration.md#sec-performance_dream).

## Why it matters

Choosing experiments well means learning more from the same budget. The approach can take into account different types of experiments, their prices and a total budget, so it could help in fields where each measurement is costly. The thesis mentions the study of biological rhythms to choose the best time to give a treatment, and the production of active compounds such as medicines.

## The limits

- The tests were made on simulated data, not in a laboratory.
- The computations are long, especially for large networks.
- The structure of the network, meaning which gene acts on which, must be known in advance.
- A few settings of the algorithm have to be adjusted for each type of problem.

## To read more

- The [introduction](introduction.md) presents the context and the organization of the thesis.
- [Chapter 5](chapter-5-sequential-formulation.md) explains how choosing experiments becomes a game.
- [Chapter 6](chapter-6-eden.md) describes EDEN in detail.
- The [conclusion](conclusion.md) discusses the limits and the next steps.
