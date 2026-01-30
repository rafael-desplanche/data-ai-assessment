import json
import re

# Parsing config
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
    # Try to load existing to preserve weights
    try:
        with open(js_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        pattern_full = r'id:\s*"([^"]+)",[\s\S]*?label:\s*"([^"]+)",[\s\S]*?weights:\s*({[^}]+})'
        matches_full = re.finditer(pattern_full, content)
        
        label_to_weights = {}
        for m in matches_full:
            label = m.group(2)
            weights = m.group(3)
            label_to_weights[label] = weights
        return label_to_weights
    except:
        return {}

def parse_raw_input_with_fix(txt_path):
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    questions = []
    
    # Logic:
    # 1. Read all lines into a list of objects first
    # 2. Identify the "Broken Chain" starting at Gov Row 2
    # 3. Apply the shift
    
    raw_rows = []
    
    for line in lines[1:]: # Skip header
        if not line.strip(): continue
        parts = line.strip().split('\t')
        
        if len(parts) < 3: continue 
        
        d = parts[0].strip()
        l = parts[1].strip()
        q = parts[2].strip()
        
        levels = {}
        for i in range(1, 6):
            if len(parts) > 2 + i:
                levels[i] = parts[2 + i].strip()
            else:
                levels[i] = ""
                
        raw_rows.append({
            "dimension": d,
            "label": l,
            "question": q,
            "levels": levels
        })

    # Processing Rows to Fix Shift
    processed_questions = []
    
    # We will iterate and apply special logic for Gov section
    # The shift starts at index X where dimension is GOVERNANCE...
    # And specifically where Label is "Organisation..." (2nd occurrence)
    
    # Let's find index of Gov Row 1
    gov_start_idx = -1
    for i, r in enumerate(raw_rows):
        if r["dimension"].startswith("GOVERNANCE") and r["label"].startswith("Organisation"):
            gov_start_idx = i
            break
            
    if gov_start_idx == -1:
        print("Could not find Governance section to fix.")
        return raw_rows # Fallback
    
    # raw_rows[gov_start_idx] is "La gouvernance des données..." with levels "Inexistants..." (Roles) -> KEEP
    processed_questions.extend(raw_rows[:gov_start_idx + 1])
    
    # The shift starts from the levels of the NEXT row being correct for the QUESTION of the PREVIOUS row (in future sequence)
    # Actually, we have:
    # Row i (Gov 1): Q_valid, L_valid
    # Row i+1 (Gov 2): Q_duplicate ("Des roles clairs"), L_Dict ("Non documentée")
    # Row i+2 (Gov 3): Q_Dict ("Dictionnaire"), L_Quality ("Non mesurée")
    
    # We want: 
    # Q_Dict (from Row i+2) to have L_Dict (from Row i+1)
    
    # So we take Questions from [i+2, end]
    # And Levels from [i+1, end-1]
    
    # Verify the chain length
    # Gov starts at gov_start_idx.
    # Shift source (Levels) starts at gov_start_idx + 1
    # Shift target (Questions) starts at gov_start_idx + 2
    
    questions_source = raw_rows[gov_start_idx + 2:]
    levels_source_idx = gov_start_idx + 1
    
    for i, q_obj in enumerate(questions_source):
        # Taking levels from levels_source_idx + i
        if levels_source_idx + i < len(raw_rows):
            donor_row = raw_rows[levels_source_idx + i]
            
            # Create new object combining Q from q_obj and L from donor_row
            new_obj = {
                "dimension": q_obj["dimension"],
                "label": q_obj["label"],
                "question": q_obj["question"],
                "levels": donor_row["levels"]
            }
            processed_questions.append(new_obj)
        else:
            # We ran out of levels? The last question (Cult 7?)
            # Let's see. If we shift up, we should have 1 extra Question at the end? 
            # Or 1 extra Level set at end?
            # We discard Q from gov_2. 
            # We use L from gov_2 for Q from gov_3.
            # ...
            # We use L from last_row for Q from last_row?
            # No, L from last_row matches Q from last_row + 1 (if exists).
            # But the user pasted X lines.
            # If Q_last matches L_prev. Who provides levels for Q_last?
            # The text implies the shift propagated to the end.
            # If the last line provided "Automatisée..." (Cult 7 levels),
            # And it was on the line of Cult 6 Question?
            # Let's check the last line of user input.
            pass

    # Actually, let's verify the last line of input
    # Last Line: Cult 7 "Collaboration...". Levels "Décision politique..." (Decision levels).
    # "Décision politique" -> Matches "Prise de Décision Data-Driven" (Cult 8).
    # So Row N matches levels for Row N+1.
    # So we have Levels for Cult 8. But where is Question Cult 8?
    # It seems MISSING from the input lines (User stopped at Collaboration).
    # But he provided the Levels for it on the Collaboration line!
    # So we can RESTORE Cult 8.
    
    # Check if we have a "Cult 8" question in our original file?
    # Yes, "Prise de Décision Data-Driven".
    # So we can manually append the Cult 8 question using the levels from the last line.
    
    # Refined Loop:
    for i in range(len(questions_source)):
        q_obj = questions_source[i]
        donor_row = raw_rows[levels_source_idx + i]
        
        # Check if we are at the last donor row (Cult 7 line) which contains Cult 8 Levels
        # But we are currently processing Q_Collaboration (Cult 7).
        # We need Levels for Cult 7 (Collaboration).
        # These are on the PREVIOUS line (Cult 6 Community line).
        pass
        
    return processed_questions

# SIMPLIFIED APPROACH based on manual analysis
def parse_and_fix(txt_path):
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    raw_rows = []
    for line in lines[1:]:
        if not line.strip(): continue
        parts = line.strip().split('\t')
        if len(parts) < 3: continue
        
        levels = {}
        for i in range(1, 6):
            levels[i] = parts[2 + i].strip() if len(parts) > 2 + i else ""
            
        raw_rows.append({
            "d": parts[0].strip(),
            "l": parts[1].strip(),
            "q": parts[2].strip(),
            "levels": levels
        })

    # Strategy, Arch, Eng are fine. They end roughly at index 11+8+8 = 27
    # Gov starts.
    # Find index of "Organisation... La gouvernance..."
    gov_1_idx = -1
    for i, r in enumerate(raw_rows):
        if "La gouvernance des données est définie" in r["q"]:
            gov_1_idx = i
            break
            
    # Everything before gov_1_idx is valid
    final_list = raw_rows[:gov_1_idx+1] # Include Gov 1 (La gouvernance) with its Roles levels
    
    # From gov_1_idx + 1 (Gov 2 "Des rôles clairs") onwards, we have the shift
    # We need to take Question from Row i+1 and Levels from Row i
    # Wait, Row i (Gov 2 "Des rôles clairs") contains "Non documentée" (Dict Levels)
    # Row i+1 (Gov 3 "Dictionnaire") contains "Non mesurée" (Quality Levels)
    # ....
    # This means Levels are shifted UP? 
    # Row 2 has Levels for Row 3.
    # Row 3 has Levels for Row 4.
    
    # So to build Row 3 ("Dictionnaire"), we need levels from Row 2.
    # To build Row 4 ("Qualité"), we need levels from Row 3.
    
    # We discard "Des rôles clairs" Question (Row 2).
    # So we iterate Questions starting from Row 3.
    # And we pair them with Levels starting from Row 2.
    
    start_q_idx = gov_1_idx + 2 # Dictionnaire
    start_l_idx = gov_1_idx + 1 # Row with Des roles clairs (containing Dict levels)
    
    # We proceed until we run out of Questions or Levels.
    # raw_rows ends at Collaboration (Cult 7).
    # Its levels are Decision (Cult 8).
    
    for i in range(len(raw_rows)):
        q_idx = start_q_idx + i
        l_idx = start_l_idx + i
        
        if q_idx >= len(raw_rows):
            # We ran out of questions in the input.
            # But we still have one set of levels (Cult 8 Decision levels) at l_idx (last row)
            # We need to append the missing Cult 8 Question!
             # "Prise de Décision Data-Driven" / "Culturellement, l'intuition..."
             # We can hardcode it or retrieve from existing file?
             # Let's hardcode it as it's standard and likely unchanged by user (or accident dropped)
            if l_idx < len(raw_rows):
                 # Last Orphan Levels
                 orphan_levels = raw_rows[l_idx]["levels"]
                 final_list.append({
                     "d": "CULTURE, SKILLS & ORGANIZATION",
                     "l": "Prise de Décision Data-Driven",
                     "q": "Culturellement, l'intuition (HIPPO) s'efface devant les faits et la donnée.",
                     "levels": orphan_levels
                 })
            break
            
        target_q = raw_rows[q_idx]
        donor_l = raw_rows[l_idx]
        
        final_list.append({
            "d": target_q["d"],
            "l": target_q["l"],
            "q": target_q["q"],
            "levels": donor_l["levels"]
        })
        
    return final_list

def generate_js(final_list, weights_map):
    js_output = "const QUESTIONS = [\n"
    
    grouped = {}
    current_dim = ""
    for item in final_list:
        if item["d"] != current_dim:
            current_dim = item["d"]
            grouped[current_dim] = []
        grouped[current_dim].append(item)
        
    counters = {prefix: 0 for prefix in DIMENSION_PREFIXES.values()}
    
    dim_idx = 1
    for dim, items in grouped.items():
        prefix = DIMENSION_PREFIXES.get(dim, "unknown")
        
        js_output += f"    // ==================================================================================\n"
        js_output += f"    // {dim_idx}. {dim}\n"
        js_output += f"    // ==================================================================================\n"
        dim_idx += 1
        
        for q in items:
            counters[prefix] += 1
            new_id = f"{prefix}_{counters[prefix]}"
            
            # Weight lookup
            w = weights_map.get(q["l"]) 
            if not w: w = '{ "default": 1.0 }'
            
            js_output += "    {\n"
            js_output += f'        id: "{new_id}",\n'
            js_output += f'        dimension: "{q["d"]}",\n'
            js_output += f'        label: "{q["l"]}",\n'
            js_output += f'        question: "{q["q"]}",\n'
            js_output += '        levels: {\n'
            for i in range(1, 6):
                js_output += f'            {i}: "{q["levels"][i]}"' + ("," if i<5 else "") + "\n"
            js_output += '        },\n'
            js_output += f'        weights: {w}\n'
            js_output += "    },\n"
        js_output += "\n"
        
    js_output += "];\n"
    return js_output

def main():
    w = load_existing_weights("questions.js")
    fixed_list = parse_and_fix("questions_raw.txt")
    js = generate_js(fixed_list, w)
    
    with open("questions.js", "w", encoding='utf-8') as f:
        f.write(js)
    
    print(f"Update complete. Total questions: {len(fixed_list)}")

if __name__ == "__main__":
    main()
