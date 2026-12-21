from app.advanced_metrics import digit_uniformity_test, position_uniformity_tests, serial_dependence, rolling_profiles

def test_uniformity_returns_p_value():
    report=digit_uniformity_test([f"{i:05d}" for i in range(100)],5)
    assert 0 <= report["p_value"] <= 1

def test_position_tests_adjust_multiple_comparisons():
    result=position_uniformity_tests([f"{i:05d}" for i in range(100)],5)
    assert len(result)==5
    assert all("holm_adjusted_p" in row for row in result)

def test_serial_dependence_shape():
    result=serial_dependence([f"{i:05d}" for i in range(80)],5)
    assert len(result["position_lag_correlations"])==5

def test_rolling_profiles_only_include_available_windows():
    result=rolling_profiles([f"{i:05d}" for i in range(35)],5)
    assert "10" in result and "20" in result and "30" in result
    assert "60" not in result
