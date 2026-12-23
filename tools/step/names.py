# ABOUTME: Repairs component names the CAD export damaged: Chinese text written as GB2312 bytes that
# ABOUTME: arrive as Latin-1 characters ("Z¶èÂÖ" is "Z惰轮"), and line breaks inside a name.
import re

# GB2312 writes a character as two bytes. The first is 0xA1 to 0xA9 for signs and Greek letters
# and 0xB0 to 0xD7 for the 3,755 common Chinese characters, the second 0xA1 to 0xFE. Read as
# Latin-1, a damaged name therefore holds runs of such pairs and no other character above ASCII.
_HIGH = re.compile('[\u00a1-\u00fe]+')
_PAIRS = re.compile('(?:[\u00a1-\u00a9\u00b0-\u00d7][\u00a1-\u00fe])+')
# Line breaks and other control characters, which some names carry at their start.
_CONTROL = re.compile('[\u0000-\u001f]')


def repaired(name):
    """The name without control characters, and decoded if all of it reads as GB2312.

    A name is decoded as a whole or not at all: accented Latin text ("Größe", "45°±1°") has
    letters that do not pair up this way and is left alone. The rule cannot tell a name whose
    only characters above ASCII are one pair such as "°±": that name would be decoded.
    """
    name = _CONTROL.sub('', name)
    runs = _HIGH.findall(name)
    if not runs or not all(_PAIRS.fullmatch(run) for run in runs):
        return name
    try:
        return _HIGH.sub(lambda run: run.group(0).encode('latin-1').decode('gb2312'), name)
    except UnicodeDecodeError:
        return name
