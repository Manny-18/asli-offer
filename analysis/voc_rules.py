import re, pandas as pd
JOB = r"(jobs?|recruiters?|hr|employers?|interviews?|offers?|compan(y|ies)|postings?|posts?|vacanc\w*|hiring|selection|appointment)"
FAKE_JOB = rf"\bfake\s+{JOB}\b|\b{JOB}\b[^.!?\n]{{0,25}}\b(are|is|were|was|all|mostly|totally|completely)\s+(fake|fraud|scams?)\b"
SCAM_NEAR_JOB = rf"\b(scam\w*|fraud\w*|cheat\w*|froud|farzi)\b[^.!?\n]{{0,40}}\b{JOB}\b|\b{JOB}\b[^.!?\n]{{0,40}}\b(scam\w*|fraud\w*|cheat\w*|froud|farzi)\b"
PAY_FOR_JOB = (r"\b(registration|security|joining|processing|training|interview|verification)\s+(fee|fees|charges?|deposit|money|amount)\b"
               r"|\b(ask(ed|ing|s)?|demand(ed|ing|s)?|want(ed|s)?)\b[^.!?\n]{0,30}\b(money|fees?|payment|deposit|to pay)\b"
               r"|\bpay(ing)?\b[^.!?\n]{0,25}\b(for|to get|before)\s+(the\s+|a\s+)?(job|interview|offer|joining)\b")
OFF_PLATFORM = r"\b(whatsapp|telegram)\b"
PLATFORM_PAID = r"\b(premium|subscription|refund|course|paid (for )?(their|the|this) (service|plan|course))\b"
SPAM = r"\b(spam\w*|unsolicited|marketing calls?|promotional calls?|too many (calls|messages|emails|notifications))\b"
def classify(df):
    t = df["text"].fillna("").str.lower()
    out = pd.DataFrame(index=df.index)
    out["fake_job"] = t.str.contains(FAKE_JOB, regex=True)
    out["scam_near_job"] = t.str.contains(SCAM_NEAR_JOB, regex=True)
    out["pay_for_job"] = t.str.contains(PAY_FOR_JOB, regex=True)
    out["job_scam"] = out[["fake_job", "scam_near_job", "pay_for_job"]].any(axis=1)
    out["off_platform"] = t.str.contains(OFF_PLATFORM, regex=True)
    out["platform_paid"] = t.str.contains(PLATFORM_PAID, regex=True)
    out["spam"] = t.str.contains(SPAM, regex=True)
    return out
