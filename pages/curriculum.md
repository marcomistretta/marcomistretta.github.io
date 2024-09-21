---
layout: default
title: CV
weight: 4
permalink: /cv/
---

<section class="cv-section" style="padding: 50px 0; text-align: center;">
  <div class="container">
    <h1 class="display-4">Curriculum Vitae</h1>
    <p class="lead">Download my full academic CV by clicking the button below.</p>
    
    <div class="cv-buttons" style="margin-top: 30px;">
      <a href="../media/Marco_Mistretta_Academic_CV.pdf" 
         class="btn btn-primary btn-lg active" 
         role="button" 
         aria-pressed="true" 
         style="padding: 10px 20px; font-size: 18px; margin: 10px;">
         Academic CV
      </a>
      <!-- Uncomment the following lines to enable short and long CV download buttons -->
      <!--
      <a href="../media/CV_Marco_Mistretta_1col_1pag.pdf" 
         class="btn btn-outline-primary btn-lg active" 
         role="button" 
         aria-pressed="true" 
         style="padding: 10px 20px; font-size: 18px; margin: 10px;">
         CV Short
      </a>
      
      <a href="../media/CV_Marco_Mistretta_1col.pdf" 
         class="btn btn-outline-primary btn-lg active" 
         role="button" 
         aria-pressed="true" 
         style="padding: 10px 20px; font-size: 18px; margin: 10px;">
         CV Long
      </a>
      -->
    </div>
  </div>
</section>

<style>
:root {
  --text-color-light: #212529;  /* Text color for light theme */
  --text-color-dark: #f8f9fa;   /* Text color for dark theme */
  --bg-color-light: #f8f9fa;    /* Light background color */
  --bg-color-dark: #212529;     /* Dark background color */
  --primary-color-light: #007bff; /* Primary button color in light theme */
  --primary-color-dark: #0056b3;  /* Primary button color in dark theme */
  --btn-text-light: #fff;        /* Button text color in light theme */
  --btn-text-dark: #fff;         /* Button text color in dark theme */
}

html[data-theme='light'] {
  --text-color: var(--text-color-light);
  --bg-color: var(--bg-color-light);
  --primary-color: var(--primary-color-light);
  --btn-text-color: var(--btn-text-light);
}

html[data-theme='dark'] {
  --text-color: var(--text-color-dark);
  --bg-color: var(--bg-color-dark);
  --primary-color: var(--primary-color-dark);
  --btn-text-color: var(--btn-text-dark);
}

.cv-section {
  background-color: var(--bg-color);  /* Adaptive background color */
  color: var(--text-color);           /* Adaptive text color */
}

.cv-buttons a {
  text-transform: uppercase;
  font-weight: bold;
  background-color: var(--primary-color); /* Adaptive button background color */
  color: var(--btn-text-color);           /* Adaptive button text color */
}

.cv-buttons a:hover {
  background-color: var(--primary-color-dark); /* Slightly darker for hover state */
  color: var(--btn-text-color);
  border-color: var(--primary-color-dark);
}
</style>
