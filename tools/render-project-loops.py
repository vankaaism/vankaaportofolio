"""Render the silent portfolio loops and their print/reduced-motion posters.

Requires Pillow, FFmpeg with libopenh264, and Arial Bold (or set LOOP_FONT).
Run from anywhere with python3 tools/render-project-loops.py.
"""
import math
import os
import subprocess
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

FPS = 24
SECONDS = 6
SIZE = (480, 360)
OUT = Path(__file__).resolve().parents[1] / "img" / "loops"
FONT = os.environ.get("LOOP_FONT", "/System/Library/Fonts/Supplemental/Arial Bold.ttf")
INK = "#203957"
WHITE = "#FFFCF3"
MINT = "#70D3B8"
GOLD = "#FFC65D"
CORAL = "#EA855E"
BLUE = "#8CADF4"
LILAC = "#ACC0ED"
DARK = "#172E4C"


@lru_cache
def font(size):
    return ImageFont.truetype(FONT, size)


def phase(time, start, duration):
    value = min(1, max(0, (time - start) / duration))
    return value * value * (3 - 2 * value)


def beat(time, start, end):
    return phase(time, start, .48) * (1 - phase(time, end, .55))


def wave(time, count=1, shift=0):
    return math.sin(math.tau * (count * time / SECONDS + shift))


def dot(draw, x, y, radius, color, outline=None):
    draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color, outline=outline, width=3)


def box(draw, x, y, w, h, color, radius=12, outline=None):
    draw.rounded_rectangle((x, y, x + w, y + h), radius, fill=color, outline=outline, width=3)


def line(draw, points, color=INK, width=4):
    draw.line(points, fill=color, width=width, joint="curve")
    for x, y in (points[0], points[-1]):
        draw.ellipse((x - width / 2, y - width / 2, x + width / 2, y + width / 2), fill=color)


def label(draw, xy, message, size=20, color=INK, anchor="mm"):
    draw.text(xy, message, font=font(size), fill=color, anchor=anchor)


def shadow(draw, x, y, width, color):
    draw.ellipse((x - width / 2, y - 8, x + width / 2, y + 8), fill=color)


def sparkle(draw, x, y, size, color):
    if size > 2:
        draw.polygon([(x, y - size), (x + size / 4, y - size / 4), (x + size, y),
                      (x + size / 4, y + size / 4), (x, y + size),
                      (x - size / 4, y + size / 4), (x - size, y),
                      (x - size / 4, y - size / 4)], fill=color)


def tick(draw, x, y, size, color=INK):
    line(draw, [(x - size, y), (x - size / 4, y + size * .65),
                (x + size, y - size * .7)], color, 4)


def bubble(draw, x, y, width, message, color=WHITE):
    box(draw, x, y, width, 40, color, 12, INK)
    draw.polygon([(x + 14, y + 38), (x + 27, y + 38), (x + 14, y + 48)], fill=INK)
    label(draw, (x + width / 2, y + 21), message, 15)


def timeline_arrow(draw, x1, x2, y, amount, color=INK):
    x = x1 + (x2 - x1) * amount
    if x > x1 + 3:
        line(draw, [(x1, y), (x, y)], color, 4)
    if amount > .72:
        line(draw, [(x - 8, y - 7), (x, y), (x - 8, y + 7)], color, 4)


def tarseekh(draw, t):
    float_y = 5 * wave(t)
    shadow(draw, 224, 278, 244, "#8FBEAC")
    for x, y, color, lag in [(96, 97, GOLD, 0), (347, 111, WHITE, .16), (348, 223, CORAL, .24)]:
        pulse = 6 + 9 * beat(t, 1.25 + lag, 4.3 + lag)
        sparkle(draw, x, y + float_y, pulse, color)
    y = 102 + float_y
    box(draw, 126, y + 21, 215, 131, INK, 18)
    draw.polygon([(137, y + 11), (186, y), (232, y + 19), (277, y), (329, y + 11),
                  (329, y + 132), (281, y + 122), (232, y + 140),
                  (184, y + 122), (137, y + 133)], fill=WHITE, outline=INK, width=3)
    line(draw, [(232, y + 21), (232, y + 136)], "#9CBAAC", 3)
    for i in range(4):
        strength = beat(t, .65 + .27 * i, 4.4)
        line(draw, [(153, y + 34 + 19 * i), (210, y + 42 + 19 * i)],
             "#439C83" if strength > .5 else "#C0CCC0", 5)
        line(draw, [(252, y + 42 + 19 * i), (309, y + 34 + 19 * i)], "#C0CCC0", 5)
    progress = beat(t, 2.2, 4.8)
    if progress:
        x = 294 + 18 * progress
        dot(draw, x, y + 99 - 8 * progress, 18, GOLD, INK)
        tick(draw, x, y + 99 - 8 * progress, 7)


def dancer(draw, x, y, t, accent, skeleton=False):
    step = wave(t, 2)
    head_y = y - 62 + 4 * wave(t, 4, .25)
    joints = [(x, head_y + 25), (x - 30, y - 25 - 15 * step), (x - 54, y - 42 - 23 * step),
              (x + 30, y - 24 + 15 * step), (x + 50, y - 42 + 25 * step),
              (x, y + 29), (x - 18 - 17 * step, y + 72), (x + 20 - 14 * step, y + 72)]
    shoulder, left, left_hand, right, right_hand, hip, left_foot, right_foot = joints
    color = MINT if skeleton else INK
    line(draw, [left_hand, left, shoulder, right, right_hand], color, 6)
    line(draw, [left_foot, hip, right_foot], color, 6)
    line(draw, [shoulder, hip], color, 6)
    dot(draw, x, head_y, 19, DARK if skeleton else "#F3AE7D", color)
    if skeleton:
        for jx, jy in joints:
            dot(draw, jx, jy, 4, GOLD)
    else:
        draw.polygon([(x - 13, y - 37), (x + 13, y - 37), (x + 30, y + 35),
                      (x - 28, y + 35)], fill=accent, outline=INK, width=3)
        line(draw, [(x - 19, y + 24), (x + 22, y + 24)], GOLD, 4)
        line(draw, [(x - 16, head_y - 12), (x - 2, head_y - 23),
                    (x + 18, head_y - 13)], INK, 7)
        dot(draw, x + 6, head_y + 2, 2, INK)


def lestari(draw, t):
    box(draw, 258, 66, 172, 223, DARK, 20)
    for x in range(278, 423, 25):
        draw.line((x, 82, x, 275), fill="#314E6B", width=1)
    for y in range(90, 275, 23):
        draw.line((274, y, 416, y), fill="#314E6B", width=1)
    shadow(draw, 123, 276, 119, "#DBA877")
    dancer(draw, 122, 197, t, CORAL)
    dancer(draw, 344, 190, t, CORAL, True)
    for index in range(3):
        p = (t / 2 + index / 3) % 1
        dot(draw, 195 + 57 * p, 174, 3 + 3 * math.sin(math.pi * p), INK)


def person(draw, x, y, color, radius=24):
    dot(draw, x, y, radius, color, INK)
    dot(draw, x, y - radius * .23, radius * .21, INK)
    draw.arc((x - radius * .48, y - radius * .05, x + radius * .48, y + radius * .73),
             185, 355, fill=INK, width=3)


def temu(draw, t):
    box(draw, 38, 92, 191, 177, DARK, 17)
    box(draw, 38, 92, 191, 34, INK, 12)
    for i, color in enumerate((CORAL, GOLD, MINT)):
        dot(draw, 56 + 13 * i, 108, 3, color)
    label(draw, (55, 154), "> interests", 19, WHITE, "lm")
    reveal = beat(t, .9, 4.5)
    for i in range(3):
        line(draw, [(61, 186 + i * 22), (113 + (36 - 7 * i) * reveal, 186 + i * 22)], MINT, 5)
    for i, (x, y, color) in enumerate([(342, 100, BLUE), (391, 180, GOLD), (341, 257, CORAL)]):
        move = beat(t, 1.5 + .18 * i, 4.75)
        x -= 27 * move
        y += (178 - y) * move * .24
        line(draw, [(230, 178), (263, 178), (x - 22, y)], "#577B88", 3)
        person(draw, x, y, color, 24)
    matched = beat(t, 2.45, 4.4)
    if matched:
        dot(draw, 272, 176, 12 * matched, WHITE, INK)
        if matched > .75:
            tick(draw, 272, 176, 4)


def eeg(draw, t):
    box(draw, 44, 91, 234, 154, DARK, 15)
    for y in range(117, 229, 23):
        draw.line((60, y, 263, y), fill="#3D5275", width=1)
    for x in range(63, 263, 24):
        draw.line((x, 105, x, 233), fill="#3D5275", width=1)
    for i, color in enumerate((MINT, BLUE, GOLD)):
        points = []
        for x in range(61, 264, 3):
            p = (x - 61) / 202
            y = 134 + 34 * i + (5 + 10 * beat(t, 1.1, 4.3)) * wave(t, 3 + i, p * 4) * math.sin(math.pi * p)
            points.append((x, y))
        line(draw, points, color, 3)
    matrix = beat(t, 1.4, 4.6)
    timeline_arrow(draw, 284, 310, 165, .35 + .65 * matrix)
    for row in range(3):
        for col in range(3):
            color = (GOLD, MINT, BLUE)[(row + col) % 3] if matrix > (row + col) / 8 else WHITE
            box(draw, 318 + col * 31, 124 + row * 31, 26, 26, color, 5, INK)
    label(draw, (362, 239), "SPD", 19)


def calibry(draw, t):
    box(draw, 67, 67, 69, 221, "#5D79AA", 29)
    box(draw, 46, 109, 112, 117, INK, 25)
    box(draw, 56, 119, 92, 97, DARK, 17)
    graph = [(69, 170), (83, 170), (91, 151), (100, 185), (109, 162 + 5 * wave(t, 3)), (138, 162)]
    line(draw, graph, MINT, 4)
    label(draw, (102, 200), "DATA", 12, WHITE)
    box(draw, 206, 79, 220, 183, WHITE, 16, INK)
    for y in (113, 145, 177, 209):
        draw.line((236, y, 403, y), fill="#CCD2DF", width=1)
    line(draw, [(236, 107), (236, 226), (405, 226)], INK, 3)
    compare = beat(t, .85, 4.65)
    for i, (x, y) in enumerate([(254, 197), (274, 180), (298, 184), (317, 152), (339, 159), (365, 121), (394, 129)]):
        dot(draw, x, y + 4 * wave(t, 1, i / 8), 4, BLUE)
        if compare > i / 7:
            dot(draw, x + 5, y - 11 + 12 * compare, 4, CORAL)
    timeline_arrow(draw, 165, 199, 177, .35 + .65 * compare)
    line(draw, [(248, 211), (393, 119)], "#478872" if compare > .4 else "#A0B1B8", 3)


def paradox(draw, t):
    shadow(draw, 112, 276, 141, "#CAAA85")
    beam = 9 * wave(t, 2)
    line(draw, [(83, 263), (120, 160), (161, 263), (83, 263)], INK, 8)
    line(draw, [(121, 157), (49, 146 + beam), (161, 132 - beam)], INK, 11)
    line(draw, [(54, 147 + beam), (54, 262)], INK, 4)
    dot(draw, 121, 157, 9, GOLD, INK)
    box(draw, 199, 87, 235, 176, DARK, 17)
    line(draw, [(224, 113), (224, 226), (407, 226)], LILAC, 3)
    line(draw, [(228, 196), (263, 174), (305, 160), (346, 142), (404, 118)], MINT, 4)
    drift = beat(t, .7, 4.15)
    adapt = beat(t, 2.9, 4.8)
    line(draw, [(228, 194), (262, 174), (303, 163), (348, 143 + 35 * drift),
                (404, 118 + 66 * drift - 36 * adapt)], CORAL, 5)
    for i in range(3):
        sparkle(draw, 236 + 24 * i, 246, 3 + 5 * beat(t, 3 + .18 * i, 4.5), GOLD)


def stoicism(draw, t):
    shadow(draw, 123, 268, 147, "#A7AEC9")
    box(draw, 64, 242, 123, 21, INK, 4)
    box(draw, 70, 228, 110, 16, LILAC, 4, INK)
    draw.polygon([(90, 228), (93, 203), (117, 187), (120, 166), (146, 164),
                  (154, 193), (173, 214), (175, 228)], fill=WHITE, outline=INK, width=3)
    dot(draw, 129, 135, 40, WHITE, INK)
    line(draw, [(106, 115), (115, 104), (137, 102), (153, 111)], INK, 7)
    line(draw, [(135, 127), (142, 141), (134, 144)], INK, 3)
    line(draw, [(119, 153), (134, 156)], INK, 3)
    box(draw, 235, 69, 158, 225, INK, 22)
    box(draw, 245, 81, 138, 199, "#F2F0FF", 15)
    for i, (word, color) in enumerate([("control", MINT), ("virtue", GOLD), ("calm", BLUE)]):
        lift = 8 * beat(t, .75 + .38 * i, 4.4 + .12 * i)
        bubble(draw, 258 - (15 if i == 1 else 0), 104 + 54 * i - lift, 108, word, color)
    sparkle(draw, 205, 159, 8 + 6 * wave(t, 2), GOLD)


def languages(draw, t):
    for i, (x, y, word, color) in enumerate([(53, 107, "Sampurasun", GOLD), (294, 101, "Horas!", CORAL), (70, 222, "Halo", BLUE)]):
        lift = beat(t, .55 + .35 * i, 4.6 + .18 * i)
        xx, yy = x + (7 if i != 1 else -7) * lift, y - 13 * lift
        bubble(draw, xx, yy, 129 if i == 0 else 100, word, color)
        line(draw, [(xx + 51, yy + 50), (230, 183), (278, 190)], "#76A99C", 3)
    shift = 5 * wave(t)
    box(draw, 214, 145 + shift, 98, 95, WHITE, 23, INK)
    line(draw, [(263, 146 + shift), (263, 133 + shift)], INK, 4)
    dot(draw, 263, 128 + shift, 6, GOLD, INK)
    for x in (245, 281):
        dot(draw, x, 179 + shift, 5, INK)
    line(draw, [(249, 205 + shift), (276, 205 + shift)], INK, 4)
    connect = beat(t, 2.65, 4.6)
    for i in range(3):
        sparkle(draw, 327 + i * 20, 205 + (i % 2) * 20, 4 + connect * 8, GOLD)


def negarawan(draw, t):
    box(draw, 52, 82, 208, 188, WHITE, 17, INK)
    box(draw, 108, 65, 95, 33, INK, 8)
    for i in range(3):
        y = 122 + i * 43
        active = beat(t, .9 + .6 * i, 4.8)
        box(draw, 75, y, 22, 22, MINT if active > .45 else WHITE, 5, INK)
        if active > .45:
            tick(draw, 86, y + 11, 6)
        line(draw, [(114, y + 8), (224, y + 8)], INK, 4)
        line(draw, [(114, y + 17), (187, y + 17)], "#B0BEC9", 3)
    for i, (x, y, color) in enumerate([(327, 124, LILAC), (382, 174, CORAL), (322, 228, GOLD)]):
        bob = 5 * wave(t, 1, i / 4)
        line(draw, [(260, 174), (288, 174), (x, y + bob)], "#9AAFC0", 3)
        person(draw, x, y + bob, color, 25)
    sparkle(draw, 413, 103, 5 + 13 * beat(t, 2.6, 4.7), GOLD)


SCENES = {
    "tarseekh": (tarseekh, "#CBE6D5", "#AAD5C0"),
    "lestari": (lestari, "#F9DBAE", "#EBC391"),
    "temu": (temu, "#DAE9DB", "#BEDACA"),
    "eeg": (eeg, "#E1E7F8", "#C8D6EE"),
    "calibry": (calibry, "#D7E6FB", "#B9D0F3"),
    "right-data": (paradox, "#F3DDC0", "#E7C8A4"),
    "stoicism": (stoicism, "#E4E4F6", "#CECEE8"),
    "regional-languages": (languages, "#CEE9DF", "#ADDCCD"),
    "negarawan": (negarawan, "#DCEBF1", "#BFDCE5"),
}


def frame(scene, base, horizon, time):
    image = Image.new("RGB", SIZE, base)
    draw = ImageDraw.Draw(image)
    draw.ellipse((-108, 238, 555, 473), fill=horizon)
    for i in range(14):
        x = 29 + (i * 89) % 425
        y = 38 + (i * 41) % 262
        dot(draw, x, y + 2 * wave(time, 1, i / 8), 1.5, horizon)
    for x, y, offset in [(55, 54, 0), (421, 57, .1), (418, 285, .25)]:
        sparkle(draw, x, y, 5 + 2 * wave(time, 2, offset), WHITE)
    scene(draw, time)
    return image


def render(name, scene, base, horizon):
    frame(scene, base, horizon, 2.7).save(OUT / f"{name}.webp", quality=86)
    command = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo",
        "-pix_fmt", "rgb24", "-s", f"{SIZE[0]}x{SIZE[1]}", "-r", str(FPS), "-i", "-",
        "-an", "-c:v", "libopenh264", "-b:v", "290k", "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(OUT / f"{name}.mp4"),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as process:
        for index in range(FPS * SECONDS):
            process.stdin.write(frame(scene, base, horizon, index / FPS).tobytes())
        process.stdin.close()
        if process.wait():
            raise RuntimeError(f"Could not render {name}")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for project, definition in SCENES.items():
        render(project, *definition)
        print(f"Rendered {project}", flush=True)
