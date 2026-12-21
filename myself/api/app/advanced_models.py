"""Simple, reproducible candidate generators used only for comparative backtests."""
from collections import Counter, defaultdict
import numpy as np
from .metrics import validate_number

def recency_weighted_pick(history: list[str], width: int, half_life: float = 30.0) -> str:
    values=[validate_number(x,width) for x in history]
    if not values: raise ValueError("History is empty")
    age=np.arange(len(values)-1,-1,-1,dtype=float)
    weights=np.exp(-np.log(2)*age/half_life)
    result=[]
    for pos in range(width):
        counts=np.array([sum(weights[i] for i,n in enumerate(values) if n[pos]==str(d)) for d in range(10)])
        result.append(str(int(np.argmax(counts))))
    return "".join(result)

def transition_pick(history: list[str], width: int, alpha: float=1.0) -> str:
    values=[validate_number(x,width) for x in history]
    if len(values)<2: raise ValueError("Need at least two observations")
    result=[]
    for pos in range(width):
        last=values[-1][pos]
        counts=np.full(10,alpha,dtype=float)
        for previous,current in zip(values[:-1],values[1:]):
            if previous[pos]==last:
                counts[int(current[pos])]+=1
        result.append(str(int(np.argmax(counts))))
    return "".join(result)
