from pathlib import Path
import streamlit as st

ROOT = Path(__file__).resolve().parent


def mount_dashboard(data, key, action_callback):
    bundle = ROOT / "dist/dashboard.js"
    if not bundle.is_file():
        st.error(
            "Build the dashboard: npm --prefix app/research_dashboard install && npm --prefix app/research_dashboard run build"
        )
        return
    component = st.components.v2.component(
        "aortic_research_dashboard_exact",
        html='<div class="dashboard-root"></div>',
        css=(ROOT / "dashboard.css").read_text(encoding="utf-8"),
        js=bundle.read_text(encoding="utf-8"),
    )
    return component(
        data=data,
        key=key,
        default={"ui": data["ui"]},
        on_ui_change=lambda: None,
        on_action_change=action_callback,
    )
