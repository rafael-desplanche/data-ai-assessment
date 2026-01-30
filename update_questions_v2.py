import json
import re

DIMENSION_PREFIXES = {
    "PURPOSE, VISION & STRATEGY": "strat",
    "DATA ARCHITECTURE & CLOUD": "arch",
    "DATA ENGINEERING & INDUSTRIALIZATION": "eng",
    "GOVERNANCE, QUALITY & SECURITY": "gov",
    "ADVANCED ANALYTICS & BI": "ana",
    "MACHINE LEARNING & MLOPS": "ml",
    "GENERATIVE AI (GenAI)": "gen",
    "CULTURE, SKILLS & ORGANIZATION": "cult"
}

def load_existing_weights(js_path):
    try:
        with open(js_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        pattern = r'id:\s*"([^"]+)",[\s\S]*?label:\s*"([^"]+)",[\s\S]*?weights:\s*({[^}]+})'
        matches = re.finditer(pattern, content)
        
        label_to_weights = {}
        for m in matches:
            label = m.group(2)
            weights = m.group(3)
            label_to_weights[label] = weights
        return label_to_weights
    except:
        return {}

def parse_v2_input(txt_path):
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    questions = []
    
    for line in lines:
        if not line.strip(): continue
        parts = line.strip().split('\t')
        
        # Structure seems to be:
        # 0: ID (or empty)
        # 1: Dimension
        # 2: Label
        # 3: Question
        # 4-8: Levels
        
        if len(parts) < 3: continue
        
        # Heuristic to detect columns
        # Case A: ID | DIMENSION | LABEL ...
        # Case B: DIMENSION | LABEL ... (Missing ID)
        
        col0 = parts[0].strip()
        col1 = parts[1].strip() if len(parts) > 1 else ""
        
        id_val = ""
        dim = ""
        label = ""
        question = ""
        levels_start_idx = 0
        
        if col0 in DIMENSION_PREFIXES:
            # Case B: starts with dimension
            dim = col0
            label = col1
            question = parts[2].strip()
            levels_start_idx = 3
        elif col1 in DIMENSION_PREFIXES:
            # Case A: starts with ID then dimension
            id_val = col0
            dim = col1
            label = parts[2].strip()
            question = parts[3].strip()
            levels_start_idx = 4
        else:
             # Fallback or weird indentation. Try to find dimension in first few parts
             for i, p in enumerate(parts[:3]):
                 if p.strip() in DIMENSION_PREFIXES:
                     if i == 0:
                         dim = p.strip()
                         label = parts[1].strip()
                         question = parts[2].strip()
                         levels_start_idx = 3
                     elif i == 1:
                         id_val = parts[0].strip()
                         dim = p.strip()
                         label = parts[2].strip()
                         question = parts[3].strip()
                         levels_start_idx = 4
                     break
        
        if not dim:
            # Skip if we can't find a dimension
            continue
            
        levels = {}
        for i in range(1, 6):
            idx = levels_start_idx + i - 1 # levels follow question immediately? 
            # In Case A (idx=4): Quest at 3. Lev 1 at 4.
            # In Case B (idx=3): Quest at 2. Lev 1 at 3.
            
            if len(parts) > idx:
                levels[i] = parts[idx].strip()
            else:
                levels[i] = ""
                
        questions.append({
            "id": id_val,
            "dimension": dim,
            "label": label,
            "question": question,
            "levels": levels
        })
        
    return questions

def generate_js(questions, weights_map):
    js_output = "const QUESTIONS = [\n"
    
    grouped = {}
    current_dim = ""
    # Preserve order from input
    for q in questions:
        d = q["dimension"]
        if d != current_dim:
            current_dim = d
            grouped[d] = []
        grouped[d].append(q)
        
    counters = {prefix: 0 for prefix in DIMENSION_PREFIXES.values()}
    counters["unknown"] = 0
    display_index = 1
    
    for dim, items in grouped.items():
        prefix = DIMENSION_PREFIXES.get(dim, "unknown")
        if prefix == "unknown":
            print(f"Warning: Unknown dimension '{dim}'")
        
        js_output += f"    // ==================================================================================\n"
        js_output += f"    // {display_index}. {dim}\n"
        js_output += f"    // ==================================================================================\n"
        display_index += 1
        
        for q in items:
            counters[prefix] += 1
            new_id = f"{prefix}_{counters[prefix]}"
            
            # Use existing weight if label matches, else default
            w = weights_map.get(q["label"], '{ "default": 1.0 }')
            
            js_output += "    {\n"
            js_output += f'        id: "{new_id}",\n'
            js_output += f'        dimension: "{q["dimension"]}",\n'
            js_output += f'        label: "{q["label"]}",\n'
            js_output += f'        question: "{q["question"]}",\n'
            js_output += '        levels: {\n'
            for i in range(1, 6):
                js_output += f'            {i}: "{q["levels"][i]}"' + ("," if i<5 else "") + "\n"
            js_output += '        },\n'
            js_output += f'        weights: {w}\n'
            js_output += "    },\n"
        js_output += "\n"
        
    js_output += "];\n"
    return js_output

def apply_shift_fix(questions):
    # Find index of the anomaly: GOV question starting with "La gouvernance des données"
    fix_idx = -1
    for i, q in enumerate(questions):
        if q["dimension"].startswith("GOVERNANCE") and q["question"].startswith("La gouvernance des données"):
            fix_idx = i
            print(f"DEBUG: Found anomaly at index {i} ({q['id']})")
            break
            
    if fix_idx == -1:
        print("Warning: Could not find strict start of anomaly. Checking by label...")
        # Fallback by label
        for i, q in enumerate(questions):
             if q["dimension"].startswith("GOVERNANCE") and q["label"] == "Organisation de la Gouvernance" and not q["id"]:
                 fix_idx = i
                 break
    
    if fix_idx == -1:
        print("Could not find anomaly to fix. Returning original list.")
        return questions

    # Strategy:
    # 0..fix_idx-1 : Keep as is
    # fix_idx : This is the "Ghost" question with "Roles" levels. 
    # fix_idx+1 : This is "Des roles" question with "Dict" levels.
    # We want "Des roles" (Q from fix_idx+1) to have "Roles" (L from fix_idx).
    
    corrected = questions[:fix_idx]
    
    # Loop from fix_idx to len-2
    # matching Q[i+1] with L[i]
    # We stop at len-2 because Q[len-1] (Last question) gets L[len-2]
    # The L[len-1] (Last levels) are discarded.
    
    for i in range(fix_idx, len(questions) - 1):
        target_q_obj = questions[i+1] # Next Question
        donor_l_obj = questions[i]    # Current Levels
        
        corrected.append({
            "id": target_q_obj["id"],
            "dimension": target_q_obj["dimension"],
            "label": target_q_obj["label"],
            "question": target_q_obj["question"],
            "levels": donor_l_obj["levels"]
        })
        
    return corrected

def main():
    w = load_existing_weights("questions.js")
    qs = parse_v2_input("questions_v2_raw.txt")
    print(f"Use parsed {len(qs)} questions (Raw).")
    
    qs_fixed = apply_shift_fix(qs)
    print(f"Fixed list has {len(qs_fixed)} questions.")
    
    # Re-ID generation needs to happen AFTER fix to be clean
    # Actually generate_js does Re-ID based on order.
    # But we might want to preserve manual IDs if they are good?
    # generate_js ignores input ID and generates new ones. This is SAFER for consistency.
    
    js = generate_js(qs_fixed, w)
    
    with open("questions.js", "w", encoding='utf-8') as f:
        f.write(js)
        
    print(f"Processed and updated questions.js")

if __name__ == "__main__":
    main()
