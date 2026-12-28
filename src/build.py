from dataclasses import dataclass
from hashlib import sha256
from html import escape
from pathlib import Path
from urllib.parse import urljoin
import json
import os
import re
import posixpath
import shutil

from icons import icon, instrument
from models import MODELS, localized


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs"
SITE_URL = os.getenv("SITE_URL", "https://sampaio-tech.github.io/calc-legal-docs/").rstrip("/") + "/"
BRAND = "RPN Kit"
CONTACT = "anasampaiodev@gmail.com"
PLAY_URL = "https://play.google.com/store/apps/details?id=com.sampaiotech.rpnkit"
APP_STORE_URL = os.getenv("RPN_KIT_APP_STORE_URL", "")
LANGUAGES = ("pt-BR", "en")
MODEL_SLUGS = {
    "hp12c": "hp-12c", "hp12c-platinum": "hp-12c-platinum", "hp15c": "hp-15c",
    "ba-ii-plus": "ba-ii-plus", "scientific-991": "scientific-991",
}
STRINGS = {
    "pt-BR": {
        "calculators": "Calculadoras", "guides": "Guias", "download": "Baixar o app",
        "contact": "Contato", "privacy": "Política de Privacidade", "terms": "Termos de Uso",
        "home": "Início", "skip": "Ir para o conteúdo", "other_language": "EN",
        "independent": "RPN Kit é um aplicativo independente. Não é afiliado, patrocinado, aprovado ou endossado pela HP, Texas Instruments, Casio ou qualquer outro fabricante ou aplicativo de terceiros. As marcas e nomes de modelos pertencem aos respectivos titulares e são usados apenas para identificar os tipos de calculadora.",
        "footer_description": "Calculadoras financeiras e científicas para estudar, praticar e calcular.",
        "all_calculators": "Todas as calculadoras", "all_guides": "Todos os guias",
        "test": "Testar no navegador", "learn": "Continue aprendendo",
        "online_preview": "Prévia interativa", "preview_notice": "Experimente o motor de cálculo no navegador. Esta prévia não inclui todas as telas, preferências ou funções de cada aparelho físico. Consulte os guias e verifique resultados importantes de forma independente.",
        "no_js": "Para usar a calculadora interativa, habilite JavaScript. Os guias e os exemplos continuam disponíveis nesta página.",
        "model_functions": "O que você pode calcular com o app", "example": "Experimente este cálculo",
        "result": "Resultado esperado", "other_models": "Explore outros modelos", "store_notice": "A disponibilidade depende da publicação e da região da loja.",
        "release_state": "A versão para iOS está sendo preparada. O link oficial da App Store será adicionado quando estiver disponível.",
        "education": "Conteúdo educativo, não constitui aconselhamento financeiro, fiscal ou profissional.",
    },
    "en": {
        "calculators": "Calculators", "guides": "Guides", "download": "Get the app",
        "contact": "Contact", "privacy": "Privacy Policy", "terms": "Terms of Use",
        "home": "Home", "skip": "Skip to content", "other_language": "PT",
        "independent": "RPN Kit is an independent application. It is not affiliated with, sponsored, approved or endorsed by HP, Texas Instruments, Casio, or any other manufacturer or third-party app. Trademarks and model names belong to their respective owners and are used only to identify calculator types.",
        "footer_description": "Financial and scientific calculators for learning, practicing and calculating.",
        "all_calculators": "All calculators", "all_guides": "All guides",
        "test": "Try in your browser", "learn": "Keep learning",
        "online_preview": "Interactive preview", "preview_notice": "Try the calculation engine in your browser. This preview does not include every screen, preference or physical calculator function. Read the guides and verify important results independently.",
        "no_js": "Enable JavaScript to operate the interactive calculator. Guides and examples remain available on this page.",
        "model_functions": "What you can calculate with the app", "example": "Try this calculation",
        "result": "Expected result", "other_models": "Explore other models", "store_notice": "Availability depends on the store release and country.",
        "release_state": "The iOS version is being prepared. The official App Store link will be added when it is available.",
        "education": "Educational content, not financial, tax or professional advice.",
    },
}


@dataclass(frozen=True)
class Page:
    route: str
    alternate: str
    language: str
    title: str
    description: str
    heading: str
    main: str
    kind: str = "page"
    calculator: bool = False


def loc(language: str, portuguese: str, english: str) -> str:
    return portuguese if language == "pt-BR" else english


def other(language: str) -> str:
    return "en" if language == "pt-BR" else "pt-BR"


def prefix(language: str) -> str:
    return "" if language == "pt-BR" else "en/"


def calculator_index(language: str) -> str:
    return prefix(language) + loc(language, "calculadoras/", "calculators/")


def model_route(language: str, model_key: str) -> str:
    return calculator_index(language) + MODEL_SLUGS[model_key] + "/"


def guide_index(language: str) -> str:
    return prefix(language) + loc(language, "guias/", "guides/")


def download_route(language: str) -> str:
    return prefix(language) + loc(language, "baixar/", "download/")


def legal_route(language: str, slug: str) -> str:
    return prefix(language) + slug + "/"


def content_route(language: str, kind: str, slug: str) -> str:
    if kind == "legal":
        return legal_route(language, slug)
    return guide_index(language) + slug + "/"


def relative_route(current: str, target: str) -> str:
    relative = posixpath.relpath(target or ".", current or ".")
    if target.endswith("/") or not target:
        return "./" if relative == "." else relative + "/"
    return relative


def versioned(route: str) -> str:
    if not route.startswith("assets/"):
        return route
    fingerprint = sha256((ROOT / route).read_bytes()).hexdigest()[:20]
    return f"{route}?v={fingerprint}"


def href(current: str, target: str) -> str:
    return escape(relative_route(current, versioned(target)), quote=True)


def url(route: str) -> str:
    return urljoin(SITE_URL, versioned(route))


def cover(route: str, name: str, alt: str, width: int, height: int, eager: bool = False) -> str:
    loading = 'fetchpriority="high" decoding="sync"' if eager else 'loading="lazy" decoding="async"'
    return f'<img src="{href(route, "assets/images/" + name)}" alt="{escape(alt, quote=True)}" width="{width}" height="{height}" {loading}>'


def button(route: str, target: str, label: str, style: str = "primary") -> str:
    symbol = "download" if target in {download_route(language) for language in LANGUAGES} else "forward"
    return f'<a class="button {style}" href="{href(route, target)}">{escape(label)}{icon(symbol)}</a>'


def brand(route: str, language: str) -> str:
    return f'<a class="brand" href="{href(route, prefix(language))}" aria-label="RPN Kit – {STRINGS[language]["home"]}">{cover(route, "platinum-icon.webp", "", 35, 35, True)}<span>RPN Kit</span></a>'


def header(page: Page) -> str:
    text = STRINGS[page.language]
    language = page.language
    links = (
        (calculator_index(language), text["calculators"]),
        (guide_index(language), text["guides"]),
        (legal_route(language, "privacy-policy"), loc(language, "Privacidade", "Privacy")),
    )
    navigation = "".join(
        f'<a href="{href(page.route, target)}" {current_section(page.route, target)}>{label}</a>'
        for target, label in links
    )
    label = loc(language, "Navegação principal", "Main navigation")
    return f"""
<a class="skip-link" href="#main">{text["skip"]}</a>
<header class="topbar"><div class="wrap nav">
{brand(page.route, language)}
<nav class="nav-links" aria-label="{label}">{navigation}</nav>
<div class="nav-utility">
<a class="nav-language" hreflang="{other(language)}" lang="{other(language)}" href="{href(page.route, page.alternate)}" aria-label="{loc(language, "English", "Português do Brasil")}">{icon("language")} {text["other_language"]}</a>
{button(page.route, download_route(language), text["download"], "light small")}
<details class="compact-nav"><summary aria-label="{label}">{icon("menu")}{icon("close")}</summary>
<nav aria-label="{label}">{navigation}</nav></details>
</div></div></header>"""


def current_section(route: str, target: str) -> str:
    if route == target:
        return 'aria-current="page"'
    return 'aria-current="location"' if route.startswith(target) else ""


def footer(page: Page) -> str:
    text = STRINGS[page.language]
    model_links = "".join(f'<a href="{href(page.route, model_route(page.language, model.key))}">{escape(model.name)}</a>' for model in MODELS)
    return f"""
<footer class="footer"><div class="wrap">
<div class="footer-grid">
<div>{brand(page.route, page.language)}<p>{text["footer_description"]}</p>
<p>{text["education"]}</p><p>{text["independent"]}</p></div>
<div><h3>{text["calculators"]}</h3>{model_links}</div>
<div><h3>{loc(page.language, "RPN Kit", "RPN Kit")}</h3>
<a href="{href(page.route, guide_index(page.language))}">{text["guides"]}</a>
<a href="{href(page.route, download_route(page.language))}">{text["download"]}</a>
<a href="{href(page.route, legal_route(page.language, "privacy-policy"))}">{text["privacy"]}</a>
<a href="{href(page.route, legal_route(page.language, "terms-of-use"))}">{text["terms"]}</a>
<a href="mailto:{CONTACT}">{text["contact"]}</a></div>
</div><div class="footer-bottom"><span>© 2026 RPN Kit</span><span>{loc(page.language, "Aplicativo e site independentes.", "Independent application and website.")}</span></div></div></footer>"""


def structured_data(page: Page) -> dict:
    data = {"@context": "https://schema.org", "@type": "WebPage", "name": page.title,
            "description": page.description, "url": url(page.route), "inLanguage": page.language,
            "isPartOf": {"@type": "WebSite", "name": BRAND, "url": SITE_URL}}
    if page.kind == "article":
        trail = [(SITE_URL, STRINGS[page.language]["home"]),
                 (url(guide_index(page.language)), STRINGS[page.language]["guides"]),
                 (url(page.route), page.heading)]
        data["isPartOf"]["@id"] = SITE_URL
        data["mainEntityOfPage"] = {
            "@type": "WebPage", "@id": url(page.route),
            "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": index, "name": name, "item": target}
                for index, (target, name) in enumerate(trail, 1)
            ]}
        }
        data.update({"@type": "Article", "headline": page.heading,
                     "author": {"@type": "Organization", "name": BRAND},
                     "publisher": {"@type": "Organization", "name": BRAND,
                                   "logo": {"@type": "ImageObject", "url": url("assets/images/platinum-icon.webp")}}})
    if page.kind == "calculator":
        data.update({"@type": "WebApplication", "name": page.heading,
                     "applicationCategory": "EducationalApplication",
                     "operatingSystem": "Any", "browserRequirements": "JavaScript",
                     "offers": {"@type": "Offer", "price": 0, "priceCurrency": "USD"}})
    return data


def render(page: Page) -> str:
    target = url(page.route)
    language_pt = target if page.language == "pt-BR" else url(page.alternate)
    language_en = target if page.language == "en" else url(page.alternate)
    scripts = ""
    if page.calculator:
        scripts = "".join(f'<script src="{href(page.route, "assets/calculator/" + filename)}" defer></script>\n'
                          for filename in ("engines.js", "hp15c.js", "preview.js"))
    title = escape(page.title)
    description = escape(page.description, quote=True)
    schema = json.dumps(structured_data(page), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f"""<!doctype html>
<html lang="{page.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index, follow, max-image-preview:large">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="canonical" href="{escape(target, quote=True)}">
<link rel="alternate" hreflang="pt-BR" href="{language_pt}">
<link rel="alternate" hreflang="en" href="{language_en}">
<link rel="alternate" hreflang="x-default" href="{language_pt}">
<link rel="icon" type="image/png" href="{href(page.route, "assets/images/favicon.png")}">
<meta property="og:type" content="{"article" if page.kind == "article" else "website"}">
<meta property="og:site_name" content="RPN Kit">
<meta property="og:title" content="{escape(page.title, quote=True)}">
<meta property="og:description" content="{description}">
<meta property="og:url" content="{target}">
<meta property="og:image" content="{url("assets/images/platinum-icon.webp")}">
<meta property="og:locale" content="{loc(page.language,"pt_BR","en_US")}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="{href(page.route, "assets/site.css")}">
<script type="application/ld+json">{schema}</script>
{scripts}</head>
<body>{header(page)}<main id="main">{page.main}</main>{footer(page)}</body>
</html>
"""


def model_cards(route: str, language: str, excluded: str | None = None) -> str:
    heading_tag = "h2" if route == calculator_index(language) else "h3"
    cards = []
    for model in MODELS:
        if model.key == excluded:
            continue
        cards.append(f"""<a class="model-card" style="--model-accent:{model.accent}" href="{href(route, model_route(language, model.key))}">
{instrument(model.key)}
<{heading_tag} class="model-name">{escape(model.name)}</{heading_tag}><div class="model-tag">{escape(localized(model.label, language))}</div>
<p>{escape(localized(model.description, language))}</p><span class="card-link">{STRINGS[language]["test"]}{icon("forward")}</span>
</a>""")
    return "<div class=\"model-grid\">" + "".join(cards) + "</div>"


def guide_symbol(article: dict) -> str:
    if "symbol" in article:
        return icon(article["symbol"])
    slug = article["slug"] if article["lang"] == "en" else article["alternateSlug"]
    return icon({
        "rpn-calculator-basics": "stack",
        "compound-interest-calculator": "growth",
        "price-sac-loan-amortization": "loan",
        "npv-irr-investment-calculator": "cash",
        "scientific-calculator-guide": "science",
    }[slug])


def article_cards(route: str, language: str, content: list[dict], limit: int | None = None) -> str:
    heading_tag = "h3"
    articles = [article for article in content if article["kind"] == "article" and article["lang"] == language]
    if limit is not None:
        articles = articles[:limit]
    cards = "".join(f"""<a class="article-card" href="{href(route, content_route(language, article["kind"], article["slug"]))}">
{guide_symbol(article)}<div><{heading_tag} class="guide-title">{escape(article["heading"])}</{heading_tag}>
<p>{escape(article["description"])}</p></div>{icon("forward")}</a>""" for article in articles)
    return f'<div class="article-grid">{cards}</div>'


def download_banner(route: str, language: str) -> str:
    return f"""<section class="section"><div class="wrap"><div class="download-banner"><div>
<h2>{loc(language, "Leve suas calculadoras com você.", "Take your calculators with you.")}</h2>
<p>{loc(language, "No RPN Kit, os modelos têm sessões separadas e você pode alternar entre eles sem misturar os cálculos.", "In RPN Kit, models have separate sessions so you can switch between them without mixing your calculations.")}</p></div>
{button(route, download_route(language), STRINGS[language]["download"])}</div></div></section>"""


def breadcrumb(route: str, language: str, label: str, parent: tuple[str, str] | None = None) -> str:
    parts = [f'<a href="{href(route, prefix(language))}">{STRINGS[language]["home"]}</a>']
    if parent:
        parts.append(f'<a href="{href(route, parent[0])}">{escape(parent[1])}</a>')
    parts.append(f'<span aria-current="page">{escape(label)}</span>')
    return f'<nav class="breadcrumb" aria-label="{loc(language,"Localização","Breadcrumb")}">' + icon("next").join(parts) + "</nav>"


def homepage(language: str, content: list[dict]) -> Page:
    route = prefix(language)
    heading = loc(language, "Cinco calculadoras. Um só app.", "Five calculators. One app.")
    description = loc(language, "Experimente calculadoras financeiras e científicas online. Aprenda RPN, juros compostos, VPL, TIR, amortização e matemática com o RPN Kit.",
                      "Try financial and scientific calculators online. Learn RPN, compound interest, NPV, IRR, amortization and mathematics with RPN Kit.")
    models = {model.key: model for model in MODELS}
    lineup = ("hp15c", "hp12c", "hp12c-platinum", "scientific-991", "ba-ii-plus")
    artwork = "".join(cover(route, models[key].image, models[key].name, 480, 1044, True) for key in lineup)
    body = f"""<section class="hero"><div class="wrap hero-grid">
<div class="hero-copy">
<h1>{loc(language,"Cinco calculadoras.<br> Um só app.","Five calculators.<br> One app.")}</h1>
<p>{loc(language,"Calcule juros, compare parcelas ou resolva equações. Experimente os cinco modelos direto no navegador, sem cadastro.","Calculate interest, compare loan payments or solve equations. Try all five models in your browser without signing up.")}</p>
<div class="action-row">{button(route,calculator_index(language),STRINGS[language]["test"],"light")}
<a class="text-link" href="{href(route,guide_index(language))}">{icon("guide")}{loc(language,"Explorar guias","Explore guides")}</a></div>
</div><div class="hero-art">
{artwork}
</div></div></section>
<section class="section"><div class="wrap"><div class="section-head"><div class="section-intro">
<h2>{loc(language,"Escolha sua calculadora","Choose your calculator")}</h2>
</div>
<a class="text-link" href="{href(route, calculator_index(language))}">{STRINGS[language]["all_calculators"]}{icon("forward")}</a></div>
{model_cards(route,language)}</div></section>
<section class="section alt"><div class="wrap"><div class="section-head"><div class="section-intro">
<h2>{loc(language,"Aprenda na prática","Learn by doing")}</h2>
<p>{loc(language,"Guias passo a passo com exemplos numéricos e explicações originais.","Step-by-step guides with numeric examples and original explanations.")}</p></div>
<a class="text-link" href="{href(route,guide_index(language))}">{STRINGS[language]["all_guides"]}{icon("forward")}</a></div>
{article_cards(route,language,content,3)}</div></section>
{download_banner(route,language)}
"""
    return Page(route,prefix(other(language)),language,loc(language,"RPN Kit | Calculadoras financeiras e científicas online","RPN Kit | Financial and scientific calculators online"),description,heading,body)


def calculator_list(language: str) -> Page:
    route=calculator_index(language)
    heading=loc(language,"Calculadoras online","Online calculators")
    description=loc(language,"Teste os cinco modelos de calculadora do RPN Kit: HP 12C, HP 12C Platinum, HP 15C, BA II Plus e Scientific 991.","Try the five RPN Kit calculator models: HP 12C, HP 12C Platinum, HP 15C, BA II Plus and Scientific 991.")
    body=f"""<div class="wrap list-page">{breadcrumb(route,language,heading)}
<section class="inner-hero"><h1>{heading}</h1><p>{description}</p></section>{model_cards(route,language)}
<p class="notice">{STRINGS[language]["independent"]}</p></div>{download_banner(route,language)}"""
    return Page(route,calculator_index(other(language)),language,heading+" | RPN Kit",description,heading,body)


GUIDE_DISPLAYS = {
    "subtotal": ("hp12c", "12.00", ("Após a subtração", "After subtraction")),
    "product": ("hp12c", "48.00", ("Resultado final", "Final result")),
    "quotient": ("hp12c", "4.00", ("Divisão", "Quotient")),
    "discount": ("hp12c", "210.00", ("Preço final (R$)", "Final price")),
    "compound": ("hp12c", "1731.33", ("Saldo final (R$)", "Ending balance")),
    "payment": ("hp12c", "-660.10", ("Prestação Price (R$)", "Monthly payment")),
    "npv": ("hp12c", "471.07", ("VPL (R$)", "Net present value")),
    "irr": ("hp12c", "15.28", ("TIR anual (%)", "Annual IRR (%)")),
    "sine": ("scientific-991", "9.5", ("Soma", "Sum"), "DEG", "sin(30)+sqrt(81)"),
    "fraction": ("scientific-991", "0.625", ("Soma em decimal", "Decimal sum"), "DEG", "3/8 + 1/4"),
}


def example_display(language: str, model_key: str, result: str, caption: tuple[str, str],
                    indicator: str = "", expression: str = "") -> str:
    model = next(item for item in MODELS if item.key == model_key)
    mode = f'<span class="calculator-indicators">{escape(indicator)}</span>' if indicator else ""
    formula = f'<span class="display-expression">{escape(expression)}</span>' if expression else ""
    return f"""<figure class="example-display" data-display="{model.key}">
<figcaption><b>{escape(model.name)}</b><span>{escape(localized(caption,language))}</span></figcaption>
<div class="display-frame"><div class="calculator-surround"><div class="calculator-screen" dir="ltr">
{mode}{formula}<output class="display-result">{escape(result)}</output>
</div></div></div></figure>"""


def model_example(model, language: str) -> str:
    expression = model.sequence if model.key == "scientific-991" else ""
    indicator = {"scientific-991": "DEG", "hp12c-platinum": "ALG"}.get(model.key, "")
    return example_display(language, model.key, model.result,
                           (STRINGS["pt-BR"]["result"], STRINGS["en"]["result"]), indicator, expression)


def key_sequence(sequence: str) -> str:
    keys = sequence.split()
    if not all(re.fullmatch(r"(?:[0-9]+(?:[.,][0-9]+)?|n|N|I/Y|i|PV|FV|PMT|CHS|ENTER|EEX|f|g|√x|Δ%|CPT|[+]/−|Σ[+]|a/b|S⇔D|sin|DRG|π|[)]|[+×÷%=−])", key) for key in keys):
        return f"<code>{escape(sequence)}</code>"
    return " ".join(f'<kbd class="key-{key}">{key}</kbd>' if key in ("f", "g") else f"<kbd>{key}</kbd>" for key in keys)


def calculator_page(language: str, model, content: list[dict]) -> Page:
    route=model_route(language,model.key)
    heading=loc(language,model.name+" online",model.name+" online")
    description=loc(language,f"Teste {model.name} no navegador. {localized(model.description,language)}",f"Try {model.name} in your browser. {localized(model.description,language)}")
    brief=STRINGS[language]
    bullets="".join(f"<li>{escape(item)}</li>" for item in localized(model.capabilities, language))
    body=f"""<div class="wrap">{breadcrumb(route,language,model.name,(calculator_index(language),brief["calculators"]))}
<div class="model-layout"><div class="inner-hero model-intro"><div class="model-identifier">{instrument(model.key)}<span class="pill">{escape(localized(model.label,language))}</span></div>
<h1>{heading}</h1><p>{escape(localized(model.description,language))}</p></div>
<div class="model-info">

<div class="example"><h2>{icon("calculator")}{brief["example"]}</h2><p>{escape(localized(model.demonstration,language))}</p>
<div class="sequence">{key_sequence(model.sequence)}</div>{model_example(model,language)}</div>
<h2>{brief["model_functions"]}</h2><ul class="feature-list">{bullets}</ul>
<h2>{loc(language,"Use com confiança","Use responsibly")}</h2>
<p>{brief["education"]}</p>
{button(route,download_route(language),brief["download"])}
</div><aside class="calculator-container"><div class="calculator-shell" style="--model-accent:{model.accent}">
<div class="calculator-shell-head"><strong>{escape(model.name)}</strong><span>{brief["online_preview"]}</span></div>
<div data-calculator-model="{model.key}" class="calculator-mount">
<div class="calculator-fallback">{brief["no_js"]}</div>
</div><noscript><p class="no-js-note">{brief["no_js"]}</p></noscript>
</div><p class="calculator-disclaimer">{brief["preview_notice"]}</p></aside></div></div>
<section class="section alt"><div class="wrap"><h2>{brief["other_models"]}</h2>{model_cards(route,language,model.key)}</div></section>
<section class="section"><div class="wrap"><h2>{brief["learn"]}</h2>{model_guides(route,language,model.key,content)}</div></section>"""
    return Page(route,model_route(other(language),model.key),language,heading+loc(language,": calculadora "+localized(model.label,language).lower(),": "+localized(model.label,language)+" calculator")+" | RPN Kit",description,heading,body,"calculator",True)


def model_guides(route: str, language: str, model: str, content: list[dict]) -> str:
    relevant = [item for item in content if model in item.get("models", [item.get("model")])]
    return article_cards(route, language, relevant) + f'<a class="text-link" href="{href(route,guide_index(language))}">{STRINGS[language]["all_guides"]}{icon("forward")}</a>'


def guide_sections(route: str, language: str, content: list[dict]) -> str:
    groups = [
        ("overview", ("Fundamentos", "Core concepts"), {None}),
        ("hp12c", ("Finanças na HP 12C e Platinum", "Finance on the HP 12C and Platinum"), {"hp12c","hp12c-platinum"}),
        ("business", ("BA II Plus", "BA II Plus"), {"ba-ii-plus"}),
        ("science", ("HP 15C e Scientific 991", "HP 15C and Scientific 991"), {"hp15c","scientific-991"}),
    ]
    links = []
    sections = []
    for anchor, titles, models in groups:
        title = localized(titles, language)
        links.append(f'<a href="#{anchor}">{title}</a>')
        articles = [entry for entry in content if entry.get("model") in models]
        sections.append(f'<section class="topic" id="{anchor}"><h2>{title}</h2>{article_cards(route,language,articles)}</section>')
    return f'<nav class="topics" aria-label="{loc(language,"Assuntos","Topics")}">{"".join(links)}</nav>{"".join(sections)}'


def guide_list(language: str, content: list[dict]) -> Page:
    route=guide_index(language)
    heading=loc(language,"Guias de calculadoras","Calculator guides")
    description=loc(language,"Aprenda a usar calculadoras financeiras e científicas: RPN, juros, amortização, VPL, TIR e funções matemáticas.","Learn to use financial and scientific calculators: RPN, interest, amortization, NPV, IRR and mathematical functions.")
    body=f"""<div class="wrap list-page">{breadcrumb(route,language,heading)}<div class="inner-hero"><div class="eyebrow">RPN Kit · {STRINGS[language]["guides"]}</div><h1>{heading}</h1><p>{description}</p></div>
{guide_sections(route,language,content)}<p class="notice">{STRINGS[language]["education"]}</p></div>"""
    return Page(route,guide_index(other(language)),language,heading+" | RPN Kit",description,heading,body)


def download_page(language: str) -> Page:
    route=download_route(language)
    heading=loc(language,"Baixe o RPN Kit","Get RPN Kit")
    description=loc(language,"Encontre o RPN Kit para Android e iOS e leve suas calculadoras financeiras e científicas no celular.","Find RPN Kit for Android and iOS and carry financial and scientific calculators on your phone.")
    text=STRINGS[language]
    app_link=(f'<a class="button primary" href="{escape(APP_STORE_URL,quote=True)}" rel="noopener noreferrer">App Store{icon("external")}</a>'
              if APP_STORE_URL else f'<span class="pill">{loc(language,"Em preparação","Coming soon")}</span><p>{text["release_state"]}</p>')
    body=f"""<div class="wrap list-page">{breadcrumb(route,language,heading)}<div class="inner-hero download-head">{cover(route,"platinum-icon.webp","RPN Kit",88,88,True)}<div><h1>{heading}</h1><p>{description}</p></div></div>
<div class="store-list"><section class="store-card">{icon("phone")}<h2>Android</h2><p>{loc(language,"Abra a página de detalhes da Google Play para consultar a disponibilidade do RPN Kit.","Open the Google Play details page to check RPN Kit availability.")}</p>
<a class="button primary" href="{PLAY_URL}" rel="noopener noreferrer">Google Play{icon("external")}</a></section>
<section class="store-card">{icon("devices")}<h2>iPhone / iPad</h2>{app_link}</section></div><p class="notice">{text["store_notice"]} {text["independent"]}</p>
<div class="action-row">{button(route,calculator_index(language),text["test"],"secondary")}</div></div>"""
    return Page(route,download_route(other(language)),language,heading+" | RPN Kit",description,heading,body)


def platinum_controls(language: str, route: str) -> str:
    description = loc(language, "Teclas da Platinum com RPN sobre CHS e ALG sobre EEX",
                      "Platinum keys with RPN above CHS and ALG above EEX")
    picture = cover(route, "platinum.webp", description, 480, 1044, True)
    switches = []
    for legend, key, label in (("ALG", "EEX", ("Ativar ALG", "Select ALG")), ("RPN", "CHS", ("Voltar a RPN", "Return to RPN"))):
        switches.append(f'<div><b>{localized(label,language)}</b><span class="mode-keys"><kbd class="key-f">f</kbd><span><small>{legend}</small><kbd>{key}</kbd></span></span></div>')
    return f'<div class="key-detail">{picture}</div><div class="mode-switches">{"".join(switches)}</div>'


def model_comparison(language: str, route: str, rows: list) -> str:
    portraits = []
    for model in MODELS:
        if model.key not in ("hp12c","hp12c-platinum"):
            continue
        source = cover(route, model.image, "", 480, 1044, True)
        target = href(route, model_route(language, model.key))
        label = "HP 12C Gold" if model.key == "hp12c" else model.name
        portraits.append(f'<a class="practice" data-model="{model.key}" href="{target}">{source}<span>{label}{icon("forward")}</span></a>')
    headings = [loc(language,"Recurso","Feature"), "Gold", "Platinum"]
    header = "".join(f'<th scope="col">{heading}</th>' for heading in headings)
    values = "".join(f'<tr><th scope="row">{escape(label)}</th><td>{escape(gold)}</td><td>{escape(platinum)}</td></tr>' for label,gold,platinum in rows)
    return f'<div class="portraits">{"".join(portraits)}</div><table><thead><tr>{header}</tr></thead><tbody>{values}</tbody></table>'


def manual_links(language: str, comparison: bool) -> str:
    manual = loc(language, "bpia5314.pdf#page=17", "bpia5184.pdf#page=20")
    base = "https://h10032.www1.hp.com/ctg/Manual/"
    links = [f'<a href="{base}{manual}">HP 12C Platinum</a>']
    if comparison:
        links.insert(0, f'<a href="{base}c00363319.pdf">HP 12C ({loc(language,"em inglês","English")})</a>')
    label = loc(language, "Manuais da HP", "HP manuals")
    return f'<p>{label} · {" · ".join(links)}</p>'


def worked_guides(articles: list[dict]) -> list[dict]:
    guides = json.loads((ROOT / "content/guides.json").read_text(encoding="utf-8"))
    documents = []
    for language in LANGUAGES:
        lookup = {entry["slug"] if language == "en" else entry["alternateSlug"]: entry
                  for entry in articles if entry["kind"] == "article" and entry["lang"] == language}
        lookup.update({guide["en"]["slug"]: guide[language] for guide in guides})
        for guide in guides:
            copy = guide[language]
            route = guide_index(language) + copy["slug"] + "/"
            model = next(item for item in MODELS if item.key == guide["model"])
            target = href(route, model_route(language, model.key))
            start = loc(language, "Abra a prévia web da", "Open the web preview for the")
            instruction = loc(language, "Comece cada sequência com a prévia reiniciada. Digite os números um algarismo por vez.",
                              "Start each sequence with a reset preview. Enter numbers one digit at a time.")
            body = []
            for index, section in enumerate(copy["sections"]):
                body.append(f'<h2>{escape(section["heading"])}</h2><p>{escape(section["text"])}</p>')
                layout = guide.get("layout")
                if index == 0:
                    if layout == "modes":
                        body.append(platinum_controls(language, route))
                    if layout == "comparison":
                        body.append(model_comparison(language, route, copy["rows"]))
                        body.append(f'<p>{instruction}</p>')
                    else:
                        body.append(f'<p>{start} <a class="practice" data-model="{model.key}" href="{target}">{escape(model.name)}</a>. {instruction}</p>')
                examples = [item for item in guide["examples"] if item.get("section", 0) == index]
                if layout and len(examples) > 1:
                    body.append('<div class="paired">')
                for example in examples:
                    display = example_display(language, example.get("model", model.key), example["result"],
                                              tuple(example["caption"]), example.get("indicator", ""), example.get("expression", ""))
                    body.append(f'<div class="worked"><div class="sequence">{key_sequence(example["keys"])}</div>{display}</div>')
                if layout and len(examples) > 1:
                    body.append("</div>")
            if guide.get("layout"):
                body.append(manual_links(language, guide["layout"] == "comparison"))
            body.append(f'<h2>{loc(language,"Guias relacionados","Related guides")}</h2><ul>')
            for slug in guide["related"]:
                related = lookup[slug]
                link = href(route, guide_index(language) + related["slug"] + "/")
                body.append(f'<li><a href="{link}">{escape(related["heading"])}</a></li>')
            body.append("</ul>")
            if model.key not in ("hp15c", "scientific-991"):
                body.append(f'<p class="notice">{STRINGS[language]["education"]}</p>')
            documents.append({**copy, "html": "".join(body), "lang": language, "kind": "article",
                              "alternateSlug": guide[other(language)]["slug"], "model": model.key, "models": guide.get("models", [model.key]), "symbol": guide["symbol"]})
    return documents


def reading_layout(document: dict) -> str:
    sections = re.findall(r"<h2>(.*?)</h2>", document["html"])
    contents = "".join(f'<a href="#section-{number}">{title}</a>' for number, title in enumerate(sections, 1))
    label = loc(document["lang"], "Nesta página", "On this page")
    headings = iter(range(1, len(sections) + 1))
    body = re.sub(r"<h2>", lambda match: f'<h2 id="section-{next(headings)}">', document["html"])
    if document["kind"] == "article":
        body = re.sub(r"\{\{display:(\w+)\}\}", lambda match: example_display(
            document["lang"], *GUIDE_DISPLAYS[match[1]]), body)
        body = re.sub(r"<code>([^<]+)</code>", lambda match: key_sequence(match[1]), body)
    body = body.replace("<table>", f'<div class="table-scroll" tabindex="0" role="region" aria-label="{loc(document["lang"], "Tabela", "Table")}"><table>').replace("</table>", "</table></div>")
    return f"""
<div class="reading-layout">
<nav class="contents" aria-label="{label}"><strong>{icon("index")}{label}</strong>{contents}</nav>
<details class="compact-contents"><summary>{icon("index")}{label}{icon("next")}</summary>
<nav aria-label="{label}">{contents}</nav></details>
<div class="prose">{body}</div></div>"""


def authored_page(document: dict) -> Page:
    language=document["lang"]
    kind=document["kind"]
    heading=document["heading"]
    route=content_route(language,kind,document["slug"])
    alternate=content_route(other(language),kind,document["alternateSlug"])
    parent=(guide_index(language),STRINGS[language]["guides"]) if kind=="article" else None
    label=loc(language,"Guia prático","Practical guide") if kind=="article" else loc(language,"Informação legal","Legal information")
    body=f"""<div class="wrap">{breadcrumb(route,language,heading,parent)}
<article class="article"><div class="eyebrow">{guide_symbol(document) if kind=="article" else icon("privacy" if document["slug"]=="privacy-policy" else "terms")}{label}</div><h1>{escape(heading)}</h1>
<p class="article-intro">{escape(document["description"])}</p>{reading_layout(document)}</article></div>"""
    if kind=="article":
        body+=f"""<section class="section alt"><div class="wrap"><h2>{loc(language,"Pratique com as calculadoras","Practice with the calculators")}</h2>{model_cards(route,language)}</div></section>"""
    return Page(route,alternate,language,document["title"],document["description"],heading,body,kind)


def build() -> None:
    source=ROOT/"content/pages.json"
    content=json.loads(source.read_text(encoding="utf-8")) if source.exists() else []
    if not content:
        print("Draft generation: authored content pending.")
    content.extend(worked_guides(content))
    pages=[]
    for language in LANGUAGES:
        pages.extend((homepage(language,content),calculator_list(language),guide_list(language,content),download_page(language)))
        pages.extend(calculator_page(language,model,content) for model in MODELS)
    pages.extend(authored_page(document) for document in content)
    routes={page.route for page in pages}
    assert len(routes)==len(pages),"Duplicate route"
    if content:
        assert all(page.alternate in routes for page in pages),"Missing alternate route"
    OUTPUT.mkdir(exist_ok=True)
    shutil.copytree(ROOT/"assets",OUTPUT/"assets",dirs_exist_ok=True)
    for page in pages:
        directory=OUTPUT/page.route
        directory.mkdir(parents=True,exist_ok=True)
        (directory/"index.html").write_text(render(page),encoding="utf-8")
    xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    for page in pages:
        pt=url(page.route if page.language=="pt-BR" else page.alternate)
        en=url(page.route if page.language=="en" else page.alternate)
        xml+=f'<url><loc>{escape(url(page.route))}</loc><xhtml:link rel="alternate" hreflang="pt-BR" href="{escape(pt,quote=True)}"/><xhtml:link rel="alternate" hreflang="en" href="{escape(en,quote=True)}"/></url>\n'
    (OUTPUT/"sitemap.xml").write_text(xml+"</urlset>\n",encoding="utf-8")
    (OUTPUT/"robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}sitemap.xml\n",encoding="utf-8")
    (OUTPUT/".nojekyll").write_text("",encoding="utf-8")
    (OUTPUT/"404.html").write_text(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>404 | RPN Kit</title><link rel="stylesheet" href="{url("assets/site.css")}"></head><body><main class="wrap page-404"><h1>Página não encontrada</h1><p>Page not found.</p><a class="button primary" href="{SITE_URL}">RPN Kit{icon("forward")}</a></main></body></html>',encoding="utf-8")
    print(f"Rendered {len(pages)} indexable HTML pages, {len(content)} authored pages, sitemap and robots.txt.")


if __name__ == "__main__":
    build()
