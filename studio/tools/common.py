"""Shared helpers: read a video's script.md into narration sentences."""
import re
from pathlib import Path


def read_script(video_dir: Path) -> list[str]:
    """Narration = every non-empty line of script.md that isn't a heading, comment or [stage note]."""
    lines = []
    for raw in (video_dir / "script.md").read_text().splitlines():
        line = raw.strip()
        if not line or line.startswith(("#", "<!--", ">")):
            continue
        line = re.sub(r"\[[^\]]*\]", "", line).strip()  # [visual: ...] notes are for the animator, not the voice
        if line:
            lines.append(line)
    return lines
