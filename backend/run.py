from src.dashboard import CyberDefenseDashboard

if __name__ == "__main__":
    dashboard = CyberDefenseDashboard()
    dashboard.run(host="0.0.0.0", port=5000)