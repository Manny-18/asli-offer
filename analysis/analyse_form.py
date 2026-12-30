"""Analyse the AsliOffer user-test responses.
Usage: python3 analyse_form.py responses.csv  -> prints a JSON summary
Works with the Sheet/CSV made by Team_Akerlof_Create_Test_Form.gs (column titles start A1., B1., C1. ...).
"""
import sys, json, math
import pandas as pd

ANSWER = {1: "Scam", 2: "Real", 3: "Scam", 4: "Real"}

def col(df, prefix):
    for c in df.columns:
        if c.strip().startswith(prefix):
            return c
    return None

def col_has(df, words):
    for c in df.columns:
        if all(w.lower() in c.lower() for w in words):
            return c
    return None

def multi(series):
    out = {}
    for v in series.dropna():
        for part in str(v).split(", "):
            out[part] = out.get(part, 0) + 1
    return dict(sorted(out.items(), key=lambda kv: -kv[1]))

def mcnemar_exact(b, c):
    n = b + c
    if n == 0:
        return 1.0
    k = min(b, c)
    p = sum(math.comb(n, i) for i in range(k + 1)) / 2 ** n
    return min(1.0, 2 * p)

def main(path):
    df = pd.read_csv(path)
    n = len(df)
    s = {"n": n}
    prof = {
        "role": col_has(df, ["describes you"]),
        "age": col_has(df, ["your age"]),
        "suspected": col_has(df, ["last 12 months"]),
    }
    for k, c in prof.items():
        if c:
            s[k] = df[c].value_counts().to_dict()
    if prof["suspected"]:
        yes = df[prof["suspected"]].astype(str).str.startswith("Yes").sum()
        s["suspected_yes"] = int(yes)
        s["suspected_yes_pct"] = round(100 * yes / n, 1)
    for key, words in {"channels": ["where did"], "asked": ["ask you to do"],
                       "lost": ["lose anything"], "checked": ["how did you check"]}.items():
        c = col_has(df, words)
        if c:
            s[key] = multi(df[c])

    alone_correct = with_correct = 0
    per_msg = {}
    b = c = 0  # McNemar: b = right alone, wrong with; c = wrong alone, right with
    for i in range(1, 5):
        a_col, b_col = col(df, f"A{i}."), col(df, f"B{i}.")
        a_ok = (df[a_col].astype(str).str.strip() == ANSWER[i])
        b_ok = (df[b_col].astype(str).str.strip() == ANSWER[i])
        alone_correct += a_ok.sum(); with_correct += b_ok.sum()
        b += int((a_ok & ~b_ok).sum()); c += int((~a_ok & b_ok).sum())
        per_msg[f"M{i} ({ANSWER[i]})"] = {
            "alone_pct": round(100 * a_ok.mean(), 1), "with_pct": round(100 * b_ok.mean(), 1),
            "alone_not_sure": int((df[a_col] == "Not sure").sum()),
            "with_not_sure": int((df[b_col] == "Not sure").sum())}
    total = 4 * n
    s["accuracy_alone_pct"] = round(100 * alone_correct / total, 1)
    s["accuracy_with_pct"] = round(100 * with_correct / total, 1)
    s["verdicts"] = total
    s["per_message"] = per_msg
    s["scams_caught_alone"] = int(sum((df[col(df, f'A{i}.')] == 'Scam').sum() for i in (1, 3)))
    s["scams_caught_with"] = int(sum((df[col(df, f'B{i}.')] == 'Scam').sum() for i in (1, 3)))
    s["genuine_flagged_alone"] = int(sum((df[col(df, f'A{i}.')] == 'Scam').sum() for i in (2, 4)))
    s["genuine_flagged_with"] = int(sum((df[col(df, f'B{i}.')] == 'Scam').sum() for i in (2, 4)))
    s["mcnemar"] = {"right_alone_wrong_with": b, "wrong_alone_right_with": c, "p_exact": round(mcnemar_exact(b, c), 4)}

    for key, prefix in {"confidence_alone": "A5.", "confidence_with": "B5.", "ease": "B6."}.items():
        cc = col(df, prefix)
        if cc:
            s[key] = round(pd.to_numeric(df[cc], errors="coerce").mean(), 2)
    for key, prefix in {"flags_make_sense": "B7.", "disappointed": "C1.", "would_use": "C3.", "pay": "C4.", "real_message_check": "C6."}.items():
        cc = col(df, prefix)
        if cc:
            s[key] = df[cc].value_counts().to_dict()
    cc = col(df, "C1.")
    if cc:
        s["very_disappointed_pct"] = round(100 * (df[cc] == "Very disappointed").mean(), 1)
    cc = col(df, "C2.")
    if cc:
        r = pd.to_numeric(df[cc], errors="coerce").dropna()
        s["nps"] = round(100 * ((r >= 9).mean() - (r <= 6).mean()))
        s["nps_mean"] = round(r.mean(), 1)
    cc = col(df, "C3.")
    if cc:
        s["would_use_pct"] = round(100 * df[cc].isin(["Definitely", "Probably"]).mean(), 1)
    cc = col(df, "C4.")
    if cc:
        s["pay_anything_pct"] = round(100 * (~df[cc].isin(["Only if free"])).mean(), 1)
        s["pay_199_plus_pct"] = round(100 * df[cc].isin(["₹199", "More than ₹199"]).mean(), 1)
    cc = col(df, "C5.")
    if cc:
        s["improvements"] = [str(x) for x in df[cc].dropna() if str(x).strip()]
    tc = col_has(df, ["timestamp"])
    if tc:
        t = pd.to_datetime(df[tc], dayfirst=True, errors="coerce")
        s["dates"] = [str(t.min().date()), str(t.max().date())]
    print(json.dumps(s, indent=2, ensure_ascii=False, default=int))

if __name__ == "__main__":
    main(sys.argv[1])
