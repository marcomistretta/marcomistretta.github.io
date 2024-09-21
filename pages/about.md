---
layout: page
title: About
permalink: /about/
weight: 3
---

<section class="about-section" style="padding: 50px 0;">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-8 text-center">
        <h1 class="display-4">Hi there 👋</h1>
        <p class="lead" style="margin-bottom: 30px;">
          I am Marco Mistretta, an AI enthusiast with a solid background in Computer Engineering and Artificial Intelligence. 
          I am currently a PhD student at MICC, University of Florence, Italy, under the supervision of Prof. Andrew D. Bagdanov.
          I have a strong interest in Multimodal Learning, Natural Language Processing, Contrastive Self-Supervised Learning, and Incremental Learning.
        </p>
      </div>
    </div>

    <div class="row" style="margin-top: 50px;">
      <div class="col-md-6">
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
      
      <div class="col-md-6">
        <h2>Experience</h2>
        {% for exp in site.data.experience %}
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
  </div>
</section>

<style>
.about-section {
  background-color: #f8f9fa; /* Light background for contrast */
}

.about-section h1 {
  font-size: 2.5rem;
  font-weight: bold;
}

.about-section p {
  font-size: 1.25rem;
  line-height: 1.6;
}

.education-item, .experience-item {
  border-left: 4px solid #007bff;
  padding-left: 15px;
}

.education-item h3, .experience-item h3 {
  font-size: 1.5rem;
  margin-bottom: 5px;
}

.education-item p, .experience-item p {
  font-size: 1rem;
}

.about-section .row {
  margin-bottom: 30px;
}
</style>
