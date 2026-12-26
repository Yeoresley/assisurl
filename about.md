---
layout: portal
title: Quiénes somos
permalink: /about/
---

# Quiénes somos

{{ site.data.assi.presentacion }}

## Misión

{{ site.data.assi.mision }}

## Visión

{{ site.data.assi.vision }}

## Valores corporativos

{% for valor in site.data.assi.valores %}
- **{{ valor }}** — {{ site.data.assi.descripcion_valores[valor] }}
{% endfor %}
