"""Exploratory diagnostics. Historical descriptions are not causal predictors."""
from __future__ import annotations
import numpy as np
from scipy.stats import chisquare
from statsmodels.stats.multitest import multipletests
from .metrics import validate_number

def digit_uniformity_test(numbers: list[str], width: int) -> dict:
    vals = [validate_number(x,width) for x in numbers]
    if not vals: raise ValueError("No observations")
    counts = np.array([sum(ch == str(d) for n in vals for ch in n) for d in range(10)],dtype=float)
    expected = np.repeat(counts.sum()/10,10)
    stat,p = chisquare(counts,f_exp=expected)
    return {"chi_square":float(stat),"p_value":float(p),"counts":counts.astype(int).tolist(),"expected_per_digit":float(expected[0]),"warning":"Marginal test only; not evidence future digits are predictable."}

def position_uniformity_tests(numbers: list[str], width: int) -> list[dict]:
    vals = [validate_number(x,width) for x in numbers]
    raw=[]
    for pos in range(width):
        counts=np.array([sum(n[pos]==str(d) for n in vals) for d in range(10)],dtype=float)
        if len(vals)==0: continue
        stat,p=chisquare(counts)
        raw.append({"position":pos+1,"chi_square":float(stat),"p_value":float(p),"counts":counts.astype(int).tolist()})
    if raw:
        reject,adjusted,_,_=multipletests([x["p_value"] for x in raw],method="holm")
        for item,adj,rej in zip(raw,adjusted,reject):
            item["holm_adjusted_p"]=float(adj); item["significant_after_holm_0_05"]=bool(rej)
    return raw

def serial_dependence(numbers: list[str], width: int, max_lag: int=10) -> dict:
    vals=[validate_number(x,width) for x in numbers]
    out={}
    for pos in range(width):
        x=np.array([int(n[pos]) for n in vals],dtype=float); lags={}
        for lag in range(1,min(max_lag,len(x)-1)+1):
            corr=None if np.std(x[:-lag])==0 or np.std(x[lag:])==0 else float(np.corrcoef(x[:-lag],x[lag:])[0,1])
            lags[str(lag)]=corr
        out[str(pos+1)]=lags
    return {"position_lag_correlations":out,"warning":"Small-sample correlations are noisy; test on future holdout data."}

def rolling_profiles(numbers: list[str], width: int, windows=(10,20,30,60,100)) -> dict:
    vals=[validate_number(x,width) for x in numbers]; result={}
    for window in windows:
        if len(vals)>=window:
            recent=vals[-window:]
            result[str(window)]=[{str(d):sum(n[pos]==str(d) for n in recent) for d in range(10)} for pos in range(width)]
    return result
