import os

def check_all_phases():
    server_path = r"c:\Users\User\Desktop\Writer Canvas\canvas-mcp-server\server.py"
    route_submit = r"c:\Users\User\Desktop\Writer Canvas\pulse-canvas\src\app\api\forms\submit\route.ts"
    risk_form = r"c:\Users\User\Desktop\Writer Canvas\pulse-canvas\src\components\generative-ui\RiskReversalForm.tsx"
    compliance = r"c:\Users\User\Desktop\Writer Canvas\pulse-canvas\src\components\ui\ComplianceBanner.tsx"
    route_stripe = r"c:\Users\User\Desktop\Writer Canvas\pulse-canvas\src\app\api\stripe\checkout\route.ts"
    
    with open(server_path, 'r') as f:
        content = f.read()
        if "kareet_drafts" not in content or "generate_penpot_layout" not in content or "migrate_website_content" not in content:
            print("Missing MCP Tools in server.py")
            return False
            
    if not os.path.exists(route_submit):
        print("Missing API route submit")
        return False
        
    with open(risk_form, 'r') as f:
        content = f.read()
        if "/api/telemetry" not in content or "/api/forms/submit" not in content:
            print("Missing telemetry or submit in RiskReversalForm")
            return False
            
    if not os.path.exists(compliance):
        print("Missing ComplianceBanner")
        return False
        
    if not os.path.exists(route_stripe):
        print("Missing Stripe route")
        return False

    return True

if __name__ == "__main__":
    if check_all_phases():
        print("Hurray! Phase 5 Goals Met")
    else:
        print("Evaluation failed.")
