---
date: 2025-02-04
title: Kårens ordlista
description: "Inom scoutingen används många ord som inte dyker upp så ofta i allmänheten. För att dokumentera dessa ord har vi sammanställt en ordlista med ord som används av scouter."
---

{% comment %}

Edit _data/glossary.yml to add or update glossary terms; this page is generated from that data.

{% endcomment %}

{% for section in site.data.glossary.sections %}
## **{{ section.title }}** {#{{ section.id }}}

{% if forloop.first %}
Här hittar du ord som ofta används inom scouting\\
[Gå ner till åldersgruppsspecifika begrepp istället](#grupper){:.button}
{% else %}
Här hittar du allmänna ord beträffande åldersgrupper.\\
[Gå upp till allmänna begrepp](#general){:.button}

{::options parse_block_html="true" /}
{% endif %}

{% for entry in section.entries %}
{{ entry.term }}{% for alias in entry.aliases %}; {{ alias.name | default: alias }}{% endfor %}
: {{ entry.definition }}
{% if entry.children %}
<div class="sublist">
{% for child in entry.children %}
{{ child.term }}{% for alias in child.aliases %}; {{ alias.name | default: alias }}{% endfor %}
: {{ child.definition }}
{% endfor %}
</div>
{% endif %}
{% endfor %}
{% endfor %}
