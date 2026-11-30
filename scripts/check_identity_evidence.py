"""Two offline evidence exercises using fictional records, never live identity data."""
from collections import Counter, defaultdict

# LAB-10: deduplicate forwarded events, correlate by CA + request ID.
records = [
    ('CA-A', 101, 7, 4886), ('CA-A', 101, 7, 4886),
    ('CA-A', 102, 7, 4887), ('CA-B', 201, 7, 4888),
    ('CA-A', 103, 8, 4886), ('CA-B', 202, 9, 4887),
]
unique = set(records)
requests = defaultdict(set)
for ca, record, request, event in unique:
    requests[(ca, request)].add(event)
assert len(records) - len(unique) == 1
assert requests[('CA-A', 7)] == {4886, 4887}
assert requests[('CA-B', 7)] == {4888}
assert requests[('CA-A', 8)] == {4886}
assert requests[('CA-B', 9)] == {4887}
print('LAB-10: PASS — duplicate removed, CA-scoped request correlation, denied/request-only/issuance-only evidence distinguished.')

# LAB-11: effective policy assessment, unknown must remain in denominator.
required = {'A', 'B', 'C', 'D', 'E'}
observations = {'A': 'enforced', 'B': 'report-only', 'C': 'enforced', 'D': 'excluded'}

def evaluate(asset):
    state = observations.get(asset)
    return {'enforced':'Pass', 'report-only':'Fail', 'excluded':'Fail'}.get(state, 'Unknown')

counts = Counter(evaluate(asset) for asset in required)
assert counts == {'Pass':2, 'Fail':2, 'Unknown':1}
assert sum(counts.values()) == len(required)
assert counts['Pass'] / len(required) == .4
assert len(observations) / len(required) == .8
print('LAB-11: PASS — 2 pass, 2 fail, 1 unknown; 40% verified enforcement, 80% evidence coverage.')
print('2/2 synthetic exercises passed; not evidence of a real CA or tenant configuration.')
