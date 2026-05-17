import numpy as np
import skfuzzy as fuzz
from skfuzzy import control as ctrl

class AdvancedCyberDefenseSystem:
    def __init__(self):
        print("[AI] Initializing AI Cyber Defense System...")
        self.setup_fuzzy_expert_system()

    def setup_fuzzy_expert_system(self):
        # Input variables
        self.failed_logins = ctrl.Antecedent(np.arange(0, 101, 1), 'failed_logins')
        self.network_traffic = ctrl.Antecedent(np.arange(0, 101, 1), 'network_traffic')
        self.suspicious_activities = ctrl.Antecedent(np.arange(0, 101, 1), 'suspicious_activities')
        self.threat_level = ctrl.Consequent(np.arange(0, 101, 1), 'threat_level')

        # Membership functions
        for var in [self.failed_logins, self.network_traffic, self.suspicious_activities]:
            var['low'] = fuzz.trimf(var.universe, [0, 0, 40])
            var['medium'] = fuzz.trimf(var.universe, [20, 50, 80])
            var['high'] = fuzz.trimf(var.universe, [60, 100, 100])

        self.threat_level['normal'] = fuzz.trimf(self.threat_level.universe, [0, 0, 30])
        self.threat_level['suspicious'] = fuzz.trimf(self.threat_level.universe, [25, 50, 75])
        self.threat_level['malicious'] = fuzz.trimf(self.threat_level.universe, [70, 90, 100])

        # Rules
        rules = [
            ctrl.Rule(self.failed_logins['low'] & self.network_traffic['low'], self.threat_level['normal']),
            ctrl.Rule(self.failed_logins['medium'] | self.suspicious_activities['medium'], self.threat_level['suspicious']),
            ctrl.Rule(self.failed_logins['high'] | self.network_traffic['high'], self.threat_level['malicious'])
        ]

        self.system = ctrl.ControlSystem(rules)
        self.simulator = ctrl.ControlSystemSimulation(self.system)

    def assess_threat(self, failed_logins, network_traffic, suspicious_activities):
        self.simulator.input['failed_logins'] = failed_logins
        self.simulator.input['network_traffic'] = network_traffic
        self.simulator.input['suspicious_activities'] = suspicious_activities

        self.simulator.compute()
        risk = self.simulator.output['threat_level']

        if risk < 30:
            status = "LOW"
        elif risk < 70:
            status = "MEDIUM"
        else:
            status = "HIGH"

        return {"risk": round(risk, 2), "status": status}
