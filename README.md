## Municipal Sports Demand & Pre-Registration Portal — Marcos Paz

## Overview
This project analyzes demand, capacity, and waiting lists for municipal children's and youth sports programs in Marcos Paz, Buenos Aires. Furthermore, it provides an interactive web interface where users can search for sports, check neighborhood, UMI/venue address, and schedules, and complete a pre-registration or join a waiting list when spots are full.

## Repository Structure
```text
Deportes-marcos-paz/
├── talleres_marcos_paz.csv   # Dataset with municipal sports, venues, schedules, and capacity
├── analizador.py             # Python script to calculate occupancy rates and waiting lists
├── resultados.json           # Processed JSON metrics consumed by the web interface
├── index.html                # Main web portal structure
├── style.css                 # Institutional styling and responsive layout
├── app.js                    # Interactive search and pre-registration/waiting-list logic
└── README.md                 # Project documentation
## Dependencies
Python 3

pandas library

A modern web browser (Chrome, Edge, Firefox)

Installation
Install Python 3 from the official website and make sure it is added to your system PATH.

Open a terminal inside the project folder (Deportes-marcos-paz).

Run the following command to install the required library:

Bash
pip install pandas
Usage
Prepare or update the dataset in talleres_marcos_paz.csv.

Run the data analysis script in the terminal:

Bash
python analizador.py
This generates resultados.json with calculated demand metrics.

Open index.html in your web browser.

Enter your name, search for a sport in the search bar, review the UMI/venue location and schedule, and submit the pre-registration or waiting-list form.

Known Limitations & Future Improvements
Current Scope: Pre-registrations and waiting lists are processed and simulated locally in the browser.

Future Steps: Connect the portal to an official municipal database, implement user authentication, and add automated email or WhatsApp confirmation receipts.

Authors & Academic Context
Authors: Angelina Monge and Valeria Monge

Program: Tecnicatura en Ciencias de Datos e IA — ISFT N°244

Course: Inglés Técnico II (Final Integrative Project)

Instructor: Prof. Marcos Degano

License
This project is licensed under the MIT License for academic and educational purposes.
