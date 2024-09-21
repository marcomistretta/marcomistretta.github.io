---
name: Improving Zero-shot Generalization of Learned Prompts via Unsupervised Knowledge Distillation
tools: [CLIP, knowledge-distillation, few-shot-learning, prompt-learning, vision-language-model, parameter-efficient-fine-tuning]
src:  media/KDPL.png
#description: The main contribution of this work is to tackle the problem of table extraction, exploiting Graph Neural Networks. Node features are enriched with suitably designed representation embeddings. These representations help to better distinguish not only tables from the other parts of the paper, but also table cells from table headers. 
description: Accepted at ECCV 2024 
external_url: https://arxiv.org/abs/2407.03056
---

# Improving Zero-shot Generalization of Learned Prompts via Unsupervised Knowledge Distillation

> Authors: **{% include elements/highlight.html text="Marco Mistretta" %}**, A. Baldrati,  M. Bertini, Andrew D. Bagdanov
>
> Comments: **{% include elements/highlight.html text="ECCV 2024" %}**
> 
> Venue: **{% include elements/highlight.html text="Main Conference" %}**

{% include elements/figure.html image="media/KDPL.png" caption="" %}

#### Abstract

Vision-Language Models (VLMs) demonstrate remarkable zero-shot generalization to unseen tasks, but fall short of the performance of supervised methods in generalizing to downstream tasks with limited data. Prompt learning is emerging as a parameter-efficient method for adapting VLMs, but state-of-the-art approaches require annotated samples. In this paper we propose a novel approach to prompt learning based on unsupervised knowledge distillation from more powerful models.
Our approach, which we call Knowledge Distillation Prompt Learning (KDPL), can be integrated into existing prompt learning techniques and eliminates the need for labeled examples during adaptation. Our experiments on more than ten standard benchmark datasets demonstrate that KDPL is very effective at improving generalization of learned prompts for zero-shot domain generalization, zero-shot cross-dataset generalization, and zero-shot base-to-novel class generalization problems. KDPL requires no ground-truth labels for adaptation, and moreover we show that even in the absence of any knowledge of training class names it can be used to effectively transfer knowledge.

<p class="text-center">
{% include elements/button.html link="https://arxiv.org/abs/2407.03056" text="paper" %}
{% include elements/button.html link="https://github.com/miccunifi/KDPL" text="code" %}
</p>