import json
with open('c:/Users/aarya/Desktop/TrustScore/demo-site/src/data/catalog.json', 'r') as f:
    data = json.load(f)
    print(f"Total items: {len(data)}")
    print(f"Sample IDs: {[item['id'] for item in data[:5]]}")
    # Check for non-string IDs
    non_strings = [item['id'] for item in data if not isinstance(item['id'], str)]
    print(f"Non-string IDs: {len(non_strings)}")
    # Check for duplicates
    ids = [item['id'] for item in data]
    dupes = len(ids) - len(set(ids))
    print(f"Duplicate IDs: {dupes}")
