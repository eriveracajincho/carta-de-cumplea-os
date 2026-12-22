from __future__ import annotations

from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

BASE_DIR = Path(__file__).resolve().parent

st.set_page_config(
    page_title="Un regalo de Navidad para Sharon",
    page_icon="🎁",
    page_icon="🎉",
    layout="centered",
    initial_sidebar_state="collapsed",
)
st.markdown(
    """
    <style>
      .block-container { max-width: 760px; padding-top: .7rem; padding-bottom: .5rem; }
      @media(max-width:640px) { .block-container { padding-left: .35rem; padding-right: .35rem; } }
    </style>
    """,
    unsafe_allow_html=True,
)

html = (BASE_DIR / "index.html").read_text(encoding="utf-8")
css = (BASE_DIR / "styles.css").read_text(encoding="utf-8")
js = (BASE_DIR / "script.js").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="styles.css">', f"<style>{css}</style>")
html = html.replace('<script src="script.js"></script>', f"<script>{js}</script>")

components.html(html, height=1350, scrolling=True)
