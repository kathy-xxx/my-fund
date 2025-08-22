#!/usr/bin/env bash
set -euo pipefail
cd /home/ubuntu/jinyu_investment_app/scraper
source .venv/bin/activate
python3 scraper.py >> /home/ubuntu/jinyu_investment_app/scraper/scraper.log 2>&1
