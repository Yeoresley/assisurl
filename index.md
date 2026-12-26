---
layout: assi
title: ASSI SURL
permalink: /
---

# {{ site.data.assi.descriptor }}

{{ site.data.assi.presentacion }}

[Conoce nuestra misión, visión y valores]({{ '/about/' | relative_url }})

## Servicios

{% for servicio in site.data.assi.servicios %}
- {{ servicio }}
{% endfor %}
