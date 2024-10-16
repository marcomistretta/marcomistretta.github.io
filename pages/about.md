---
layout: page
title: About
permalink: /about/
weight: 1
---

# **About Me**

Hi, I’m **{{ site.author.name }}**! 👋<br>
I’m an AI enthusiast 🤖 with a strong background in **Computer Engineering** and **Artificial Intelligence**, currently pursuing my PhD at **MICC**, University of Florence, Italy 🇮🇹, under the supervision of **Prof. Andrew D. Bagdanov**.

I’m passionate about understanding how machines perceive and interpret the world 🌍, especially through the lens of **Multimodal Learning** 📚. I’m constantly exploring new ways to push the boundaries in:

- 🧠 **Natural Language Processing (NLP)**: Teaching machines to understand and generate human language 🗣️.
- 🔍 **Contrastive Self-Supervised Learning**: Uncovering hidden insights from data without labels 🔑.
- 🔄 **Incremental Learning**: Enabling models to learn continuously while retaining knowledge 🧑‍🎓.
- 🎯 **Few-Shot Learning & Test-Time Adaptation**: Building systems that adapt with minimal data and optimize performance on the fly 🚀.

# **Education** 🎓

<div class="row">
{% include about/timeline.html %}
</div>

<div class="row">
{% include about/skills.html title="Programming Skills 💻" source=site.data.programming-skills %}
{% include about/skills.html title="Technologies 🔧" source=site.data.technologies %}
</div>

# **Experience** 💼

<div class="row">
  <div class="col-md-12">
    {% for exp in site.data.experiences %}
      <div class="experience-item" style="margin-bottom: 20px;">
        <h3>{{ exp.title }} - {{ exp.location }}</h3>
        <p><strong>{{ exp.from }} - {{ exp.to }}</strong></p>
        <ul>
          {% for item in exp.description %}
            <li>{{ item }}</li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </div>
</div>
