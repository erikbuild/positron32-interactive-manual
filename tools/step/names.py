# ABOUTME: Repairs component names the CAD export damaged: Chinese text written as GB2312 bytes that
# ABOUTME: arrive as Latin-1 characters ("Z¶èÂÖ" is "Z惰轮"), and line breaks inside a name.
import re

# GB2312 writes a character as two bytes from 0xA1 to 0xFE. Read as Latin-1 they are two
# characters from that range, so the damage shows as runs of them with an even length.
_RUN = re.compile('[\u00a1-\u00fe]{2,}')


def _decoded(match):
    run = match.group(0)
    if len(run) % 2:
        return run
    try:
        return run.encode('latin-1').decode('gb2312')
    except UnicodeDecodeError:
        return run


# Line breaks and other control characters, which some names carry at their start.
_CONTROL = re.compile('[\u0000-\u001f]')


def repaired(name):
    """The name without control characters and with every run that reads as GB2312 decoded."""
    return _RUN.sub(_decoded, _CONTROL.sub('', name))
