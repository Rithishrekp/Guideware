import os
import requests
from flask import Flask, render_template, request, jsonify
from datetime import datetime
import math

app = Flask(__name__)

# Mock database to store recent claims (for Fraud Ring Simulation)
# Each entry will be a dict: {"lat": float, "lon": float, "timestamp": datetime}
recent_claims = []

# Replace with your actual OpenWeatherMap API key or keep it empty to use simulated data
OPENWEATHER_API_KEY = os.environ.get('OPENWEATHER_API_KEY', '')

def get_weather(lat, lon):
    if not OPENWEATHER_API_KEY:
        # Simulate weather API response if no key is provided
        return {
            "condition": "Thunderstorm", 
            "description": "heavy rain and thunderstorm (Simulated)", 
            "temp": 24.5,
            "city": "Simulated Zone",
            "eligible": True
        }
    
    url = f"http://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={OPENWEATHER_API_KEY}&units=metric"
    try:
        response = requests.get(url)
        data = response.json()
        if response.status_code == 200:
            weather_main = data['weather'][0]['main']
            desc = data['weather'][0]['description']
            temp = data['main']['temp']
            city = data.get('name', 'Unknown')
            # Eligible if weather is severe (Rain, Thunderstorm, Snow, Extreme, Tornado, etc.)
            eligible = weather_main in ['Rain', 'Thunderstorm', 'Snow', 'Extreme', 'Tornado', 'Squall', 'Drizzle']
            return {"condition": weather_main, "description": desc, "temp": temp, "city": city, "eligible": eligible}
        else:
            return {"condition": "Unknown", "description": "Could not fetch weather", "temp": "-", "city": "Unknown", "eligible": False}
    except Exception as e:
        return {"condition": "Error", "description": str(e), "temp": "-", "city": "-", "eligible": False}

def calculate_distance(lat1, lon1, lat2, lon2):
    # Simple euclidean distance for simulation purposes
    # A difference of 0.01 is broadly ~1km
    return math.sqrt((lat1 - lat2)**2 + (lon1 - lon2)**2)

# --- USER AUTHENTICATION SYSTEM ---
users_db = {} # Format: {"worker_id": {"password": "pwd", "device_id": "device fingerprint string"}}

@app.route('/')
def login_redirect():
    return render_template('login.html')

@app.route('/dashboard')
def index():
    return render_template('index.html')

@app.route('/api/auth/register', methods=['POST'])
def api_register():
    data = request.json
    worker_id = data.get('worker_id')
    pwd = data.get('password')
    device_id = data.get('device_id')
    
    if worker_id in users_db:
        return jsonify({"success": False, "message": "This ID is already registered"}), 400
        
    users_db[worker_id] = {"password": pwd, "device_id": device_id}
    return jsonify({"success": True, "message": "Account created successfully"}), 200

@app.route('/api/auth/login', methods=['POST'])
def api_login():
    data = request.json
    worker_id = data.get('worker_id')
    pwd = data.get('password')
    device_id = data.get('device_id')
    
    user = users_db.get(worker_id)
    if not user or user['password'] != pwd:
        return jsonify({"success": False, "message": "Invalid ID or Password"}), 401
        
    if user['device_id'] != device_id:
        return jsonify({"success": False, "requires_verification": True, "message": "New Device Detected — Verification Required"}), 401
        
    return jsonify({"success": True, "message": "Login successful"}), 200

@app.route('/api/auth/verify_device', methods=['POST'])
def api_verify_device():
    data = request.json
    worker_id = data.get('worker_id')
    device_id = data.get('device_id')
    
    if worker_id in users_db:
        users_db[worker_id]['device_id'] = device_id
        return jsonify({"success": True, "message": "Device correctly verified and mapped"}), 200
    
    return jsonify({"success": False, "message": "Unauthorized Access"}), 401


@app.route('/api/weather', methods=['POST'])
def check_weather():
    data = request.json
    lat = data.get('lat')
    lon = data.get('lon')
    if lat is None or lon is None:
        return jsonify({"error": "Location data required"}), 400
    weather_info = get_weather(lat, lon)
    
    # Mocking Cross Verification Logic (Weather + News Event data)
    cond = weather_info.get('condition', '').lower()
    if 'rain' in cond or 'storm' in cond or 'thunder' in cond:
        weather_info['news_event'] = "Heavy rain and local flooding reported in this area."
        weather_info['env_verified'] = True
        weather_info['confidence'] = "High"
    elif 'clear' in cond or 'cloud' in cond:
        weather_info['news_event'] = "No major weather events reported today."
        weather_info['env_verified'] = True
        weather_info['confidence'] = "High"
    else:
        # Simulate mismatch for other obscure edge cases to test UI
        weather_info['news_event'] = "Local weather reports disagree with fetched sensory data."
        weather_info['env_verified'] = False
        weather_info['confidence'] = "Low"

    return jsonify(weather_info)

@app.route('/api/evaluate', methods=['POST'])
def evaluate_claim():
    data = request.json
    
    lat = data.get('lat')
    lon = data.get('lon')
    motion_active = data.get('motion_active', False)
    device_trust = data.get('device_trust', 100)
    has_image = data.get('has_image', False)
    
    if lat is None or lon is None:
        return jsonify({"error": "Location data required"}), 400
        
    # 1. Weather Validation
    weather_info = get_weather(lat, lon)
    
    # 2. Fraud Ring Simulation
    fraud_warning = False
    nearby_claims = 0
    for claim in recent_claims:
        if claim.get('lat') and calculate_distance(lat, lon, claim['lat'], claim['lon']) < 0.01:
            nearby_claims += 1
            
    if nearby_claims >= 2: # 3rd claim in exact same area triggers warning
        fraud_warning = True
        
    # Store this claim to track future frauds
    recent_claims.append({"lat": lat, "lon": lon, "timestamp": datetime.now()})
    
    # Keep only recent 50 claims to save memory in prototype
    if len(recent_claims) > 50:
        recent_claims.pop(0)
    
    # 3. Risk Scoring Engine (0-100)
    risk_score = 0
    
    # Base risk modifiers
    if not weather_info['eligible']:
        risk_score += 40  # Claiming without bad weather is highly suspicious
    
    if not motion_active:
        risk_score += 15  # Being statically placed may indicate a fake claim setup
        
    # Device trust penalty (if trust is 100, no penalty. If trust is 0, +30 risk)
    risk_score += (100 - device_trust) * 0.3
    
    evidence_status = data.get('evidence_status', 'verified')
    evidence_confidence = data.get('evidence_confidence', 100)
    
    if not has_image:
        risk_score += 25  # No evidence
    elif evidence_status == 'fraud_face':
        risk_score += 150 # Insta-reject for face/selfie when property damage expected
    elif evidence_status == 'verified_storm' and evidence_confidence >= 90:
        risk_score -= 40  # Massive reduction in risk if real damage shown
        
    if has_image and evidence_confidence < 90:
        risk_score += 65  # Confidence below 90% threshold strictly blocks low-risk payouts
        
    # Cap risk score at 100
    risk_score = min(100, max(0, int(risk_score)))
    
    # 4. Decision System
    if risk_score <= 30:
        decision = "Approved (Instant Payout)"
        status = "approved"
    elif risk_score <= 70:
        decision = "Verification Required"
        status = "verification"
    else:
        decision = "Rejected (Fraud Suspected)"
        status = "rejected"
        
    if not weather_info['eligible'] and risk_score >= 70:
        decision = "Rejected (Not Eligible - Weather Clear)"
        status = "rejected"
        risk_score = max(risk_score, 85)
        
    return jsonify({
        "weather": weather_info,
        "fraud_warning": fraud_warning,
        "risk_score": risk_score,
        "decision": decision,
        "status": status
    })

if __name__ == '__main__':
    # Start the Flask app
    app.run(debug=True, port=5000)
