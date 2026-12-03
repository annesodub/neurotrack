---
title: "CRPN DataClub"
description: "CRPN DataClub — a scientific seminar on data analysis, from method and tool development to their uses."
permalink: /lab/eeg/crpn-dataclub/
---

Animation scientifique sur l’analyse des données : du développement de méthodes/outils aux utilisations.

<div class="seminar-list" markdown="0">
{% assign sessions = site.data.crpn_dataclub | sort: "date" | reverse %}
{% for s in sessions %}
{% include seminar-card.html seminar=s %}
{% endfor %}
</div>
