from html import escape


PATHS = {
    "forward": "M4 12h15m-6-6 6 6-6 6",
    "external": "M6 18 18 6M7 6h11v11",
    "next": "m9 6 6 6-6 6",
    "language": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z",
    "download": "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
    "menu": "M3 8h18M3 16h18",
    "close": "m5 5 14 14M5 19 19 5",
    "guide": "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    "calculator": "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 7h8M8 12h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
    "phone": "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2",
    "index": "M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13",
    "privacy": "m12 2 8 3v6q0 7-8 11-8-4-8-11V5ZM8 12l3 3 5-6",
    "terms": "M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6",
    "stack": "m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
    "growth": "M3 3v18h18M6 16q9-2 14-12M13 5l7-1 1 7",
    "loan": "M2 10h20L12 3ZM5 14v4m7-4v4m7-4v4M2 21h20",
    "cash": "M3 12h18M7 12V4m-3 3 3-3 3 3m7 5v8m-3-3 3 3 3-3",
    "science": "M3 12h3l3 8 5-16h8M15 12l6 7m-6 0 6-7",
}


def icon(name: str) -> str:
    path = escape(PATHS[name], quote=True)
    return f'<svg class="icon icon-{name}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="{path}"/></svg>'
