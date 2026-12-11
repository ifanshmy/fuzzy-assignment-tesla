"""
Fuzzy Inference System (FIS) for autonomous vehicle steering - Set #1
KKMM4843 Artificial Intelligence in Manufacturing, matric A200958

Inputs : distance to obstacle (0-50 m), vehicle speed (0-120 km/h)
Output : steering angle magnitude (0-45 deg)
Method : Mamdani (AND = min, implication = min/clip, aggregation = max),
         defuzzification by Centre of Gravity (COG).
         Weighted average and Mean/First/Last of Maximum are also computed
         for comparison.

Requires only numpy and matplotlib. If scikit-fuzzy is installed, the
script also cross-checks the COG result against it.

Run:  python fis_steering.py            (prints the worked example, saves figures)
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import cm

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures")
os.makedirs(OUT, exist_ok=True)

# ----------------------------------------------------------------------------
# 1. FUZZIFIER - membership functions (triangular and trapezoidal)
# ----------------------------------------------------------------------------
def trimf(x, a, b, c):
    """Triangular MF with feet a, c and peak b."""
    x = np.asarray(x, dtype=float)
    y = np.zeros_like(x)
    if b > a:
        m = (x > a) & (x < b)
        y[m] = (x[m] - a) / (b - a)
    if c > b:
        m = (x > b) & (x < c)
        y[m] = (c - x[m]) / (c - b)
    y[x == b] = 1.0
    return y


def trapmf(x, a, b, c, d):
    """Trapezoidal MF with feet a, d and shoulders b, c."""
    x = np.asarray(x, dtype=float)
    y = np.zeros_like(x)
    y[(x >= b) & (x <= c)] = 1.0
    if b > a:
        m = (x > a) & (x < b)
        y[m] = (x[m] - a) / (b - a)
    if d > c:
        m = (x > c) & (x < d)
        y[m] = (d - x[m]) / (d - c)
    return y


# Universes of discourse
dist_u = np.linspace(0, 50, 5001)     # m
speed_u = np.linspace(0, 120, 12001)  # km/h
steer_u = np.linspace(0, 45, 4501)    # deg (resolution 0.01 deg)

DIST = {
    "Near":   ("trap", (0, 0, 0, 20)),
    "Medium": ("tri",  (10, 25, 40)),
    "Far":    ("trap", (30, 40, 50, 50)),
}
SPEED = {
    "Slow":   ("trap", (0, 0, 30, 50)),
    "Medium": ("tri",  (40, 60, 80)),
    "Fast":   ("trap", (60, 100, 120, 120)),
}
STEER = {
    "Small":    ("tri",  (0, 10, 20)),
    "Moderate": ("tri",  (15, 25, 35)),
    "Sharp":    ("trap", (30, 40, 45, 45)),
}


def mf(spec, x):
    kind, p = spec
    return trimf(x, *p) if kind == "tri" else trapmf(x, *p)


def fuzzify(sets, value):
    return {name: float(mf(spec, np.array([value]))[0]) for name, spec in sets.items()}


# ----------------------------------------------------------------------------
# 2. KNOWLEDGE BASE - 3 x 3 rule base
# ----------------------------------------------------------------------------
RULES = [  # (distance, speed, steering)
    ("Near",   "Slow",   "Moderate"),
    ("Near",   "Medium", "Moderate"),
    ("Near",   "Fast",   "Sharp"),
    ("Medium", "Slow",   "Small"),
    ("Medium", "Medium", "Small"),
    ("Medium", "Fast",   "Moderate"),
    ("Far",    "Slow",   "Small"),
    ("Far",    "Medium", "Small"),
    ("Far",    "Fast",   "Small"),
]

STEER_MF = {name: mf(spec, steer_u) for name, spec in STEER.items()}


# ----------------------------------------------------------------------------
# 3. INFERENCE ENGINE - Mamdani min / max
# ----------------------------------------------------------------------------
def infer(d, v):
    mu_d = fuzzify(DIST, d)
    mu_v = fuzzify(SPEED, v)
    alphas = []
    clipped = []
    for (dn, vn, sn) in RULES:
        a = min(mu_d[dn], mu_v[vn])            # AND = min  -> firing strength
        alphas.append(a)
        clipped.append(np.fmin(a, STEER_MF[sn]))  # implication = clip at alpha
    aggregated = np.max(np.vstack(clipped), axis=0)  # aggregation = max
    return mu_d, mu_v, alphas, clipped, aggregated


# ----------------------------------------------------------------------------
# 4. DEFUZZIFIER
# ----------------------------------------------------------------------------
def cog(x, mu):
    s = np.trapezoid(mu, x)
    return float(np.trapezoid(mu * x, x) / s) if s > 0 else 0.0


def maxima(x, mu):
    m = mu.max()
    xs = x[np.isclose(mu, m, atol=1e-9)]
    return float(xs.min()), float(xs.mean()), float(xs.max())  # FOM, MOM, LOM


# Representative crisp value of each output set for the weighted-average method
# (peak of the triangle; centre of the plateau for the Sharp trapezoid)
STEER_CENTRE = {"Small": 10.0, "Moderate": 25.0, "Sharp": 42.5}


def weighted_average(alphas):
    w = {}
    for a, (_, _, sn) in zip(alphas, RULES):
        w[sn] = max(w.get(sn, 0.0), a)
    num = sum(w[s] * STEER_CENTRE[s] for s in w)
    den = sum(w.values())
    return (num / den if den > 0 else 0.0), w


def steering(d, v):
    return cog(steer_u, infer(d, v)[4])


# ----------------------------------------------------------------------------
# Figures
# ----------------------------------------------------------------------------
COL = {"a": "#2b6cb0", "b": "#d69e2e", "c": "#c53030"}
plt.rcParams.update({
    "font.family": "serif", "font.serif": ["Times New Roman", "Liberation Serif"],
    "mathtext.fontset": "stix", "font.size": 8.5, "axes.titlesize": 9,
    "axes.labelsize": 8.5, "axes.spines.top": False, "axes.spines.right": False,
    "legend.frameon": False, "legend.fontsize": 7.5,
})


def fig_mfs(d0, v0, mu_d, mu_v):
    fig, axs = plt.subplots(1, 3, figsize=(5.8, 1.95))
    groups = [(DIST, dist_u, "Distance to obstacle (m)", d0, mu_d, f"(a) Distance, input = {d0:g} m"),
              (SPEED, speed_u, "Vehicle speed (km/h)", v0, mu_v, f"(b) Speed, input = {v0:g} km/h"),
              (STEER, steer_u, "Steering angle (°)", None, None, "(c) Steering angle")]
    for ax, (sets, u, lab, x0, mus, title) in zip(axs, groups):
        for (name, spec), c in zip(sets.items(), COL.values()):
            ax.plot(u, mf(spec, u), color=c, lw=1.6, label=name)
        if x0 is not None:
            ax.plot([x0, x0], [0, 1.05], color="k", ls="--", lw=0.9)
            for (name, spec), c in zip(sets.items(), COL.values()):
                if mus[name] > 0:
                    ax.plot([u[0], x0], [mus[name]] * 2, color=c, ls=":", lw=0.9)
                    ax.plot(x0, mus[name], "o", color=c, ms=4)
                    ax.text(u[0] + 0.02 * (u[-1] - u[0]), mus[name] + 0.03,
                            f"{mus[name]:.2f}", fontsize=7, color=c, va="bottom")
        ax.set_xlim(u[0], u[-1]); ax.set_ylim(0, 1.32); ax.set_yticks([0, 0.5, 1])
        ax.set_xlabel(lab); ax.set_title(title, loc="left", pad=4)
        ax.legend(loc="upper center", bbox_to_anchor=(0.5, 1.04), ncol=3,
                  handlelength=1.0, columnspacing=0.6, fontsize=7, handletextpad=0.4)
    axs[0].set_ylabel("Membership µ")
    fig.tight_layout(w_pad=1.2)
    fig.savefig(os.path.join(OUT, "fig1_membership.png"), dpi=300)
    plt.close(fig)


BOX = dict(fc="white", ec="none", alpha=0.9, pad=1.2)


def fig_rules(d0, v0, alphas):
    active = [i for i, a in enumerate(alphas) if a > 0]
    fig, axs = plt.subplots(len(active), 3, figsize=(5.8, 0.82 * len(active) + 0.35),
                            sharex="col")
    for r, i in enumerate(active):
        dn, vn, sn = RULES[i]
        a = alphas[i]
        for c, (sets, u, name, x0) in enumerate([(DIST, dist_u, dn, d0),
                                                 (SPEED, speed_u, vn, v0)]):
            ax = axs[r, c]
            y = mf(sets[name], u)
            ax.plot(u, y, color="#4a5568", lw=1.2)
            mu0 = float(mf(sets[name], np.array([x0]))[0])
            ax.fill_between(u, np.fmin(y, mu0), color="#4a5568", alpha=0.18)
            ax.axvline(x0, color="k", ls="--", lw=0.8)
            ax.text(0.98, 0.97, f"{name}: µ = {mu0:.2f}", transform=ax.transAxes, va="top",
                    ha="right", fontsize=7.5, bbox=BOX)
            ax.set_ylim(0, 1.45); ax.set_yticks([0, 1])
        ax = axs[r, 2]
        ax.plot(steer_u, STEER_MF[sn], color="#4a5568", lw=1.0, ls="--")
        ax.fill_between(steer_u, np.fmin(a, STEER_MF[sn]), color=COL["c"], alpha=0.45)
        ax.axhline(a, color=COL["c"], lw=0.7, ls=":")
        ax.text(0.98, 0.97, f"{sn}: α = {a:.2f}", transform=ax.transAxes, ha="right", va="top",
                fontsize=7.5, color=COL["c"], bbox=BOX)
        ax.set_ylim(0, 1.45); ax.set_yticks([0, 1])
        axs[r, 0].set_ylabel(f"Rule {i + 1}", rotation=0, ha="right", va="center",
                             fontsize=8, fontweight="bold")
    axs[0, 0].set_title("IF distance is …", loc="left")
    axs[0, 1].set_title("AND speed is …   (min)", loc="left")
    axs[0, 2].set_title("THEN steering is …  (clip at α)", loc="left")
    axs[-1, 0].set_xlabel("Distance (m)"); axs[-1, 1].set_xlabel("Speed (km/h)")
    axs[-1, 2].set_xlabel("Steering angle (°)")
    fig.tight_layout(h_pad=0.3, w_pad=1.0)
    fig.savefig(os.path.join(OUT, "fig2_rule_evaluation.png"), dpi=300)
    plt.close(fig)


def fig_aggregate(agg, clipped, alphas, z_cog, z_wa, z_mom, fom, lom):
    fig, ax = plt.subplots(figsize=(3.5, 2.55))
    for name, c in zip(STEER, COL.values()):
        ax.plot(steer_u, STEER_MF[name], color=c, lw=0.9, ls="--", alpha=0.7, label=name)
    ax.fill_between(steer_u, agg, color="#718096", alpha=0.35, label="Aggregated (max)")
    ax.plot(steer_u, agg, color="#2d3748", lw=1.5)
    ax.axvline(z_cog, color="k", lw=1.6)
    ax.text(z_cog + 0.5, 0.93, f"COG = {z_cog:.2f}°", fontsize=8, fontweight="bold")
    ax.axvline(z_wa, color="#805ad5", lw=1.0, ls="-.")
    ax.text(z_wa + 0.5, 0.80, f"WA = {z_wa:.2f}°", fontsize=7.5, color="#805ad5")
    ax.axvline(z_mom, color="#2f855a", lw=1.0, ls=":")
    ax.text(z_mom - 0.5, 0.67, f"MOM = {z_mom:.1f}°", fontsize=7.5, color="#2f855a",
            ha="right", bbox=BOX)
    ax.annotate("", xy=(fom, 0.43), xytext=(lom, 0.43),
                arrowprops=dict(arrowstyle="<->", color="#2f855a", lw=0.8))
    ax.text((fom + lom) / 2, 0.46, f"FOM {fom:.0f}° … LOM {lom:.0f}°", ha="center",
            fontsize=6.8, color="#2f855a", bbox=BOX)
    ax.set_xlim(0, 45); ax.set_ylim(0, 1.05)
    ax.set_xlabel("Steering angle (°)"); ax.set_ylabel("Membership µ")
    ax.legend(loc="upper center", bbox_to_anchor=(0.5, -0.22), ncol=2, fontsize=6.8,
              handlelength=1.6, columnspacing=0.9)
    fig.tight_layout()
    fig.savefig(os.path.join(OUT, "fig3_aggregation_cog.png"), dpi=300)
    plt.close(fig)


def fig_surface(d0, v0, z0):
    D = np.linspace(0, 50, 51)
    V = np.linspace(0, 120, 61)
    DD, VV = np.meshgrid(D, V)
    ZZ = np.vectorize(steering)(DD, VV)
    fig = plt.figure(figsize=(2.9, 2.45))
    ax = fig.add_subplot(111, projection="3d")
    ax.plot_surface(DD, VV, ZZ, cmap=cm.viridis, linewidth=0, antialiased=True,
                    rcount=51, ccount=51)
    ax.scatter([d0], [v0], [z0 + 0.6], color="red", s=18, depthshade=False)
    ax.set_xlabel("Distance (m)", labelpad=-2)
    ax.set_ylabel("Speed (km/h)", labelpad=-2)
    ax.set_zlabel("Steering (°)", labelpad=0)
    ax.tick_params(labelsize=6.5, pad=-1)
    ax.view_init(elev=28, azim=-130)
    fig.subplots_adjust(left=0.12, right=0.97, bottom=0.05, top=1)
    fig.savefig(os.path.join(OUT, "fig4_control_surface.png"), dpi=300)
    plt.close(fig)
    return ZZ


# ----------------------------------------------------------------------------
if __name__ == "__main__":
    d0, v0 = 12.0, 70.0  # worked example
    mu_d, mu_v, alphas, clipped, agg = infer(d0, v0)
    z_cog = cog(steer_u, agg)
    fom, z_mom, lom = maxima(steer_u, agg)
    z_wa, w = weighted_average(alphas)

    print(f"Worked example: distance = {d0} m, speed = {v0} km/h")
    print("Fuzzification  distance:", {k: round(x, 4) for k, x in mu_d.items()})
    print("               speed   :", {k: round(x, 4) for k, x in mu_v.items()})
    for i, ((dn, vn, sn), a) in enumerate(zip(RULES, alphas), 1):
        print(f"  Rule {i}: IF distance is {dn:6s} AND speed is {vn:6s} "
              f"THEN steering is {sn:8s}  alpha = {a:.4f}")
    print("Aggregated output strengths (max):", {k: round(x, 4) for k, x in w.items()})
    print(f"COG  = {z_cog:.3f} deg")
    print(f"WA   = {z_wa:.3f} deg  (centres {STEER_CENTRE})")
    print(f"MOM  = {z_mom:.3f} deg, FOM = {fom:.3f} deg, LOM = {lom:.3f} deg")

    fig_mfs(d0, v0, mu_d, mu_v)
    fig_rules(d0, v0, alphas)
    fig_aggregate(agg, clipped, alphas, z_cog, z_wa, z_mom, fom, lom)
    ZZ = fig_surface(d0, v0, z_cog)
    print(f"Control surface range: {ZZ.min():.2f} .. {ZZ.max():.2f} deg")
    for d, v in [(5, 110), (5, 20), (25, 60), (45, 100)]:
        print(f"  steering({d} m, {v} km/h) = {steering(d, v):.2f} deg")

    try:  # optional cross-check with scikit-fuzzy
        import skfuzzy as fuzz
        print(f"scikit-fuzzy COG check = {fuzz.defuzz(steer_u, agg, 'centroid'):.3f} deg")
    except ImportError:
        pass
    print("Figures saved to", OUT)
