ACTIONS = {
    "forward": "M2 9h12l-5-5 1.5-1.5L18 10l-7.5 7.5L9 16l5-5H2Z",
    "external": "M5 3h12v12h-2V6.5L4.5 17 3 15.5 13.5 5H5Z",
    "next": "m6 4 1.5-1.5L15 10l-7.5 7.5L6 16l6-6Z",
    "language": "M10 1a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM3 9q.6-4 4.2-5.5Q6 6 6 9Zm5 0Q8 5 10 3q2 2 2 6Zm6 0q0-3-1.2-5.5Q16.4 5 17 9Zm3 2q-.6 4-4.2 5.5Q14 14 14 11Zm-5 0q0 4-2 6-2-2-2-6Zm-6 0q0 3 1.2 5.5Q3.6 15 3 11Z",
    "download": "M9 1h2v9l3-3 1.5 1.5L10 14 4.5 8.5 6 7l3 3ZM2 13h2v3h12v-3h2v5H2Z",
    "menu": "M2 5h16v2H2Zm0 8h16v2H2Z",
    "close": "M3 4.5 4.5 3 10 8.5 15.5 3 17 4.5 11.5 10l5.5 5.5-1.5 1.5-5.5-5.5L4.5 17 3 15.5 8.5 10Z",
    "guide": "M1 3q5-1 8 1.5V18q-3-2-8-1Zm18 0q-5-1-8 1.5V18q3-2 8-1ZM4 6v1.5l3 .6V6.6Zm0 3v1.5l3 .6V9.6Z",
    "calculator": "M3 3q0-2 2-2h10q2 0 2 2v14q0 2-2 2H5q-2 0-2-2ZM5 4v4h10V4Zm0 6v2h2v-2Zm4 0v2h2v-2Zm4 0v6h2v-6Zm-8 4v2h2v-2Zm4 0v2h2v-2Z",
    "phone": "M4 3q0-2 2-2h8q2 0 2 2v14q0 2-2 2H6q-2 0-2-2Zm2 0v14h8V3Zm2 11h4v1H8Z",
    "devices": "M1 2h14v4h-2V4H3v12h5v2H1Zm9 6h9v10h-9Zm2 2v6h5v-6Z",
    "index": "M2 4h3v2H2Zm5 0h11v2H7ZM2 9h3v2H2Zm5 0h11v2H7ZM2 14h3v2H2Zm5 0h11v2H7Z",
    "privacy": "M10 1 18 4v5q0 6-8 10-8-4-8-10V4Zm0 5a2 2 0 0 0-1 4v3h2v-3a2 2 0 0 0-1-4Z",
    "terms": "M3 1h9l5 5v13H3Zm8 2v4h4Zm-5 7v1.5h8V10Zm0 4v1.5h6V14Z",
}

DIAGRAMS = {
    "stack": '<path fill="#a6ae9d" d="M3 5h35v9H3zm0 12h35v9H3zm0 12h35v9H3z"/><path d="M28 7h6v5h-6zm-6 12h5v5h-5zm7 0h5v5h-5z"/><rect x="15" y="27" width="31" height="18" rx="3"/><path fill="white" d="M39 31v7H26l2 2-1.6 1.6-5-5 5-5 1.6 1.6-2 2h10V31Z"/>',
    "growth": '<path fill="#cbb16b" d="M4 36h8v7H4zm11-4h8v11h-8zm11-6h8v17h-8zm11-10h8v27h-8z"/><path d="M4 30Q30 28 40 4l4 2Q33 31 4 34Z"/><path fill-rule="evenodd" d="M4 4h16v17H4Zm3 13 9-11 1.8 1.5-9 11ZM7 7h3v3H7Zm7 8h3v3h-3Z"/>',
    "loan": '<path fill="#b2c9d7" d="M3 7h42v34H3Z"/><path d="M3 14h6v27H3zm9 5h6v22h-6zm9 6h6v16h-6zm9 5h6v11h-6zm9 5h6v6h-6zM3 5h42v4H3Z"/>',
    "cash": '<path d="M2 24h44v3H2Zm17-15 7 8h-5v7h-4v-7h-5zm18-7 8 9h-6v13h-4V11h-6z"/><path fill="#bb853f" d="M7 46 0 38h5V27h4v11h5Zm21-8-6-7h4v-4h4v4h4Z"/>',
    "science": '<path fill="#a8bdca" d="M10 3h3v42h-3ZM2 23h44v3H2Z"/><path fill="none" stroke="currentColor" stroke-width="4" d="M2 24Q11-9 23 24T46 24"/><circle cx="23" cy="24" r="4" fill="#a087bf"/>',
}


def icon(name: str) -> str:
    diagram = name in DIAGRAMS
    size = 48 if diagram else 20
    shape = DIAGRAMS[name] if diagram else f'<path fill-rule="evenodd" d="{ACTIONS[name]}"/>'
    return f'<svg class="icon icon-{name}" width="{size}" height="{size}" viewBox="0 0 {size} {size}" fill="currentColor" aria-hidden="true" focusable="false">{shape}</svg>'


def instrument(model: str) -> str:
    scientific = model == "scientific-991"
    business = model == "ba-ii-plus"
    frame = "#444548" if business else "#232326"
    trim = "#d9c483" if model == "hp12c" else "#cccfd1"
    display = "#cae1e4" if scientific else "#aebba4"
    parts = [f'<rect x="2" width="44" height="66" rx="5" fill="{frame}"/>']
    if not scientific and not business:
        parts.append(f'<path fill="{trim}" d="M2 5Q2 0 7 0h34q5 0 5 5v13H2Z"/>')
    parts.append(f'<rect x="6" y="4" width="36" height="11" rx="1" fill="{display}"/>')
    digits = "M0 0h1.5v7H0Zm3 0h5v4H4.5v1.5H8V7H3V2.7h3.5V1.5H3Z"
    if model == "hp15c":
        digits = "M0 0h1.5v7H0Zm3 0h5v1.5H4.5v1H8V7H3V5.5h3.5V4H3Z"
    if business or scientific:
        digits = "M0 0h5v7H0Zm1.5 1.5v4h2v-4Z"
    parts.append(f'<path fill="#26302c" fill-rule="evenodd" transform="translate({34 if business or scientific else 9} 6)" d="{digits}"/>')
    accents = {(4, 0): "#ef9154", (5, 0): "#58aaec"}
    if scientific:
        accents = {(0, 0): "#ffc55c", (0, 1): "#b89ce1", (5, 3): "#ef9554", (5, 4): "#ef9554", (8, 4): "#a9ce82"}
    if business:
        accents = {(1, 0): "#c2a95d"}
    rows = 9 if business or scientific else 8
    for row in range(rows):
        columns = 6 if scientific and row < 5 else 5
        pitch = 38 / columns
        for column in range(columns):
            if rows == 8 and (row, column) == (3, 1) or business and (row, column) == (8, 4):
                continue
            width = pitch * (2 if rows == 8 and (row, column) == (3, 0) else 1) - 1.5
            height = 8.5 if business and (row, column) == (7, 4) else 3.5
            shade = "#bfc0c0" if business and row == 2 or row >= 5 and 0 < column < 4 else "#727477"
            color = accents.get((row, column), shade)
            parts.append(f'<rect x="{6+column*pitch:.1f}" y="{20+row*45/rows:.1f}" width="{width:.1f}" height="{height}" rx=".7" fill="{color}"/>')
    return '<svg class="instrument" width="48" height="66" viewBox="0 0 48 66" aria-hidden="true" focusable="false">' + "".join(parts) + '</svg>'
