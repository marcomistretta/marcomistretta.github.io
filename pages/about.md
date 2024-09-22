---
layout: page
title: About
permalink: /about/
weight: 3
---

# **About Me**

Hi I am **{{ site.author.name }}** :wave:,<br>
I am an AI enthusiast with a solid background in Computer Engineering and Artificial Intelligence. <br>
I am currently a PhD student at MICC, University of Florence, Italy, under the supervision of Prof. Andrew D. Bagdanov.<br>
I have a strong interest in Multimodal Learning, Natural Language Processing, Contrastive Self-Supervised Learning, and Incremental Learning.

<div class="row">
  <div class="col-md-12">
    <h2>Education</h2>
    {% for edu in site.data.education %}
      <div class="education-item" style="margin-bottom: 20px;">
        <h3>{{ edu.title }}</h3>
        <p><strong>{{ edu.from }} - {{ edu.to }}</strong></p>
        <ul>
          {% for item in edu.description %}
            <li>{{ item }}</li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </div>
</div>

<!-- Experience Section -->
<div class="row">
  <div class="col-md-12">
    <h2>Experience</h2>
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


<div class="row">
{% include about/skills.html title="Programming Skills" source=site.data.programming-skills %}
{% include about/skills.html title="Technologies" source=site.data.technologies %}
</div>

<div class="row">
{% include about/timeline.html %}
</div>