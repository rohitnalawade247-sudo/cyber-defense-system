from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta
import joblib
import numpy as np
import os
from src.cyber_defense_system import AdvancedCyberDefenseSystem

# Base directory (backend/)
_BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class CyberDefenseDashboard:
    def __init__(self):
        self.app = Flask(__name__)
        CORS(self.app, resources={r"/*": {"origins": "*"}})

        self.defense_system = AdvancedCyberDefenseSystem()

        # Load ML model + features
        self.model = joblib.load(os.path.join(_BASE_DIR, "threat_model.pkl"))
        self.features = joblib.load(os.path.join(_BASE_DIR, "features.pkl"))

        # 🔥 USER BEHAVIOR TRACKING (Phase 2)
        self.failed_attempts = 0
        self.last_login_time = None
        self.login_attempts = []

        # 🔒 ACCOUNT LOCK SYSTEM (Phase 3)
        self.account_locked = False
        self.lock_until = None

        self.activity_feed = []

        # 🔥 REAL-TIME STATE (driven by user activity)
        self.failed_logins = 0
        self.network_traffic = 10
        self.suspicious_activities = 5
        self.dynamic_risk = 10
        self.last_prediction = "NORMAL"

        self.setup_routes()

    def setup_routes(self):

        # -------------------------
        # ROOT API
        # -------------------------
        @self.app.route("/")
        def index():
            return jsonify({
                "name": "AI Cyber Defense API",
                "version": "3.0",
                "model": "Edge-IIoT Random Forest",
                "endpoints": ["/api/login", "/api/status"]
            })

        # -------------------------
        # LOGIN API (Phase 2 + 3)
        # -------------------------
        @self.app.route("/api/login", methods=["POST"])
        def login():

            data = request.json
            username = data.get("username")
            password = data.get("password")

            correct_user = "admin"
            correct_pass = "cyber2024"

            current_time = datetime.now()

            # 🔒 Check if account locked
            if self.account_locked:
                if self.lock_until and current_time < self.lock_until:
                    return jsonify({
                        "success": False,
                        "message": "Account temporarily locked due to suspicious activity",
                        "locked": True
                    })
                else:
                    self.account_locked = False
                    self.lock_until = None

            # Track attempts
            self.login_attempts.append(current_time)
            if len(self.login_attempts) > 10:
                self.login_attempts.pop(0)

            # Validate login
            if username == correct_user and password == correct_pass:
                self.failed_attempts = 0
                success = True
                message = "Login successful"
            else:
                self.failed_attempts += 1
                success = False
                message = "Invalid credentials"

            # Time gap calculation
            time_gap = 0
            if self.last_login_time:
                time_gap = (current_time - self.last_login_time).seconds

            self.last_login_time = current_time

            return jsonify({
                "success": success,
                "message": message,
                "failed_attempts": self.failed_attempts,
                "time_gap": time_gap,
                "attempt_count": len(self.login_attempts),
                "locked": self.account_locked
            })

        # -------------------------
        # STATUS API (Phase 1 + 2 + 3)
        # -------------------------
        @self.app.route("/api/status")
        def status():

            # 🔥 Build feature vector from REAL state
            feature_vector = np.zeros(len(self.features))
            feature_vector[0] = self.failed_logins
            feature_vector[1] = len(self.login_attempts)
            feature_vector[2] = self.network_traffic
            feature_vector[3] = self.suspicious_activities

            sample = feature_vector.reshape(1, -1)

            # 🔥 ML Prediction
            prediction = self.model.predict(sample)[0]

            # Sync last_prediction with ML output when not already set by activity
            if prediction == 1 and self.last_prediction == "NORMAL":
                self.last_prediction = "ATTACK"
            elif prediction == 0 and self.last_prediction == "ATTACK" and self.failed_logins == 0:
                self.last_prediction = "NORMAL"

            # 🔥 Fuzzy Logic — uses REAL state values
            assessment = self.defense_system.assess_threat(
                self.failed_logins,
                self.network_traffic,
                self.suspicious_activities
            )

            # 🔒 Lock account if HIGH risk
            if assessment["status"] == "HIGH":
                self.account_locked = True
                self.lock_until = datetime.now() + timedelta(seconds=30)
            elif self.lock_until and datetime.now() >= self.lock_until:
                self.account_locked = False
                self.lock_until = None

            # 🔥 Risk decay — slowly returns to baseline over time
            self.dynamic_risk = max(self.dynamic_risk - 1, 5)

            # 🔥 LIVE METRICS
            attempt_rate = len(self.login_attempts)

            last_login_delta = 0
            if self.last_login_time:
                last_login_delta = (datetime.now() - self.last_login_time).seconds

            return jsonify({
                "risk": self.dynamic_risk,
                "status": assessment["status"],
                "ml_prediction": self.last_prediction,
                "attack_type": "Brute Force" if self.failed_logins > 3 else "Normal",
                "failed_logins": self.failed_logins,
                "network_traffic": self.network_traffic,
                "suspicious_activities": self.suspicious_activities,
                "attempt_rate": attempt_rate,
                "last_login_delta": last_login_delta,
                "account_locked": self.account_locked,
                "feed": self.activity_feed
            })

        # -------------------------
        # USER ACTIVITY API
        # -------------------------
        @self.app.route("/api/user-activity", methods=["POST"])
        def user_activity():
            data = request.json
            username = data.get("username", "unknown")
            action = data.get("action", "Unknown action")
            severity = data.get("severity", "LOW")

            # Normalise severity
            if severity not in ("LOW", "MEDIUM", "HIGH"):
                severity = "LOW"

            event = {
                "time": datetime.now().strftime("%H:%M:%S"),
                "msg": f"{username}: {action}",
                "severity": severity
            }

            self.activity_feed.append(event)

            # Keep feed bounded to 20 items
            if len(self.activity_feed) > 20:
                self.activity_feed.pop(0)

            # 🔥 BEHAVIOR-DRIVEN STATE UPDATES
            if "Failed login" in action:
                self.failed_logins += 1
                self.suspicious_activities += 5
                self.dynamic_risk += 20
                self.last_prediction = "ATTACK"

            if "Successful login" in action:
                self.last_prediction = "NORMAL"

            if "Restricted" in action:
                self.suspicious_activities += 10
                self.dynamic_risk += 15
                self.last_prediction = "ATTACK"

            if "File upload" in action:
                self.network_traffic += 10
                self.dynamic_risk += 5

            # Clamp risk to [0, 100]
            self.dynamic_risk = min(self.dynamic_risk, 100)

            return jsonify({"status": "Activity logged"})

    def run(self, host="127.0.0.1", port=5000):
        self.app.run(host=host, port=port, debug=False)