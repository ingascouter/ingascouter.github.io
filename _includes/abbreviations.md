{% comment %}

Edit _data/glossary.yml to add or update terms and aliases; abbreviations are generated from that data.

{% endcomment %}

{% assign capitalization_forms = "original|lowercase|uppercase|capitalized" | split: "|" %}
{% assign seen_abbreviations = "|" %}
{% for section in site.data.glossary.sections %}
{% for entry in section.entries %}
{% assign candidates = entry.term | split: "|" %}
{% for alias in entry.aliases %}
{% if alias.abbreviate != false %}
{% assign alias_name = alias.name | default: alias %}
{% assign alias_candidate = alias_name | split: "|" %}
{% assign candidates = candidates | concat: alias_candidate %}
{% endif %}
{% endfor %}
{% for candidate in candidates %}
{% for capitalization_form in capitalization_forms %}
{% case capitalization_form %}
{% when "lowercase" %}
{% assign abbreviation = candidate | downcase %}
{% when "uppercase" %}
{% assign abbreviation = candidate | upcase %}
{% when "capitalized" %}
{% assign abbreviation = candidate | capitalize %}
{% else %}
{% assign abbreviation = candidate %}
{% endcase %}
{% assign marker = "|" | append: abbreviation | append: "|" %}
{% unless seen_abbreviations contains marker %}
{% assign seen_abbreviations = seen_abbreviations | append: abbreviation | append: "|" %}
{% assign normalized_abbreviation = abbreviation | downcase %}
{% assign abbreviation_overrides = site.data.glossary.abbreviation_definitions %}
{% assign abbreviation_definition = abbreviation_overrides[normalized_abbreviation] | default: entry.abbreviation_definition | default: entry.definition %}
*[{{ abbreviation }}]: {{ abbreviation_definition }}

{% endunless %}
{% endfor %}
{% endfor %}
{% for child in entry.children %}
{% assign candidates = child.term | split: "|" %}
{% for alias in child.aliases %}
{% if alias.abbreviate != false %}
{% assign alias_name = alias.name | default: alias %}
{% assign alias_candidate = alias_name | split: "|" %}
{% assign candidates = candidates | concat: alias_candidate %}
{% endif %}
{% endfor %}
{% for candidate in candidates %}
{% for capitalization_form in capitalization_forms %}
{% case capitalization_form %}
{% when "lowercase" %}
{% assign abbreviation = candidate | downcase %}
{% when "uppercase" %}
{% assign abbreviation = candidate | upcase %}
{% when "capitalized" %}
{% assign abbreviation = candidate | capitalize %}
{% else %}
{% assign abbreviation = candidate %}
{% endcase %}
{% assign marker = "|" | append: abbreviation | append: "|" %}
{% unless seen_abbreviations contains marker %}
{% assign seen_abbreviations = seen_abbreviations | append: abbreviation | append: "|" %}
{% assign normalized_abbreviation = abbreviation | downcase %}
{% assign abbreviation_overrides = site.data.glossary.abbreviation_definitions %}
{% assign abbreviation_definition = abbreviation_overrides[normalized_abbreviation] | default: child.abbreviation_definition | default: child.definition %}
*[{{ abbreviation }}]: {{ abbreviation_definition }}

{% endunless %}
{% endfor %}
{% endfor %}
{% endfor %}
{% endfor %}
{% endfor %}
