from app.advanced_models import recency_weighted_pick, transition_pick

def test_recency_weighted_pick_returns_fixed_width():
    values=[f"{i:05d}" for i in range(80)]
    assert len(recency_weighted_pick(values,5))==5

def test_transition_pick_returns_fixed_width():
    values=[f"{i:05d}" for i in range(80)]
    assert len(transition_pick(values,5))==5
